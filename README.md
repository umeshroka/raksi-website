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
    layout.tsx      fonts, metadata, pre-paint theme script
    page.tsx        assembles the sections in order
    globals.css     theme tokens, reset, paper grain, shared type utilities
    icon.svg        favicon
    api/interest/   the one signup endpoint — see below
  components/       Nav, AgeGate, ElevationRail, Button, Photo, Reveal, Topo,
                    Icons  (+ a .module.css beside each)
    sections/       Hero → Statement → FieldNotes → Terraces → Serve →
                    Bottle → Press → Newsletter → Footer
  lib/              product data, photo map, interest-submission helper, hooks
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
Four of the placeholder photos (Myagdi terraces, a millet field, a
fermentation starter cake, a village still) are real, openly-licensed
photography of the right subject — not RAKSI's own, but not generic stock
either. Sources and licenses are in `CREDITS.md`. Hero, bottle, and product
are still unrelated Unsplash stock.

## ⚠️ Before launch

- [ ] **Replace all placeholder photography with RAKSI's own.** Sources are in
      `src/lib/photos.ts` (see `CREDITS.md` for what's there now); required
      crops are listed in the handoff README. Then delete the
      `caption="placeholder · …"` props (Hero, Terraces, Bottle) and the
      `remotePatterns` entries in `next.config.ts`.
- [ ] **Build a real checkout** once there's an actual batch to sell —
      Stripe Checkout or the Shopify Storefront API, both suggested in the
      original handoff. Price should stay server-side (`lib/product.ts`),
      the way `/api/interest` already treats quantity as untrusted input.
- [ ] **Wire the interest list** — see above; needs a Resend account and a
      verified sending domain to accept signups from anyone but you.
- [ ] Age-restricted alcohol shipping rules by region; tax/duty for shipments
      from Kathmandu.
- [ ] Confirm price and volume/ABV (`src/lib/product.ts`).
- [ ] Confirm the CNN Travel mention wording with legal (`sections/Press.tsx`).
- [ ] Real destinations for the footer's remaining `#` links, and the legal
      pages behind them (age policy, privacy, terms, responsible drinking).
