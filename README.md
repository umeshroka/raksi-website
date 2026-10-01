# RAKSI — Himalayan Spirit

One-page marketing site for RAKSI, built from `design_handoff_raksi_website/`.
Pre-launch: there's no checkout, just a single "I'm interested" / newsletter
signup that emails the team.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · CSS Modules with CSS
custom properties · Resend (interest/newsletter email) · `next/font` · `next/image`.

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run typecheck
```

To actually receive signups, copy `.env.example` to `.env.local` and fill in
your own Resend values — see "Wire the interest list" below. Without it,
`/api/interest` still validates submissions but returns a clear 503 instead
of silently dropping them.

## How it's put together

```
src/
  app/
    layout.tsx           fonts, metadata, pre-paint theme script, Organization JSON-LD
    page.tsx             assembles the sections in order, Product JSON-LD
    globals.css          theme tokens, reset, paper grain, shared type utilities
    icon.svg             favicon
    opengraph-image.tsx  social share image (OG)
    twitter-image.tsx    social share image (Twitter Card)
    sitemap.ts           sitemap.xml
    robots.ts            robots.txt
    api/interest/        the one signup endpoint — see below
  components/       Nav, AgeGate, ElevationRail, Button, Photo, Reveal, Topo,
                    Icons  (+ a .module.css beside each)
    sections/       Hero → Statement → FieldNotes → Terraces → Serve →
                    Bottle → Press → Newsletter → Footer
  lib/              product data, photo map, interest-submission helper,
                    social-image renderer, site URL constant, hooks
```

### The interest list
There's no checkout — RAKSI has no customers yet, so a real payment
integration would be premature. Instead there's one signup, submitted from two
places:
- **The Bottle section** (`sections/Bottle.tsx`): quantity stepper + email,
  "I'm interested." This is the primary ask — it tells you both that someone
  wants it and how much they'd buy.
- **The newsletter band** (`sections/Newsletter.tsx`): email only, no quantity.

Both call `submitInterest()` (`lib/interest.ts`), which posts to
`src/app/api/interest/route.ts`. That route validates the email, then sends
one email **to you** via Resend — there's no database or stored list yet, just
an inbox notification per submission. If volume ever outgrows an inbox, that
route is the one place to add real persistence (a sheet, Airtable, a DB).

**Wire the interest list:** copy `.env.example` to `.env.local` and set
`RESEND_API_KEY` (from your Resend account), `NOTIFY_EMAIL` (where signups
land), and `RESEND_FROM`. Until you verify your own sending domain in Resend,
`onboarding@resend.dev` can only send *to* the email on your Resend account —
verify a domain to accept signups from the public. Set the real values in
`.env.local` yourself rather than pasting the API key into a prompt — it's
git-ignored and never gets checked in.

Resend's own records nest under whatever domain you register with them (e.g.
`send.raksi.myagdi.io`, `resend._domainkey.raksi.myagdi.io`), so there's no
actual DNS conflict with the site's own `raksi.myagdi.io` CNAME — different
names, same zone. Still, Resend's stated best practice is to verify a
dedicated subdomain (e.g. `mail.raksi.myagdi.io`) rather than a domain already
serving a website, purely to keep sending reputation isolated — nothing to do
with Vercel. `RESEND_FROM` would then be something like
`RAKSI <hello@mail.raksi.myagdi.io>`. `NOTIFY_EMAIL` has no such constraint —
it's just the inbox you already check, on any domain.

### Theming
Every colour is a CSS custom property redefined under `[data-theme="dark|light"]`
in `globals.css`. Nothing hardcodes a colour except the newsletter input, which
sits on crimson in both themes.

The live theme is the `data-theme` attribute on `<html>`, stamped before first
paint by an inline script in `layout.tsx` (stored choice, else
`prefers-color-scheme`) so there is no flash. `useTheme` reads and writes that
attribute directly rather than mirroring it in React state, and the nav toggle
picks its icon in CSS off `[data-theme]` — so the toggle can't render the wrong
state during hydration.

### A note on keyframes
`@keyframes` used by a CSS Module must be **declared in that module**. CSS
Modules scopes `animation-name`, so a module referencing a keyframe defined in
`globals.css` silently animates nothing — which, with `opacity: 0` start states,
means invisible content. The hero's entrance keyframes live in
`Hero.module.css` for this reason.

### State
| State | Where | Persistence |
|---|---|---|
| theme | `<html data-theme>` | `localStorage.rx_theme` |
| age verified | `AgeGate` local | `sessionStorage.rx_age` |
| interest form (email, qty) | component-local | none — submitted, not saved |

### Accessibility
Focus trap and Esc handling in the age gate (no Esc — it's not dismissible),
`aria-label`s on every icon button, a visible focus ring, real `alt` text on
every photo, and `prefers-reduced-motion` honoured by both the CSS and the
`Reveal` observer.

## Photos
`product` is the real RAKSI bottle. Four more (Myagdi terraces, a millet
field, a fermentation starter cake, a village still) are real, openly-licensed
photography of the right subject — not RAKSI's own, but not generic stock
either. Sources and licenses are in `CREDITS.md`. `hero` is still unrelated
Unsplash stock — kept deliberately, since nothing closer turned up that fit
the brand's quiet, unhyped tone (a real Myagdi photo that was tried instead,
Poon Hill at sunrise, was authentic but full of tourists in bright gear).

## SEO
- **Metadata** (`app/layout.tsx`): title template, description, keywords,
  canonical link, Open Graph + Twitter Card tags — all driven by
  `metadataBase`, which comes from `NEXT_PUBLIC_SITE_URL` (see `.env.example`).
  It's not a secret; set it once there's a real domain, in `.env.local` or in
  Vercel's project settings. Unset, everything still works against
  `localhost` so dev and `next build` are never blocked by it.
- **Social image** (`app/opengraph-image.tsx`, `app/twitter-image.tsx`): one
  shared renderer (`lib/social-image.tsx`) generates a 1200×630 PNG with the
  real bottle photo at request time, via `next/og`. Both files exist because
  Next treats Open Graph and Twitter images as separate conventions — a
  renderer behind only one of them leaves the other with no image.
- **Structured data**: an `Organization` JSON-LD block in the layout, a
  `Product` block on the page (`app/page.tsx`) next to the Bottle section it
  describes. The product's `offers.availability` is deliberately
  `PreOrder`, not `InStock` — there's no checkout yet, and `InStock` would
  overstate what the site can actually do.
- **Crawling**: `app/sitemap.ts` and `app/robots.ts` use the Next.js file
  conventions — both resolve against the same `NEXT_PUBLIC_SITE_URL`.

## Deploy

- GitHub: [umeshroka/raksi-website](https://github.com/umeshroka/raksi-website)
  (private). Vercel is connected to it — every push to `main` deploys.
- Vercel project: `umeshrokas-projects/raksi-website`, live at
  https://raksi-website.vercel.app. `NEXT_PUBLIC_SITE_URL` is already set
  there to `https://raksi.myagdi.io` for Production.
