import { NextResponse } from "next/server";

type Body = { email?: unknown };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Newsletter signup seam.
 *
 * TODO(launch): forward the address to the real provider (Klaviyo / Mailchimp /
 * Resend audience) using a server-only API key from the environment. Right now
 * the address is validated and accepted but not stored anywhere.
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
      { message: "That doesn’t look like an email address." },
      { status: 400 },
    );
  }

  return NextResponse.json({ ok: true });
}
