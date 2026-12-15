import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { validateContact } from "@/lib/validation";
import { deliverMessage } from "@/lib/contact-delivery";

export const runtime = "nodejs";

/* ---- Very small in-memory rate limit (per server instance). ----
   Good enough to stop casual spam. For heavy traffic use Upstash/Vercel KV. */
const hits = new Map<string, { count: number; reset: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function limited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) {
    return NextResponse.json(
      { error: "Too many messages. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: pretend success so bots do not learn anything.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const { ok, data, errors } = validateContact(body);
  if (!ok) {
    return NextResponse.json({ error: "Please check the highlighted fields.", errors }, { status: 400 });
  }

  try {
    // Template: deliverMessage() is a stub that reports "not-configured". See src/lib/contact-delivery.ts
    const result = await deliverMessage(data);

    if (result === "not-configured") {
      console.error("[contact] Email sending is not set up yet. See src/lib/contact-delivery.ts");
      return NextResponse.json(
        {
          error: `Messaging is temporarily unavailable. Please email us at ${siteConfig.business.email}.`,
        },
        { status: 503 },
      );
    }
    if (result !== "sent") throw new Error("Delivery failed");
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] send failed", err);
    return NextResponse.json(
      { error: "We could not send your message. Please try again later." },
      { status: 502 },
    );
  }
}
