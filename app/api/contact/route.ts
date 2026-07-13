import { NextResponse } from "next/server";
import { Resend } from "resend";
import { createClient } from "@supabase/supabase-js";
import { siteConfig } from "@/lib/constants";

// Memory rate limit fallback (when database is not available)
const memoryRateLimit = new Map<string, { count: number; resetAt: number }>();

function checkMemoryRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = memoryRateLimit.get(ip);

  if (!entry || now > entry.resetAt) {
    memoryRateLimit.set(ip, { count: 1, resetAt: now + 60 * 60 * 1000 });
    return true;
  }

  if (entry.count >= 3) return false;

  entry.count++;
  return true;
}

// Initialize Supabase Client if environment variables exist
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = supabaseUrl && supabaseServiceKey 
  ? createClient(supabaseUrl, supabaseServiceKey) 
  : null;

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // 1. Honeypot check (spam protection)
    if (body.honeypot) {
      console.log("Honeypot field triggered. Blocking submission.");
      return NextResponse.json({ success: true, message: "Message sent successfully." });
    }

    // Get client IP address
    const ip = request.headers.get("x-forwarded-for") ?? "127.0.0.1";

    // 2. Validate standard fields
    if (!body.name || !body.email || !body.subject || !body.message) {
      return NextResponse.json(
        { success: false, message: "All fields are required." },
        { status: 400 }
      );
    }

    if (body.name.length < 2) {
      return NextResponse.json(
        { success: false, message: "Name must be at least 2 characters." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { success: false, message: "Invalid email address." },
        { status: 400 }
      );
    }

    if (body.message.length < 20 || body.message.length > 1000) {
      return NextResponse.json(
        { success: false, message: "Message must be between 20 and 1000 characters." },
        { status: 400 }
      );
    }

    // 3. Spam Protection: Rate Limiting
    let isRateLimited = false;
    if (supabase) {
      try {
        const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
        const { count, error } = await supabase
          .from("contact_submissions")
          .select("*", { count: "exact", head: true })
          .eq("ip_address", ip)
          .gt("created_at", oneHourAgo);

        if (!error && count !== null && count >= 3) {
          isRateLimited = true;
        }
      } catch (err) {
        console.error("Supabase rate limit check failed, falling back to memory:", err);
        isRateLimited = !checkMemoryRateLimit(ip);
      }
    } else {
      isRateLimited = !checkMemoryRateLimit(ip);
    }

    if (isRateLimited) {
      return NextResponse.json(
        { success: false, message: "Submission limit exceeded. Please try again in an hour." },
        { status: 429 }
      );
    }

    // 4. Spam Protection: Duplicate Check
    if (supabase) {
      try {
        const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
        const { data: duplicates, error: duplicateError } = await supabase
          .from("contact_submissions")
          .select("id")
          .eq("email", body.email)
          .eq("message", body.message)
          .gt("created_at", fiveMinutesAgo)
          .limit(1);

        if (!duplicateError && duplicates && duplicates.length > 0) {
          return NextResponse.json(
            { success: false, message: "Duplicate submission detected. We have already received your message." },
            { status: 400 }
          );
        }
      } catch (err) {
        console.error("Supabase duplicate check failed:", err);
      }
    }

    // 5. Store in Database (Supabase)
    let submissionId: string | null = null;
    let dbErrorOccurred = false;

    if (supabase) {
      try {
        const { data, error } = await supabase
          .from("contact_submissions")
          .insert({
            name: body.name,
            email: body.email,
            subject: body.subject,
            message: body.message,
            ip_address: ip,
          })
          .select("id")
          .single();

        if (error) {
          console.error("Failed to store submission in database:", error);
          dbErrorOccurred = true;
        } else if (data) {
          submissionId = data.id;
        }
      } catch (err) {
        console.error("Failed to store submission in database (exception):", err);
        dbErrorOccurred = true;
      }
    } else {
      console.warn("Supabase not configured. Skipping database storage.");
    }

    // 6. Send Email Notification (Resend)
    const apiKey = process.env.RESEND_API_KEY;
    let emailSent = false;
    let emailErrorMsg: string | null = null;

    if (apiKey) {
      try {
        const resend = new Resend(apiKey);
        await resend.emails.send({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: siteConfig.email,
          replyTo: body.email, // Allow directly replying to the sender
          subject: `[Portfolio Contact] ${body.subject} — ${body.name}`,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${body.name}</p>
            <p><strong>Email:</strong> ${body.email}</p>
            <p><strong>Subject:</strong> ${body.subject}</p>
            <p><strong>Timestamp:</strong> ${new Date().toLocaleString()}</p>
            <p><strong>IP Address:</strong> ${ip}</p>
            <hr />
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap; background-color: #f5f5f5; padding: 15px; border-radius: 5px;">${body.message}</p>
          `,
        });
        emailSent = true;
      } catch (err) {
        const error = err as Error;
        console.error("Failed to send email via Resend:", error);
        emailErrorMsg = error?.message || "Unknown error";
      }
    } else {
      console.error("RESEND_API_KEY not configured");
      emailErrorMsg = "RESEND_API_KEY not configured";
    }

    // 7. Update Database with Email Delivery Status
    if (supabase && submissionId) {
      try {
        await supabase
          .from("contact_submissions")
          .update({
            email_sent: emailSent,
            email_error: emailErrorMsg,
          })
          .eq("id", submissionId);
      } catch (err) {
        console.error("Failed to update database with email delivery status:", err);
      }
    }

    // 8. Respond to the client
    if ((supabase && !dbErrorOccurred) || emailSent) {
      return NextResponse.json({
        success: true,
        message: emailSent
          ? "Message sent successfully!"
          : "Message saved, but email notification failed. The owner will still see it.",
      });
    }

    return NextResponse.json(
      { success: false, message: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  } catch (err) {
    console.error("Contact API route exception:", err);
    return NextResponse.json(
      { success: false, message: "Internal server error." },
      { status: 500 }
    );
  }
}
