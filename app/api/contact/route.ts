import { NextRequest, NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { checkRateLimit, rateLimitResponseInit, getClientIp } from "@/lib/rate-limit";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SUBJECT_LABELS: Record<string, string> = {
  collaboration: "Colaboración / Collaboration",
  proposal: "Propuesta / Proposal",
  sponsorship: "Patrocinio / Sponsorship",
  other: "Otro / Other",
};

const FROM_ADDRESS = { name: "Clipnexo", email: "no-responder@clipnexo.com" };

type ContactBody = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  turnstileToken?: string;
};

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n\x00-\x1F]/g, " ").trim();
}

export async function POST(request: NextRequest) {
  const rate = checkRateLimit(request, { key: "contact-form", limit: 5, windowMs: 10 * 60_000 });
  if (!rate.allowed) {
    return NextResponse.json({ success: false, error: "rate_limited" }, rateLimitResponseInit(rate));
  }

  let body: ContactBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: "invalid_body" }, { status: 400 });
  }

  const name = sanitizeHeaderValue((body.name ?? "").slice(0, 120));
  const email = (body.email ?? "").trim().slice(0, 200);
  const subjectKey = body.subject && SUBJECT_LABELS[body.subject] ? body.subject : "other";
  const message = (body.message ?? "").trim().slice(0, 5000);
  const turnstileToken = (body.turnstileToken ?? "").trim();

  if (!name || !email || !message || !EMAIL_REGEX.test(email)) {
    return NextResponse.json({ success: false, error: "validation" }, { status: 400 });
  }
  if (!turnstileToken || turnstileToken.length > 2048) {
    return NextResponse.json({ success: false, error: "turnstile_missing" }, { status: 400 });
  }

  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    return NextResponse.json({ success: false, error: "server_misconfigured" }, { status: 500 });
  }

  const remoteIp = getClientIp(request);

  let verified = false;
  try {
    const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret,
        response: turnstileToken,
        ...(remoteIp && remoteIp !== "unknown" ? { remoteip: remoteIp } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    const verifyData = (await verifyRes.json()) as { success?: boolean };
    verified = verifyRes.ok && verifyData.success === true;
  } catch {
    verified = false;
  }

  if (!verified) {
    return NextResponse.json({ success: false, error: "turnstile_failed" }, { status: 403 });
  }

  const to = (process.env.CONTACT_TO || "clipnexod@gmail.com").trim();

  try {
    const { env } = await getCloudflareContext({ async: true });
    if (!env.SEND_EMAIL) {
      return NextResponse.json({ success: false, error: "email_not_configured" }, { status: 500 });
    }

    await env.SEND_EMAIL.send({
      from: FROM_ADDRESS,
      to,
      subject: sanitizeHeaderValue(`[Clipnexo contacto] ${SUBJECT_LABELS[subjectKey]} - ${name}`),
      text: `Nombre: ${name}\nCorreo: ${email}\nAsunto: ${SUBJECT_LABELS[subjectKey]}\n\nMensaje:\n${message}`,
    });
  } catch (err) {
    console.error("contact send_email failed:", err);
    return NextResponse.json({ success: false, error: "email_send_failed" }, { status: 502 });
  }

  return NextResponse.json({ success: true });
}
