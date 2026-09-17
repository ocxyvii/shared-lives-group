import { NextResponse } from "next/server";
import { contactReasons } from "@/data/contact";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Very small in-memory rate limiter. Resets on cold start — a first line of
 * defence, not a substitute for platform-level limits. */
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;
/** Submissions faster than this are almost certainly automated. */
const MIN_FILL_MS = 900;

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  organization?: unknown;
  reason?: unknown;
  message?: unknown;
  website?: unknown;
  elapsedMs?: unknown;
}

const recentHits = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const hits = (recentHits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recentHits.set(key, hits);

  if (recentHits.size > 2000) {
    for (const [k, v] of recentHits) {
      if (v.every((t) => now - t >= WINDOW_MS)) recentHits.delete(k);
    }
  }

  return hits.length > MAX_REQUESTS;
}

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return (
    forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown"
  );
}

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().replace(/[\r\n\0]/g, " ").slice(0, max) : "";
}

function sanitizeForEmail(value: string): string {
  return value.replace(/[\r\n\0]/g, " ").trim();
}

const resendKey = process.env.RESEND_API_KEY;
const to = process.env.CONTACT_TO_EMAIL;
const from = process.env.CONTACT_FROM_EMAIL;

if (process.env.NODE_ENV === "production" && (!resendKey || !to || !from)) {
  console.warn(
    "[contact] Email delivery is not fully configured. Set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL so contact form messages are delivered.",
  );
}

export async function POST(request: Request) {
  if (isRateLimited(clientKey(request))) {
    return NextResponse.json(
      { error: "Too many messages from this connection. Please wait a moment and try again." },
      { status: 429 },
    );
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "We couldn't read your message. Please try again." }, { status: 400 });
  }

  const elapsedMs =
    typeof payload.elapsedMs === "number" ? payload.elapsedMs : Number.POSITIVE_INFINITY;

  // Honeypot filled, or submitted implausibly fast. Silently accept and drop.
  if (payload.website || elapsedMs < MIN_FILL_MS) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const name = clean(payload.name, 120);
  const email = clean(payload.email, 254).toLowerCase();
  const organization = clean(payload.organization, 120);
  const reason = clean(payload.reason, 120);
  const message = clean(payload.message, 3000);

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Please enter your name.";
  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (message.length < 3) errors.message = "Please write a short message.";
  else if (message.length > 3000) errors.message = "Please keep your message under 3,000 characters.";
  if (reason && !(contactReasons as readonly string[]).includes(reason)) {
    errors.reason = "Please choose a valid reason.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  const reasonLabel = sanitizeForEmail(reason || "Not specified");

  // Email delivery is optional in development and required in production.
  // Configure RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL in .env.
  if (resendKey && to) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `Shared Lives Group website <${sanitizeForEmail(from || "onboarding@resend.dev")}>`,
          to: [sanitizeForEmail(to)],
          subject: `New contact from ${sanitizeForEmail(name)}`,
          text: [
            `Name: ${sanitizeForEmail(name)}`,
            `Email: ${sanitizeForEmail(email)}`,
            `Organisation: ${sanitizeForEmail(organization || "—")}`,
            `Reason: ${reasonLabel}`,
            "",
            sanitizeForEmail(message),
          ].join("\n"),
          reply_to: sanitizeForEmail(email),
        }),
      });

      if (!res.ok) {
        console.error("Contact email failed:", res.status, await res.text());
        return NextResponse.json(
          { error: "We couldn't send your message. Please try again." },
          { status: 500 },
        );
      }
    } catch (err) {
      console.error("Contact email error:", err);
      return NextResponse.json(
        { error: "We couldn't send your message. Please try again." },
        { status: 500 },
      );
    }
  } else if (process.env.NODE_ENV === "production") {
    // In production mail should be configured; fail loudly rather than silently.
    console.error("[contact] Received a message but RESEND_API_KEY/CONTACT_TO_EMAIL are not configured.");
    return NextResponse.json(
      { error: "We couldn't send your message. Please try again later." },
      { status: 500 },
    );
  } else {
    console.info("[contact] message received (dev mode):", {
      reason: reasonLabel,
      organization: sanitizeForEmail(organization || "not provided"),
      email: sanitizeForEmail(email),
    });
  }

  return NextResponse.json(
    {
      ok: true,
      integration: resendKey && to ? "email_configured" : "email_not_configured",
      message:
        resendKey && to
          ? "Your message has been sent."
          : "Message accepted in this environment; email delivery is not yet connected. Configure RESEND_API_KEY, CONTACT_TO_EMAIL, and CONTACT_FROM_EMAIL to enable live delivery.",
    },
    { status: 200 },
  );
}
