import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Rate limiting configuration
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 60; // Max 60 requests per minute per IP
const rateLimitStore = new Map<string, { count: number; resetTime: number; blockedCount: number }>();

// Rate limit monitoring stats
const rateLimitStats = {
  totalRequests: 0,
  blockedRequests: 0,
  uniqueIPs: new Set<string>(),
};

function logRateLimitEvent(event: string, data: Record<string, unknown>) {
  const logEntry = {
    timestamp: new Date().toISOString(),
    function: "get-quota-status",
    event,
    ...data,
  };
  console.log(`[RATE_LIMIT] ${JSON.stringify(logEntry)}`);
}

function checkRateLimit(identifier: string): { allowed: boolean; retryAfter?: number; requestCount?: number } {
  const now = Date.now();
  const record = rateLimitStore.get(identifier);
  
  rateLimitStats.totalRequests++;
  rateLimitStats.uniqueIPs.add(identifier);

  if (!record || now > record.resetTime) {
    rateLimitStore.set(identifier, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS, blockedCount: 0 });
    return { allowed: true, requestCount: 1 };
  }

  if (record.count >= RATE_LIMIT_MAX_REQUESTS) {
    const retryAfter = Math.ceil((record.resetTime - now) / 1000);
    record.blockedCount++;
    rateLimitStats.blockedRequests++;
    
    logRateLimitEvent("BLOCKED", {
      ip: identifier.substring(0, 8) + "***", // Partially mask IP for privacy
      requestCount: record.count,
      blockedCount: record.blockedCount,
      retryAfter,
    });
    
    return { allowed: false, retryAfter, requestCount: record.count };
  }

  record.count++;
  
  // Log when approaching limit (80% threshold)
  if (record.count === Math.floor(RATE_LIMIT_MAX_REQUESTS * 0.8)) {
    logRateLimitEvent("THRESHOLD_WARNING", {
      ip: identifier.substring(0, 8) + "***",
      requestCount: record.count,
      limit: RATE_LIMIT_MAX_REQUESTS,
      threshold: "80%",
    });
  }
  
  return { allowed: true, requestCount: record.count };
}

// Clean up old rate limit entries and log stats periodically
setInterval(() => {
  const now = Date.now();
  let cleaned = 0;
  
  for (const [key, value] of rateLimitStore.entries()) {
    if (now > value.resetTime) {
      if (value.blockedCount > 0) {
        logRateLimitEvent("WINDOW_SUMMARY", {
          ip: key.substring(0, 8) + "***",
          totalRequests: value.count,
          blockedAttempts: value.blockedCount,
        });
      }
      rateLimitStore.delete(key);
      cleaned++;
    }
  }
  
  // Log periodic stats
  if (rateLimitStats.totalRequests > 0) {
    logRateLimitEvent("STATS", {
      totalRequests: rateLimitStats.totalRequests,
      blockedRequests: rateLimitStats.blockedRequests,
      uniqueIPs: rateLimitStats.uniqueIPs.size,
      blockRate: ((rateLimitStats.blockedRequests / rateLimitStats.totalRequests) * 100).toFixed(2) + "%",
      activeTrackers: rateLimitStore.size,
      cleanedEntries: cleaned,
    });
  }
}, 60 * 1000);

const FREE_DAILY_LIMIT = 10;

async function getVerifiedUserId(authHeader: string | null, supabaseUrl: string): Promise<string | null> {
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }

  const token = authHeader.slice(7);
  
  // Check if it's the anon key (not a user JWT)
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  if (token === anonKey) {
    return null;
  }

  try {
    const supabase = createClient(supabaseUrl, anonKey!, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data, error } = await supabase.auth.getUser();
    if (error || !data?.user) return null;
    return data.user.id;
  } catch {
    return null;
  }
}

// Only accept values that look like real IP addresses. The last entry of
// x-forwarded-for is the one appended by the edge proxy for the actual
// connection; caller-supplied entries come first and must never be used as a
// lookup key, otherwise a visitor could read another visitor's quota row.
function isValidIp(value: string): boolean {
  const v = value.trim();
  if (/^(\d{1,3}\.){3}\d{1,3}$/.test(v)) return true; // IPv4
  return v.includes(":") && v.length <= 45 && /^[0-9a-fA-F:.]+$/.test(v); // IPv6-ish
}

function getClientIp(req: Request): string | null {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const entries = forwarded.split(",").map((e) => e.trim()).filter(Boolean);
    const last = entries[entries.length - 1];
    if (last && isValidIp(last)) return last;
  }
  const cf = req.headers.get("cf-connecting-ip");
  if (cf && isValidIp(cf)) return cf;
  const real = req.headers.get("x-real-ip");
  if (real && isValidIp(real)) return real;
  return null;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const clientIp = getClientIp(req) ?? "unknown";

    // Check rate limit first
    const rateLimitResult = checkRateLimit(clientIp);
    if (!rateLimitResult.allowed) {
      console.log(`Rate limit exceeded for IP: ${clientIp}`);
      return new Response(
        JSON.stringify({
          error: "Too many requests. Please slow down.",
          retryAfter: rateLimitResult.retryAfter,
        }),
        {
          status: 429,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
            "Retry-After": String(rateLimitResult.retryAfter),
          },
        }
      );
    }

    const authHeader = req.headers.get("authorization");
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const userId = await getVerifiedUserId(authHeader, supabaseUrl);

    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, serviceRoleKey);

    const today = new Date().toISOString().split("T")[0];

    // Never perform a privileged lookup keyed on a caller-controlled value:
    // without a verified user and a platform-derived IP, return defaults
    // without reading anyone's quota row.
    let data: { generation_count?: number } | null = null;

    if (userId || clientIp !== "unknown") {
      let query = supabase
        .from("daily_usage_quotas")
        .select("generation_count")
        .eq("usage_date", today);

      query = userId
        ? query.eq("user_id", userId)
        : query.eq("ip_address", clientIp);

      const { data: row, error } = await query.maybeSingle();
      if (error) {
        console.error("Error fetching quota:", error);
        throw error;
      }
      data = row;
    }

    const used = data?.generation_count || 0;
    const remaining = Math.max(0, FREE_DAILY_LIMIT - used);

    // Calculate reset time (midnight UTC)
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
    tomorrow.setUTCHours(0, 0, 0, 0);
    const resetsInMs = tomorrow.getTime() - now.getTime();
    const resetsInHours = Math.ceil(resetsInMs / (1000 * 60 * 60));

    return new Response(
      JSON.stringify({
        used,
        limit: FREE_DAILY_LIMIT,
        remaining,
        resetsInHours,
        resetsAt: tomorrow.toISOString(),
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in get-quota-status:", error);
    return new Response(
      JSON.stringify({
        used: 0,
        limit: FREE_DAILY_LIMIT,
        remaining: FREE_DAILY_LIMIT,
        resetsInHours: 24,
        error: "Failed to fetch quota status",
      }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