- Custom domain `raksi.myagdi.io` is added to the Vercel project and waiting
  on the Cloudflare DNS record below.

## ⚠️ Before launch

### Deploy & domain
- [ ] **Add the DNS record in Cloudflare** for the `myagdi.io` zone:

  | Type | Name | Target | Proxy |
  |---|---|---|---|
  | CNAME | `raksi` | `b065a06b7bb9c001.vercel-dns-017.com` | **DNS only** (grey cloud) |

  Easiest path: Vercel supports one-click setup via Cloudflare's Domain
  Connect — open
  https://vercel.com/api/v9/projects/prj_IMMcTziUVpoBxKXTjBRc5lLeTunm/domains/raksi.myagdi.io/domain-connect/apply?teamId=team_sMFXTvS4u1nZha11JKpcCMa3
  while logged into Cloudflare and approve it; that adds the exact record
  above for you. Proxy must be off ("DNS only") so Vercel can issue its own
  TLS certificate — Domain Connect sets this correctly on its own.
  Afterward, `vercel domains verify raksi.myagdi.io` confirms it (or just
  wait — Vercel emails you once it's live, usually within minutes).
- [ ] **Set the Resend env vars in Vercel** (`RESEND_API_KEY`, `NOTIFY_EMAIL`,
      `RESEND_FROM`) — see "Wire the interest list" above. Nothing in
      `.env.local` reaches Vercel automatically; it's a separate, git-ignored
      file by design. Add them at
      https://vercel.com/umeshrokas-projects/raksi-website/settings/environment-variables,
      or run `vercel env add <NAME> production` locally (prompts for the
      value, never prints it to the terminal history).

### Commerce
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

### Content & legal
- [ ] Legal copy: age policy, privacy, terms, a responsible-drinking line per
      market. The footer intentionally has nowhere for these to link yet
      (see `sections/Footer.tsx`) — add the column back once the pages exist.
- [ ] Confirm the CNN Travel mention wording with legal (`sections/Press.tsx`).
- [ ] Real marcha starter-cake photo, if one turns up — the current one is a
      Korean nuruk cake, the closest real match found but not the real thing
      (see `CREDITS.md`).

### Photography
- [ ] **Replace the hero photo with RAKSI's own.** Everything else in
      `src/lib/photos.ts` is either the real bottle or a real (if borrowed)
      photo of the right subject — see `CREDITS.md`. Once real photography
      exists, also drop the `remotePatterns` entry for `images.unsplash.com`
      in `next.config.ts`.
