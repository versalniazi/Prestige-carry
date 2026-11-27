import { NextResponse } from "next/server";
import { validateContact, type ContactPayload } from "@/lib/contact";
import { site } from "@/lib/site";

/**
 * Contact form endpoint.
 *
 * Delivery uses Resend's HTTP API (https://resend.com) — no SDK dependency.
 * Required environment variables (see .env.example):
 *   RESEND_API_KEY      – API key from Resend
 *   CONTACT_FROM_EMAIL  – verified sender, e.g. "Website <website@your-domain.com>"
 *   CONTACT_TO_EMAIL    – optional, defaults to the official company email
 *
 * If these are missing the endpoint responds 503 `not_configured` and the form
 * tells the visitor to email directly — it never pretends a message was sent.
 *
 * Spam protection: honeypot field, minimum fill time, basic per-IP rate limiting,
 * strict server-side validation and payload size limits.
 */

export const runtime = "nodejs";

const MIN_FILL_MS = 3000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map<string, number[]>(); // best-effort, per server instance

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_MAX;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > 20_000) return NextResponse.json({ ok: false, error: "too_large" }, { status: 413 });

  let body: Partial<ContactPayload>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot or too-fast submission → silently accept without sending (don't tip off bots).
  const startedAt = Number(body.startedAt);
  if ((body.website ?? "").trim() !== "" || (Number.isFinite(startedAt) && Date.now() - startedAt < MIN_FILL_MS)) {
    return NextResponse.json({ ok: true });
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const errors = validateContact(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, error: "validation", fields: errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  if (!apiKey || !from) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const data = {
    name: body.name!.trim(),
    email: body.email!.trim(),
    company: (body.company ?? "").trim() || "—",
    service: body.service!,
    budget: (body.budget ?? "").trim() || "Not specified",
    message: body.message!.trim(),
  };

  const text = [
    `New enquiry from the ${site.name} website`,
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company: ${data.company}`,
    `Service: ${data.service}`,
    `Budget: ${data.budget}`,
    "",
    "Message:",
    data.message,
  ].join("\n");

  const rows = [
    ["Name", data.name],
    ["Email", data.email],
    ["Company", data.company],
    ["Service", data.service],
    ["Budget", data.budget],
  ]
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#666">${k}</td><td style="padding:6px 0"><strong>${escapeHtml(v)}</strong></td></tr>`)
    .join("");
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;color:#111">
<h2 style="margin:0 0 16px">New website enquiry</h2>
<table>${rows}</table>
<p style="margin:20px 0 6px;color:#666">Message</p>
<p style="white-space:pre-wrap;margin:0">${escapeHtml(data.message)}</p></div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `New enquiry: ${data.service} — ${data.name}`,
        text,
        html,
      }),
    });
    if (!res.ok) {
      console.error("Contact form delivery failed", res.status, await res.text().catch(() => ""));
      return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
    }
  } catch (err) {
    console.error("Contact form delivery error", err);
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
