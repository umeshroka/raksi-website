# Before launch

## Analytics
- [ ] **Enable Vercel Web Analytics** — the tracking script is already
      deployed (`@vercel/analytics` in `app/layout.tsx`), but Vercel requires
      interactive confirmation to turn data collection on (it's free, but
      can't be agreed to non-interactively). Run `vercel project
      web-analytics enable raksi-website`, or enable it in the dashboard:
      Project → Analytics tab.

## Commerce
- [ ] **Build a real checkout** once there's an actual batch to sell —
      Stripe Checkout or the Shopify Storefront API, both suggested in the
      original handoff. Price should stay server-side (`lib/product.ts`),
      the way `/api/interest` already treats quantity as untrusted input.
      Update the Product JSON-LD's `offers.availability` to `InStock` once
      that's live.
- [ ] Confirm the $64 price (`src/lib/product.ts`) — never explicitly
      confirmed, just carried over from the design handoff.
- [ ] Age-restricted alcohol shipping rules by region; tax/duty for shipments
      from Kathmandu.

## Content & legal
- [ ] Legal copy: age policy, privacy, terms, a responsible-drinking line per
      market. The footer intentionally has nowhere for these to link yet
      (see `sections/Footer.tsx`) — add the column back once the pages exist.
- [ ] Confirm the CNN Travel mention wording with legal (`sections/Press.tsx`).
- [ ] Real marcha starter-cake photo, if one turns up — the current one is a
      Korean nuruk cake, the closest real match found but not the real thing
      (see `CREDITS.md`).

## Photography
- [ ] **Replace the hero photo with RAKSI's own.** Everything else in
      `src/lib/photos.ts` is either the real bottle or a real (if borrowed)
      photo of the right subject — see `CREDITS.md`. Once real photography
      exists, also drop the `remotePatterns` entry for `images.unsplash.com`
      in `next.config.ts`.
