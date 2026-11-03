import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Rate limiting configuration
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 20; // Max 20 requests per minute per IP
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
    function: "generate-content",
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
      windowRemaining: retryAfter,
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
      // Log if this IP was blocked during the window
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
  
  // Log periodic stats every 5 minutes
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

// Quota constants
const FREE_DAILY_LIMIT = 10;

const toneInstructions: Record<string, string> = {
  formal: "Write in a formal, professional tone. Use proper grammar, avoid contractions, and maintain a sophisticated vocabulary.",
  casual: "Write in a casual, conversational tone. Use everyday language, contractions are fine, and keep it friendly and approachable.",
  friendly: "Write in a warm, friendly tone. Be encouraging, use inclusive language, and make the reader feel welcomed.",
  academic: "Write in an academic tone. Use scholarly language, cite-worthy phrasing, and maintain objectivity.",
  creative: "Write in a creative, expressive tone. Use vivid imagery, metaphors, and engaging storytelling techniques.",
};

interface QuotaRecord {
  id: string;
  generation_count: number;
}

async function checkAndIncrementQuota(
  supabaseUrl: string,
  serviceRoleKey: string,
  userId: string | null,
  ipAddress: string
): Promise<{ allowed: boolean; remaining: number; used: number }> {
  const supabase = createClient(supabaseUrl, serviceRoleKey);
  const today = new Date().toISOString().split("T")[0];

  try {
    // Query current usage - use raw query approach
    const { data, error: selectError } = await supabase
      .from("daily_usage_quotas")
      .select("id, generation_count")
      .eq("usage_date", today)
      .eq(userId ? "user_id" : "ip_address", userId || ipAddress)
      .maybeSingle();

    if (selectError) {
      console.error("Error checking quota:", selectError);
      return { allowed: true, remaining: FREE_DAILY_LIMIT, used: 0 };
    }

    const existing = data as QuotaRecord | null;
    const currentCount = existing?.generation_count || 0;

    if (currentCount >= FREE_DAILY_LIMIT) {
      return { allowed: false, remaining: 0, used: currentCount };
    }

    // Increment or create quota record
    if (existing) {
      await supabase
        .from("daily_usage_quotas")
        .update({ generation_count: currentCount + 1 })
        .eq("id", existing.id);
    } else {
      const insertData: Record<string, string | number> = {
        usage_date: today,
        generation_count: 1,
      };

      if (userId) {
        insertData.user_id = userId;
      } else {
        insertData.ip_address = ipAddress;
      }

      await supabase.from("daily_usage_quotas").insert(insertData);
    }

    return {
      allowed: true,
      remaining: FREE_DAILY_LIMIT - currentCount - 1,
      used: currentCount + 1,
    };
  } catch (error) {
    console.error("Quota check error:", error);
    return { allowed: true, remaining: FREE_DAILY_LIMIT, used: 0 };
  }
}

async function getVerifiedUserId(authHeader: string | null, supabaseUrl: string): Promise<string | null> {
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }

  const token = authHeader.slice(7);
  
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

