import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { profile } from "@/data/profile";
import { MAX_BODY_BYTES, validateContact, type ContactInput } from "@/lib/contact-validation";
import { checkRateLimit } from "@/lib/rate-limit";

// Nodemailer needs Node APIs, so this route must not run on the Edge runtime.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SUCCESS_MESSAGE = "Thanks, your message has been sent. I'll get back to you soon.";
const GENERIC_FAILURE = "Your message could not be sent right now. Please try again later or reach me on LinkedIn.";

function json(status: number, body: Record<string, unknown>, headers?: Record<string, string>) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function clientKey(req: Request): string {
  // Hash the address so raw IPs are never stored or logged.
  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || req.headers.get("x-real-ip") || "unknown";
  return createHash("sha256").update(ip).digest("hex");
}

function buildPlainText(data: ContactInput): string {
  return [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Subject: ${data.subject || "(none)"}`,
    "",
    "Message:",
    data.message,
    "",
    "---",
    "Sent from the contact form on your portfolio website.",
  ].join("\n");
}

export async function POST(req: Request) {
  if (!(req.headers.get("content-type") ?? "").includes("application/json")) {
    return json(415, { ok: false, error: "Unsupported request format." });
  }

  const raw = await req.text();
  if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
    return json(413, { ok: false, error: "Message is too large." });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: "Invalid request." });
  }
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return json(400, { ok: false, error: "Invalid request." });
  }

  const limit = checkRateLimit(clientKey(req));
  if (!limit.allowed) {
    return json(
      429,
      { ok: false, error: "Too many messages sent recently. Please wait a few minutes and try again." },
      { "Retry-After": String(limit.retryAfterSec) },
    );
  }

  // Honeypot: real visitors never fill the hidden "website" field. Bots get a success
  // response but nothing is sent.
  const honeypot = (body as Record<string, unknown>).website;
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return json(200, { ok: true, message: SUCCESS_MESSAGE });
  }

  const result = validateContact(body);
  if (!result.ok) {
    return json(400, { ok: false, error: "Please check the highlighted fields.", errors: result.errors });
  }
  const data = result.data;

  const user = process.env.GMAIL_USER?.trim();
  // Google shows app passwords with spaces; they are not part of the secret.
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  const to = process.env.CONTACT_TO_EMAIL?.trim() || profile.email;

  if (!user || !pass) {
    // Log the fact of misconfiguration only, never the values.
    console.error("contact: GMAIL_USER or GMAIL_APP_PASSWORD is not configured");
    return json(500, { ok: false, error: GENERIC_FAILURE });
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  try {
    await transporter.sendMail({
      // The sender is always the authenticated Gmail account. The visitor's address only
      // goes in Reply-To, so the owner can reply directly without spoofing From.
      from: { name: "Portfolio Contact Form", address: user },
      to,
      replyTo: { name: data.name, address: data.email },
      subject: `[Portfolio] ${data.subject || `Message from ${data.name}`}`.slice(0, 200),
      text: buildPlainText(data),
    });
  } catch (err) {
    // Log only the error code. Message content and credentials are never logged.
    const code = typeof (err as { code?: unknown })?.code === "string" ? (err as { code: string }).code : "unknown";
    console.error(`contact: sendMail failed (code=${code})`);
    return json(500, { ok: false, error: GENERIC_FAILURE });
  } finally {
    transporter.close();
  }

  return json(200, { ok: true, message: SUCCESS_MESSAGE });
}

export function GET() {
  return json(405, { ok: false, error: "Method not allowed." }, { Allow: "POST" });
}
