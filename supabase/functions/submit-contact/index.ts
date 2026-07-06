import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { Resend } from "https://esm.sh/resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000; // 5 minutes

// In-memory rate limit store (resets on function cold start, but provides good protection)
const rateLimitStore = new Map<string, number[]>();

function checkRateLimit(identifier: string): { allowed: boolean; remainingSeconds: number } {
  const now = Date.now();
  const timestamps = rateLimitStore.get(identifier) || [];
  
  // Filter out old timestamps
  const validTimestamps = timestamps.filter(ts => now - ts < RATE_LIMIT_WINDOW_MS);
  
  if (validTimestamps.length >= RATE_LIMIT_MAX) {
    const oldestTimestamp = Math.min(...validTimestamps);
    const remainingMs = RATE_LIMIT_WINDOW_MS - (now - oldestTimestamp);
    return { allowed: false, remainingSeconds: Math.ceil(remainingMs / 1000) };
  }
  
  // Add current timestamp and store
  validTimestamps.push(now);
  rateLimitStore.set(identifier, validTimestamps);
  
  return { allowed: true, remainingSeconds: 0 };
}

function getClientIP(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
         req.headers.get("x-real-ip") ||
         req.headers.get("cf-connecting-ip") ||
         "unknown";
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function sendNotificationEmail(name: string, email: string, subject: string, message: string) {
  const adminEmail = "support@writebd.com";
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br>');

  try {
    const emailResponse = await resend.emails.send({
      from: "WriteBD Contact <onboarding@resend.dev>",
      to: [adminEmail],
      subject: `New Contact Form: ${subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>From:</strong> ${safeName} (${safeEmail})</p>
        <p><strong>Subject:</strong> ${safeSubject}</p>
        <hr />
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
        <hr />
        <p style="color: #666; font-size: 12px;">This message was sent via the WriteBD contact form.</p>
      `,
    });
    
    console.log("Admin notification email sent:", emailResponse);
    return { success: true, response: emailResponse };
  } catch (error) {
    console.error("Failed to send admin notification email:", error);
    return { success: false, error };
  }
}

async function sendUserConfirmationEmail(name: string, email: string, subject: string) {
  const safeName = escapeHtml(name);
  const safeSubject = escapeHtml(subject);
  try {
    const emailResponse = await resend.emails.send({
      from: "WriteBD <onboarding@resend.dev>",
      to: [email],
      subject: "We received your message - WriteBD",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #234CE3;">Thank you for contacting us, ${safeName}!</h2>
          <p>We have received your message regarding:</p>
          <p style="background: #f5f5f5; padding: 12px; border-radius: 6px; font-style: italic;">"${safeSubject}"</p>
          <p>Our team will review your inquiry and get back to you as soon as possible, typically within 24-48 hours.</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;" />
          <p style="color: #666; font-size: 14px;">Best regards,<br/>The WriteBD Team</p>
          <p style="color: #999; font-size: 12px;">This is an automated confirmation email. Please do not reply directly to this message.</p>
        </div>
      `,
    });
    
    console.log("User confirmation email sent:", emailResponse);
    return { success: true, response: emailResponse };
  } catch (error) {
    console.error("Failed to send user confirmation email:", error);
    return { success: false, error };
  }
}

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const clientIP = getClientIP(req);
    console.log(`Contact form submission from IP: ${clientIP}`);

    // Check rate limit
    const { allowed, remainingSeconds } = checkRateLimit(clientIP);
    if (!allowed) {
      console.log(`Rate limit exceeded for IP: ${clientIP}`);
      return new Response(
        JSON.stringify({ 
          error: "Too many submissions", 
          remainingSeconds,
          message: `Please wait ${Math.ceil(remainingSeconds / 60)} minutes before submitting again.`
        }),
        { 
          status: 429, 
          headers: { ...corsHeaders, "Content-Type": "application/json" } 
        }
      );
    }

    const { name, email, subject, message } = await req.json();

    // Validate input
    if (!name || !email || !subject || !message) {
      return new Response(
        JSON.stringify({ error: "All fields are required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Basic validation
    if (name.length > 100 || email.length > 255 || subject.length > 200 || message.length > 2000) {
      return new Response(
        JSON.stringify({ error: "Field length exceeded" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: "Invalid email format" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Create Supabase client with service role
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Insert contact message
    const { error } = await supabase
      .from("contact_messages")
      .insert({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
      });

    if (error) {
      console.error("Database error:", error);
      return new Response(
        JSON.stringify({ error: "Failed to save message" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Send email notifications (non-blocking - don't fail if emails fail)
    const [adminEmailResult, userEmailResult] = await Promise.all([
      sendNotificationEmail(name.trim(), email.trim(), subject.trim(), message.trim()),
      sendUserConfirmationEmail(name.trim(), email.trim(), subject.trim())
    ]);
    
    if (!adminEmailResult.success) {
      console.warn("Admin notification email failed but message was saved");
    }
    if (!userEmailResult.success) {
      console.warn("User confirmation email failed but message was saved");
    }

    console.log(`Contact message saved successfully from IP: ${clientIP}`);
    return new Response(
      JSON.stringify({ success: true, message: "Message sent successfully" }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("Error in submit-contact function:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});