// Same platform-derived IP rules as get-quota-status: only the last
// x-forwarded-for entry (appended by the edge proxy) is used as a quota key,
// never caller-supplied first entries.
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
    // Use the platform-derived IP (last x-forwarded-for entry, appended by the
    // edge proxy) so a caller cannot choose which quota row to read or write.
    const clientIp = getClientIp(req) ?? "unknown";

    // Check rate limit first
    const rateLimitResult = checkRateLimit(clientIp);
    if (!rateLimitResult.allowed) {
      console.log(`Rate limit exceeded for IP: ${clientIp}`);
      return new Response(
        JSON.stringify({
          error: "Too many requests. Please slow down.",
          errorBn: "অনেক বেশি অনুরোধ। অনুগ্রহ করে ধীরে চলুন।",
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
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const userId = await getVerifiedUserId(authHeader, supabaseUrl);

    // Check quota
    const quotaResult = await checkAndIncrementQuota(supabaseUrl, serviceRoleKey, userId, clientIp);

    if (!quotaResult.allowed) {
      console.log(`Quota exceeded for ${userId ? `user: ${userId}` : `IP: ${clientIp}`}`);
      return new Response(
        JSON.stringify({
          error: "Daily limit reached. You've used all 10 free generations today.",
          errorBn: "দৈনিক সীমা শেষ। আজ আপনার ১০টি ফ্রি জেনারেশন শেষ হয়েছে।",
          quotaExceeded: true,
          used: quotaResult.used,
          limit: FREE_DAILY_LIMIT,
          remaining: 0,
        }),
        {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const { prompt, tone = "formal", type = "general" } = await req.json();

    // Input validation constants
    const MAX_PROMPT_LENGTH = 10000;
    const allowedTones = ["formal", "casual", "friendly", "academic", "creative"];
    const allowedTypes = ["general", "article", "blog", "email", "social", "essay", "assignment", "cv", "story", "caption", "translation", "grammar", "headline", "meta", "blogideas", "youtube", "instagram"];

    if (!prompt) {
      return new Response(
        JSON.stringify({ error: "Prompt is required", errorBn: "প্রম্পট প্রয়োজন" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Validate prompt length
    if (typeof prompt !== "string" || prompt.length > MAX_PROMPT_LENGTH) {
      return new Response(
        JSON.stringify({
          error: `Prompt too long. Maximum ${MAX_PROMPT_LENGTH} characters allowed.`,
          errorBn: `প্রম্পট খুব বড়। সর্বোচ্চ ${MAX_PROMPT_LENGTH} অক্ষর অনুমোদিত।`,
        }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Validate tone parameter
    if (tone && !allowedTones.includes(tone)) {
      return new Response(
        JSON.stringify({ error: "Invalid tone specified", errorBn: "অবৈধ টোন নির্দিষ্ট করা হয়েছে" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Validate type parameter
    if (type && !allowedTypes.includes(type)) {
      return new Response(
        JSON.stringify({ error: "Invalid content type specified", errorBn: "অবৈধ কন্টেন্ট টাইপ নির্দিষ্ট করা হয়েছে" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY is not configured");
      throw new Error("AI service is not configured");
    }

    const toneInstruction = toneInstructions[tone] || toneInstructions.formal;

    const systemPrompt = `You are WriteBD, an expert AI writing assistant for Bangladesh. You help users create high-quality content in both Bangla and English.

${toneInstruction}

Guidelines:
- Generate well-structured, engaging content
- Use appropriate headings and paragraphs
- Ensure the content is original and plagiarism-free
- For ${type} content, follow best practices for that format
- If the user writes in Bangla, respond in Bangla
- Be helpful and provide actionable, useful content`;

    console.log(
      `Generating ${type} content with ${tone} tone. User: ${userId || "anonymous"}, IP: ${clientIp}, Remaining: ${quotaResult.remaining}`
    );

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: prompt },
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);

      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits exhausted. Please add credits to continue." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      return new Response(
        JSON.stringify({ error: "Failed to generate content. Please try again." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log("Streaming response started");

    // Tee the stream so we can capture the final content for history (logged-in users only)
    if (userId && response.body) {
      const [clientStream, captureStream] = response.body.tee();

      (async () => {
        try {
          const reader = captureStream.getReader();
          const decoder = new TextDecoder();
          let buffer = "";
          let fullContent = "";

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() || "";
            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed.startsWith("data:")) continue;
              const data = trimmed.slice(5).trim();
              if (!data || data === "[DONE]") continue;
              try {
                const parsed = JSON.parse(data);
                const delta = parsed?.choices?.[0]?.delta?.content;
                if (typeof delta === "string") fullContent += delta;
              } catch {
                // ignore non-JSON lines
              }
            }
          }

          if (fullContent.trim().length > 0) {
            const wordCount = fullContent.trim().split(/\s+/).length;
            const adminClient = createClient(supabaseUrl, serviceRoleKey);
            const { error: histErr } = await adminClient.from("generation_history").insert({
              user_id: userId,
              content_type: type,
              prompt,
              generated_content: fullContent,
              tone,
              language: "en",
              word_count: wordCount,
            });
            if (histErr) console.error("Failed to save generation history:", histErr);
          }
        } catch (err) {
          console.error("Error capturing generation history stream:", err);
        }
      })();

      return new Response(clientStream, {
        headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("Error in generate-content function:", error);
    return new Response(
      JSON.stringify({
        error: "An unexpected error occurred. Please try again.",
        errorBn: "একটি অপ্রত্যাশিত ত্রুটি ঘটেছে। অনুগ্রহ করে আবার চেষ্টা করুন।",
      }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
