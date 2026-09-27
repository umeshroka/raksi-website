export type InterestSource = "bottle" | "newsletter";

export type InterestResult = { ok: true } | { ok: false; message: string };

/**
 * Posts to the single interest/newsletter endpoint. Used by both the Bottle
 * section's "I'm interested" form (which passes a quantity) and the
 * newsletter band (which doesn't).
 */
export async function submitInterest(
  email: string,
  source: InterestSource,
  qty?: number,
): Promise<InterestResult> {
  try {
    const res = await fetch("/api/interest", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, qty, source }),
    });
    const data: { message?: string } = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { ok: false, message: data.message ?? "Something went wrong." };
    }
    return { ok: true };
  } catch {
    return { ok: false, message: "Couldn't reach the server. Please try again." };
  }
}
