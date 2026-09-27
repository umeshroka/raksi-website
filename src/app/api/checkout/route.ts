import { NextResponse } from "next/server";
import { PRODUCT } from "@/lib/product";

type Body = { lines?: { id?: string; qty?: number }[] };

/**
 * Checkout seam. The cart POSTs its lines here and follows a returned `url`.
 *
 * TODO(launch): implement against one provider — Stripe Checkout
 * (`stripe.checkout.sessions.create`) or the Shopify Storefront API — and
 * return `{ url }` pointing at the hosted session. Price must come from the
 * server (PRODUCT.price below), never from the request body.
 *
 * Also still required before launch: age-restricted alcohol shipping rules by
 * region, and the tax/duty treatment for shipments from Kathmandu.
 */
export async function POST(request: Request) {
  let body: Body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Malformed request." }, { status: 400 });
  }

  const qty = body.lines
    ?.filter((l) => l.id === PRODUCT.id)
    .reduce((n, l) => n + Math.max(0, Math.floor(Number(l.qty) || 0)), 0);

  if (!qty) {
    return NextResponse.json({ message: "Your order is empty." }, { status: 400 });
  }

  // Server-side price, for when this is wired to a real provider.
  const amount = qty * PRODUCT.price;

  return NextResponse.json(
    {
      message: "Checkout isn’t connected yet — write to us and we’ll sort it out.",
      // Echoed so the integration has a verified line to hand the provider.
      order: { sku: PRODUCT.id, qty, amount, currency: "usd" },
    },
    { status: 503 },
  );
}
