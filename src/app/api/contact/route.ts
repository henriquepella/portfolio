import { NextResponse } from "next/server";
import { siteConfig } from "@/content/site";
import {
  HONEYPOT_FIELD,
  validateContact,
  type ContactResponse,
} from "@/lib/contact";

/**
 * Contact form endpoint. Validates on the server, filters bots, rate-limits
 * per IP and forwards to FormSubmit from the server, so the delivery target
 * never ships to the browser.
 *
 * FormSubmit target, in order: FORMSUBMIT_ID (server-only, preferred),
 * NEXT_PUBLIC_FORMSUBMIT_ID (V1's variable, still read so the existing
 * Vercel setting keeps working), then the address in siteConfig.
 */

const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
// ponytail: in-memory, per serverless instance, so a determined sender can
// spread across instances. Move to a shared store (Vercel KV / Upstash) if
// abuse ever shows up in the inbox.
const hits = new Map<string, number[]>();

function isRateLimited(key: string, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  const limited = recent.length >= MAX_PER_WINDOW;
  if (!limited) recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5_000) hits.clear(); // bound memory on a long-lived instance
  return limited;
}

/** Browsers always send Origin on POST; a foreign or opaque ("null") one is a cross-site post. */
function isSameOrigin(origin: string | null, requestUrl: string): boolean {
  if (!origin) return true;
  try {
    return new URL(origin).host === new URL(requestUrl).host;
  } catch {
    return false;
  }
}

function reply(body: ContactResponse, status: number) {
  return NextResponse.json(body, { status });
}

export async function POST(request: Request) {
  if (!isSameOrigin(request.headers.get("origin"), request.url)) {
    return reply({ ok: false, error: "bad_request" }, 403);
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      throw new Error("not an object");
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return reply({ ok: false, error: "bad_request" }, 400);
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (isRateLimited(ip)) {
    return reply({ ok: false, error: "rate_limited" }, 429);
  }

  // Honeypot filled: a bot. Answer like a success so it learns nothing;
  // nothing is forwarded.
  const honeypot = body[HONEYPOT_FIELD];
  if (typeof honeypot === "string" && honeypot.length > 0) {
    return reply({ ok: true }, 200);
  }

  const { data, errors } = validateContact(body);
  if (Object.keys(errors).length > 0) {
    return reply({ ok: false, error: "validation", fields: errors }, 422);
  }

  const target =
    process.env.FORMSUBMIT_ID ||
    process.env.NEXT_PUBLIC_FORMSUBMIT_ID ||
    siteConfig.email;

  try {
    const res = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(target)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          // FormSubmit rejects requests without a web origin.
          Origin: siteConfig.url,
          Referer: `${siteConfig.url}/`,
        },
        body: JSON.stringify({
          ...data,
          _subject: `Portfolio: ${data.subject}`,
          _template: "table",
          _captcha: "false",
        }),
        signal: AbortSignal.timeout(10_000),
      },
    );
    const result = (await res.json().catch(() => null)) as {
      success?: unknown;
    } | null;
    if (!res.ok || String(result?.success) !== "true") {
      // Status only: the message itself is personal data and stays out of logs.
      console.error(`[contact] FormSubmit refused the message (HTTP ${res.status})`);
      return reply({ ok: false, error: "delivery_failed" }, 502);
    }
  } catch (error) {
    console.error("[contact] FormSubmit unreachable:", (error as Error).name);
    return reply({ ok: false, error: "delivery_failed" }, 502);
  }

  return reply({ ok: true }, 200);
}
