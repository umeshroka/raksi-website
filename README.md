# RAKSI — Himalayan Spirit

One-page marketing and single-SKU store for RAKSI, built from
`design_handoff_raksi_website/`.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · CSS Modules with CSS
custom properties · Zustand for the cart · `next/font` · `next/image`.

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run typecheck
```

## How it's put together

```
src/
  app/
    layout.tsx      fonts, metadata, pre-paint theme script
    page.tsx        assembles the sections in order
    globals.css     theme tokens, reset, paper grain, shared type utilities
    icon.svg        favicon
    api/checkout/   checkout seam  (stub — see TODO)
    api/newsletter/ signup seam    (stub — see TODO)
  components/       Nav, AgeGate, CartDrawer, ElevationRail, Button, Photo,
                    Reveal, Topo, Icons  (+ a .module.css beside each)
    sections/       Hero → Statement → FieldNotes → Terraces → Serve →
                    Bottle → Press → Newsletter → Footer
  lib/              product data, photo map, cart store, hooks
```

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
| cart lines | Zustand (`lib/cart.ts`) | `localStorage.rx_cart` |
| cart open | Zustand | none (never restored on load) |

### Accessibility
Focus trap and Esc handling in the age gate (no Esc — it's not dismissible) and
the cart drawer, `aria-label`s on every icon button, a visible focus ring, real
`alt` text on every photo, and `prefers-reduced-motion` honoured by both the CSS
and the `Reveal` observer.

## ⚠️ Before launch

- [ ] **Replace all placeholder photography.** Sources are in `src/lib/photos.ts`;
      required crops are listed in the handoff README. Then delete the
      `caption="placeholder · …"` props (Hero, Terraces, Bottle) and the
      `remotePatterns` entries in `next.config.ts`.
- [ ] **Wire checkout.** `src/app/api/checkout/route.ts` validates the order and
      returns 503. Implement Stripe Checkout or the Shopify Storefront API and
      return `{ url }`. Price must stay server-side (`lib/product.ts`) — the
      route deliberately ignores any price in the request body.
- [ ] **Wire the newsletter.** `src/app/api/newsletter/route.ts` validates the
      address and discards it. Forward to the provider with a server-only key.
- [ ] Age-restricted alcohol shipping rules by region; tax/duty for shipments
      from Kathmandu.
- [ ] Confirm price, volume/ABV and batch number (`src/lib/product.ts`).
- [ ] Confirm the CNN Travel mention wording with legal (`sections/Press.tsx`).
- [ ] Real destinations for the footer's remaining `#` links, and the legal
      pages behind them (age policy, privacy, terms, responsible drinking).
