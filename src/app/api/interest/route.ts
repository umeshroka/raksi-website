import { NextResponse } from "next/server";
import { Resend } from "resend";
import { PRODUCT } from "@/lib/product";

type Body = {
  email?: unknown;
  qty?: unknown;
  /** Which form this came from, purely for labeling the notification email. */
  source?: unknown;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Single signup endpoint for both "I'm interested" (Bottle section, carries a
 * quantity) and the newsletter band (email only). There's no real checkout or
 * stored list yet — every submission is just relayed to NOTIFY_EMAIL via
 * Resend so it lands in an inbox. See README.md for the env vars this needs
 * and how to add real persistence later if the volume outgrows an inbox.
 */
export async function POST(request: Request) {
  let body: Body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Malformed request." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!EMAIL.test(email)) {
    return NextResponse.json(
      { message: "That doesn't look like an email address." },
      { status: 400 },
    );
  }

  const qty =
    typeof body.qty === "number" && Number.isFinite(body.qty) && body.qty > 0
      ? Math.floor(body.qty)
      : null;

  const source = body.source === "newsletter" ? "newsletter" : "bottle";

  const apiKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.NOTIFY_EMAIL;
  const fromEmail = process.env.RESEND_FROM ?? "RAKSI <onboarding@resend.dev>";

  if (!apiKey || !notifyEmail) {
    // Not configured yet — fail loudly in dev rather than silently dropping
    // a real submission. See README.md → "Wire the interest list".
    console.error(
      "[api/interest] RESEND_API_KEY or NOTIFY_EMAIL is not set; submission was not sent.",
      { email, qty, source },
    );
    return NextResponse.json(
      { message: "Signups aren't connected yet — try again shortly." },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const subject =
    source === "bottle"
      ? `Interested: ${qty ?? 1} bottle${qty === 1 ? "" : "s"} — ${email}`
      : `Newsletter signup — ${email}`;

  const { error } = await resend.emails.send({
    from: fromEmail,
    to: notifyEmail,
    replyTo: email,
    subject,
    text: [
      `Email: ${email}`,
      qty ? `Quantity interested: ${qty}` : null,
      `Source: ${source === "bottle" ? "The Bottle section" : "Newsletter band"}`,
      `Product: ${PRODUCT.name} · ${PRODUCT.batch}`,
      `When: ${new Date().toISOString()}`,
    ]
      .filter(Boolean)
      .join("\n"),
  });

  if (error) {
    console.error("[api/interest] Resend error:", error);
    return NextResponse.json(
      { message: "Couldn't send that just now. Please try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
