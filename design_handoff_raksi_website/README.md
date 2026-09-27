# Handoff: RAKSI Himalayan Spirit, Marketing + Single-Product Store

## Overview
A one-page marketing and e-commerce site for **RAKSI**, a traditional Nepali spirit from Myagdi District, Nepal. It is made from kodo millet, wild-fermented with a *marcha* starter culture, and distilled in copper over an open wood fire. The site tells that story in a restrained, believable way ("field journal" tone, no hype) and sells **one product** (one bottle, one price).

The site has **two themes (Night / Day)**. The content is identical in both; only the palette changes. Users switch with a toggle in the nav.

## About the Design Files
`raksi-prototype.html` is a **design reference built in HTML/React (in-browser Babel)**. It shows the intended look, copy, and behavior. It is **not production code to ship**. Rebuild it in a real stack. If no codebase exists, the recommended setup is:
- **Next.js (App Router) + TypeScript**
- **Tailwind CSS**, or CSS Modules with CSS custom properties. The theme system relies on CSS variables, so keep them.
- `next/font` for Google Fonts, `next/image` for photos
- Cart: client state (Zustand or React context). Checkout: **Shopify Storefront API** or **Stripe Checkout** (only one SKU).

Open the prototype in a browser to see every interaction. Everything is inline-styled, so the CSS values in this README are the source of truth.

## Fidelity
**High-fidelity.** Colors, type, spacing, copy, and interactions are final. Recreate them pixel-accurately. **Photos are placeholders** (see TODO).

---

## ⚠️ TODO before launch
- [ ] **Replace all placeholder photos with real photography** (currently Unsplash stock plus a picsum fallback). Required shots:
  1. **Hero**: Myagdi landscape or terraces, portrait crop (~4:5), approx. 1400×1750
  2. **Product bottle**: the actual RAKSI bottle, clear spirit, clean background, portrait (~4:5). Also used as the cart thumbnail.
  3. **Kodo millet**: grain or ears on the terraces, landscape (~16:10)
  4. **Marcha**: starter cakes, close-up, landscape (~16:10)
  5. **Copper pot over wood fire**: the actual distillation setup, landscape (~16:10)
  6. **Myagdi terraces panorama**: wide (~21:9), approx. 2400×1000
- [ ] Remove the "placeholder · …" caption chips from photos once real images are in
- [ ] Confirm the final price, volume/ABV, and batch number (currently $64, 750ml, 42% ABV, Batch Nº 48)
- [ ] Confirm the CNN Travel mention wording/legal
- [ ] Wire up real checkout, shipping rules (age-restricted alcohol shipping by region), and newsletter provider
- [ ] Legal copy: age policy, privacy, terms, responsible-drinking line per market
- [ ] Footer links are placeholders (`#`)

---

## Design Tokens

### Color: theme variables
Set on `<html data-theme="dark|light">`.

| Token | Night (dark) | Day (light) | Use |
|---|---|---|---|
| `--bg` | `#100e0b` | `#f6f2e9` | Page background |
| `--bg2` | `#161310` | `#efe9dc` | Product section bg, photo bg |
| `--card` | `#1a1713` | `#fbf8f1` | Cards, modals, cart |
| `--fg` | `#ece4d4` | `#1b1812` | Primary text |
| `--fg-dim` | `#b5ab96` | `#5c564a` | Body text |
| `--fg-mute` | `#6f675a` | `#9a917f` | Meta / labels |
| `--line` | `rgba(236,228,212,.10)` | `rgba(27,24,18,.14)` | All 1px borders/dividers |
| `--crimson` | `#c8372d` | `#c8372d` | Accent (rhododendron red) |
| `--crimson-hot` | `#e54639` | `#a82920` | Accent hover |
| `--inv-bg` / `--inv-fg` | `#ece4d4` / `#100e0b` | `#1b1812` / `#f6f2e9` | Inverted "What it is" band |
| `--on-crimson` | `#ece4d4` | `#f6f2e9` | Text on crimson |
| `--shadow` | `0 28px 60px rgba(0,0,0,.6)` | `0 28px 60px rgba(27,24,18,.16)` | Elevated frames |
| `--img-filter` | `saturate(.85) contrast(1.05) brightness(.85)` | `saturate(.9) contrast(1.02)` | Applied to all photos |

Theme switch: `background` and `color` transition over `.4s`.

**Paper grain overlay**: a fixed full-screen `body::after` layer using SVG `feTurbulence` noise (baseFrequency .8, 4 octaves), `background-size:128px`, `opacity:.045`, `pointer-events:none`.

### Typography
Google Fonts:
- **Archivo** 400/500/600/700: body, buttons, the giant "RAKSI" wordmark
- **Instrument Serif** regular + italic: headlines (almost always *italic*), logo
- **Space Mono** 400/700: all labels, data, nav, prices, meta

| Role | Font | Size | Weight | Other |
|---|---|---|---|---|
| Hero wordmark "RAKSI" | Archivo | `clamp(80px,11vw,180px)` | 700 | uppercase, line-height .82, letter-spacing -0.03em |
| Hero subline | Instrument Serif italic | `clamp(26px,3vw,46px)` | 400 | crimson, lh 1.1 |
| Section H2 | Instrument Serif italic | `clamp(36px,4.5vw,64px)` | 400 | lh 1.05 |
| Statement H2 | Instrument Serif | `clamp(36px,5vw,68px)` | 400 | lh 1.1, last line italic crimson |
| Product name | Instrument Serif italic | `clamp(44px,5vw,72px)` | 400 | lh 1 |
| Card title | Instrument Serif italic | 26–27px | 400 | lh 1.1–1.15 |
| Body | Archivo | 13–15px | 400 | lh 1.8–1.9, color `--fg-dim` |
| Label / eyebrow (`.label`) | Space Mono | 10px | 400 | uppercase, letter-spacing .22em, crimson |
| Meta mono | Space Mono | 8–10px | 400 | uppercase, ls .12–.2em, `--fg-mute` |
| Price | Space Mono | 34px (product), 13px (cart) | 700 | crimson |
| Button (primary) | Archivo | 12px | 700 | uppercase, ls .16em |
| Button (ghost) | Space Mono | 11px | 400 | uppercase, ls .16em |
| Nav links | Space Mono | 10px | 400 | uppercase, ls .18em |

### Spacing / layout
- Section horizontal padding: `8vw`. Vertical: `110px` (standard), `120px` (statement), `96px` (newsletter)
- Content max-widths: 1280px (sections), 1360px (hero), 1200px (product), 1440px (nav)
- Grid gaps: 22px (field notes), 56px (hero/product columns)
- **Radius: 0 everywhere** (square corners are part of the look). Only exceptions: the cart badge and toggle pill.
- Borders: always `1px solid var(--line)`. Accent top border on modals: `3px solid var(--crimson)`.

### Decorative: topographic contours
An absolutely positioned SVG (`viewBox 0 0 1200 800`, `preserveAspectRatio="xMidYMid slice"`). It draws 8 quadratic/smooth-curve paths stroked `--fg` at 0.7px, plus 5 paths stroked `--crimson` at 0.5px (60% opacity). Overall opacity is .06–.08. Used behind the hero and the age gate. See the `Topo` component in the prototype for the exact path formula.

---

## Global Components

### 1. Age gate (blocking modal on first visit)
- Full-screen, `--bg` background with Topo overlay. Centered card: max-width 480px, padding 64px 48px, `--card` bg, 1px `--line` border, 3px crimson top border, `--shadow`.
- Copy: label "RAKSI · Himalayan Spirit" / H2 italic 44px "Made at 2,600m.<br>Not for minors." / "Confirm you're of legal drinking age where you live." / checkbox "I am of legal drinking age" / primary button "Enter" (full width).
- If Enter is pressed unchecked, show the mono crimson error "— confirm your age to enter —".
- Once passed, persist in `sessionStorage` (`rx_age=1`).

### 2. Nav (fixed, 64px)
- Transparent at top. After `scrollY > 60` it gets `--bg` background and a bottom `--line` border (transition .4s).
- Left: logo "RAKSI" (Instrument Serif 24px) plus mono 8px crimson "MYAGDI · NEPAL".
- Center links (mono): Origin → `#origin`, Field Notes → `#notes`, Serve → `#serve`, The Bottle → `#bottle`. Hover color is crimson.
- Right:
  - **Theme toggle**: bordered button with a sun or moon icon (16px) plus mono 9px label. It shows "DAY" in dark mode and "NIGHT" in light mode. Hover turns the border and text crimson.
  - **Cart icon** (18px bag) with a crimson count badge (15px circle) when there are items.
  - Mobile (≤980px): links hidden, hamburger shown. Opens a full-screen `--bg` overlay that slides in from the right (.4s cubic-bezier(.4,0,.2,1)) with 44px italic serif links.
- Smooth scroll for anchor links.

### 3. Altitude rail (fixed, left, desktop only)
- Fixed at `left:28px`, vertically centered, `pointer-events:none`. Hidden ≤980px.
- Stack: vertical mono label "ALTITUDE" → 120px 1px line (gradient crimson→`--line`, with 5 tick marks) with a crimson 9×2px marker → mono 13px bold crimson readout, e.g. "2,600m" → vertical mono 8px zone label.
- **It is a descent.** Elevation = `round(2600 × (1 − scrollProgress))`.
- Zones: >2200 "THE RIDGE", >1500 "THE TERRACES", >800 "THE VILLAGE", >300 "THE VALLEY FLOOR", else "THE GLASS".
- Recalculate on scroll and resize. Guard against divide-by-zero when the page is shorter than the viewport.

### 4. Cart drawer
- Right slide-in, 400px (max 95vw), `--card`, left `--line` border, `--shadow`. Transform `.45s cubic-bezier(.4,0,.2,1)`. Backdrop `rgba(0,0,0,.5)`; clicking it closes the drawer.
- Header: italic "Your order" plus mono count "N bottle(s)", with a close X.
- Empty state: italic "Nothing here yet" / mono "SMALL BATCH · SHIPS FROM KATHMANDU".
- Line item: 60×76 bottle photo, "Raksi · Batch Nº 48", vol/ABV meta, −/qty/+ (22px square bordered buttons), line total in crimson mono, remove X. Qty 0 removes the item.
- Footer: "SUBTOTAL" plus serif 28px total, primary "Checkout" (full width), ghost "Keep browsing".
- Adding to cart opens the drawer automatically.

### 5. Buttons
- **Primary**: crimson bg, `--on-crimson` text, padding 17px 40px, no border, hover `--crimson-hot`, transition .25s.
- **Ghost**: transparent, 1px `--line` border, `--fg-dim` text (mono). Hover turns the border and text crimson.

### 6. Photo component
- `object-fit:cover`, `filter: var(--img-filter)`, bg `--bg2` while loading. Falls back to `picsum.photos/seed/raksi-<id>/1400/1000` on error.
- Optional caption chip at bottom-left: mono 9px uppercase, white on `rgba(0,0,0,.45)`. **Used only to label placeholders; remove when real photos land.**

### 7. Scroll reveal
Elements fade in with a 30px upward translate: `opacity/transform .9s ease`. Triggered once via IntersectionObserver (threshold .1), with staggered delays of 80–120ms within grids. Respect `prefers-reduced-motion` in production.

---

## Page Sections (in order)

### A. Hero (`#top`), min-height 100vh
- Topo overlay. Two-column grid `1.1fr 0.9fr`, gap 56px, vertically centered. Stacks on mobile.
- **Left**:
  - Mono crimson label: "28.36° N — 83.57° E · MYAGDI DISTRICT, NEPAL"
  - Wordmark "RAKSI"
  - Italic crimson subline: "a spirit from the Himalayan valleys"
  - Body (max 460px): "Raksi has been made in the hills of Nepal for generations — wild-fermented from kodo millet and distilled in copper over a wood fire. This is that spirit, made the same way, in Myagdi, at 2,600 metres."
  - Buttons: primary "The bottle" → `#bottle`; ghost "How it's made ↓" → `#origin`
- **Right**: hero photo, 560px tall, 1px border and `--shadow`.
- **Bottom strip** (absolute, top border): mono 9px `--fg-mute`, space-between: "KODO MILLET · WILD FERMENTED · COPPER POT · WOOD FIRE · NOTHING ADDED"
- Load animation: label fades in at .2s, wordmark fades up at .4s, subline .6s, body .8s, buttons 1s, photo fades in at .6s (1.4s duration).

### B. What it is (`#origin`), inverted band
- Bg `--inv-bg`, text `--inv-fg`, centered, padding 120px 8vw, max 860px.
- Label "What it is"
- H2: "You've drunk Japan's whisky.<br>Mexico's mezcal.<br>*You've never drunk the Himalaya.*" (last line italic crimson)
- Body at 75% opacity: "Raksi is Nepal's home spirit — poured at festivals, offered to guests, shared after work. Ours is made in Myagdi, the traditional way. We bottle it in small batches and send it further than it usually goes."

### C. Field Notes (`#notes`)
- Header row (space-between, wraps): label "Field Notes · From the Valley"; H2 "Three things that<br>make it what it is."; right side body (max 340px): "The grain, the starter, and the still. None of it is complicated. All of it is local."
- A 3-column grid of **specimen cards** (1 column on mobile). Each card has `--card` bg, 1px border, full height:
  1. Header bar (border-bottom): mono bold crimson "SPECIMEN Nº 0X" on the left; mono italic `--fg-mute` Latin/technical name on the right
  2. Photo, 220px tall
  3. Body: italic serif title 27px, mono meta, paragraph, then a border-top data row of two stats (mono 15px bold crimson value plus 7.5px label)

| # | Right tag | Title | Meta | Body | Stats |
|---|---|---|---|---|---|
| 01 | *Paspalum scrobiculatum* | An ancient hill grain | KODO MILLET · THE GRAIN | Kodo millet has been grown on these terraced Himalayan slopes for thousands of years. It's hardy, small, and well suited to altitude — and it's the only grain in the bottle. | 100% / kodo millet · Local / terraces, Myagdi |
| 02 | *Marcha* | A living starter culture | THE STARTER · WILD FERMENTATION | Fermentation begins with marcha — a traditional starter cake made from wild yeasts and local plants, passed down from generation to generation. It's the same idea behind natural wine and village mezcal: let the place do the work. | Wild / yeasts, nothing added · Generations / passed down |
| 03 | *Copper pot · wood fire* | Copper over open fire | DISTILLATION | The fermented mash is distilled in a copper pot heated over a wood fire, the way it's done in the village. It's slow work and the batches are small, which is how the spirit stays clean and bright. | Copper / pot still · Wood / open fire |

### D. Terraces panorama
- Full-width photo, 460px tall, top and bottom borders.
- A centered overlay card (`--card`, 1px border, shadow, padding 28px 44px): mono crimson "MYAGDI DISTRICT, NEPAL" / italic serif `clamp(24px,3.2vw,40px)` "The terraces of Myagdi".

### E. How it's drunk (`#serve`)
Educational section: traditional serves only. **No cocktails.**
- Header: label "How it's drunk"; H2 "Neat, *the traditional way.*" (second part crimson); right body: "Raksi has always been a sipping spirit. Nothing is added to it — only the temperature changes."
- 4-column grid (2 columns on mobile), 1px gap on a `--line` background (hairline dividers), each cell `--card` with padding 44px 36px:

| Label (mono crimson bold) | Title (italic serif 26px) | Body |
|---|---|---|
| ROOM TEMPERATURE | As poured | The default. Grain and a little smoke up front, dry finish. How it's served in the village. |
| WARM | Gently heated | Traditional in the cold months. Heat brings the aromatics forward. Serve in a small cup. |
| CHILLED | From the fridge | Softer and quieter. The edges round off and it drinks lighter. |
| ON ICE | A single cube | Slowly opens up as the ice melts. A little softer with each sip. |

### F. The Bottle (`#bottle`): single product
- Bg `--bg2`, top border. Two columns `1fr 1fr`, gap 56px (stacks on mobile).
- **Left**: product photo, 620px tall, border and shadow. Top-left chip: mono crimson "BATCH Nº 48" with a crimson border on `--card`.
- **Right**:
  - Label "The bottle · one expression"
  - Name "Raksi"
  - Mono meta "KODO MILLET · WILD FERMENTED · COPPER POT"
  - Body: "Clear and bright. Warm grain and a light smokiness up front, then a clean, dry finish. Distilled once in copper over wood fire from wild-fermented kodo millet."
  - Mono meta "750ML · 42% ABV · BATCH Nº 48 · MYAGDI, NEPAL"
  - Price "$64" plus mono "PER BOTTLE · SHIPS FROM KATHMANDU"
  - Qty stepper (44×52 buttons, `--card` bg) plus primary "Add to order" (flex-grow)
  - 3-cell spec table (hairline grid, max 460px): GRAIN / Kodo millet · FERMENT / Wild, marcha · STILL / Copper, wood fire

### G. Press line
Centered, top border, padding 40px. Mono 10px `--fg-mute`: "RAKSI WAS NAMED ONE OF CNN TRAVEL'S 50 MOST DELICIOUS DRINKS IN THE WORLD"

### H. Newsletter
- Crimson bg, `--on-crimson` text, centered (max 640px), padding 96px.
- Mono "Next batch" / italic H2 "We bottle a few times a year.<br>We'll let you know when." / "A short note when a new batch is ready, and the occasional story from the valley. Nothing else."
- Form: 2px border in `--on-crimson`. The input has bg `#fbf8f1` and text `#1b1812` in both themes, with mono placeholder "your@email.com". The button has `--on-crimson` bg and crimson text: "Notify me".
- On submit, replace the form with the italic text "Thanks — we'll be in touch."

### I. Footer
- Grid `2fr 1fr 1fr 1fr` (1 column on mobile).
- Brand block: "RAKSI" (serif 30px) / mono crimson "HIMALAYAN SPIRIT · MYAGDI, NEPAL" / "Wild-fermented kodo millet spirit, distilled in copper over wood fire. Small batches from Myagdi."
- Columns (mono crimson headers, 12.5px `--fg-mute` links with `--fg` on hover):
  - Drink: The Bottle, How to Serve, Gift a Bottle
  - Valley: Origin, Field Notes, Visit Myagdi
  - Info: Shipping, Returns, Age Policy, Privacy
- Bottom bar: "© 2026 RAKSI. PLEASE DRINK RESPONSIBLY. 21+" and "28.36°N 83.57°E — MYAGDI, NEPAL"

---

## State
| State | Type | Persistence |
|---|---|---|
| `theme` | `'dark' \| 'light'` (default dark) | `localStorage.rx_theme`. Also consider `prefers-color-scheme` on first visit. |
| `ageVerified` | boolean | `sessionStorage.rx_age` |
| `cart` | `{id, name, batch, vol, price, qty}[]` | client store (persist if desired) |
| `cartOpen` | boolean | none |
| `productQty` | number ≥1 | local |
| `newsletter` | email + submitted flag | POST to provider |
| `elevation`, `zone` | derived from scroll | none |

Apply the theme before first paint (an inline script in `<head>` that sets `data-theme`) to avoid a flash.

## Responsive (breakpoint 980px)
Altitude rail hidden · nav links swapped for hamburger · hero, product, field notes, and footer go to 1 column · serve grid goes to 2 columns.

## Accessibility notes
- Check contrast of `--fg-mute` on `--bg` for small mono text. It is used only for meta, but bump it if audits flag it.
- Give the theme toggle and hamburger `aria-label`s. Trap focus in the age gate and cart drawer.
- Give every photo meaningful alt text (see the `alt` props in the prototype).

## Assets
- **Fonts:** Google Fonts (Archivo, Instrument Serif, Space Mono)
- **Icons:** inline SVG line icons, 1.4–1.5 stroke (cart bag, close, menu, sun, moon). Swap for Lucide if preferred: `ShoppingBag`, `X`, `Menu`, `Sun`, `Moon`.
- **Photos (placeholders, all to be replaced):**
  - hero: `images.unsplash.com/photo-1544735716-392fe2489ffa`
  - product and cart thumbnail: `images.unsplash.com/photo-1608885898957-a559228e8749`
  - millet: `images.unsplash.com/photo-1574323347407-f5e1ad6d020b`
  - marcha: `images.unsplash.com/photo-1509440159596-0249088772ff`
  - still: `images.unsplash.com/photo-1569529465841-dfecdab7503b`
  - terraces: `images.unsplash.com/photo-1605640840605-14ac1855827b`

## Files
- `raksi-prototype.html`: the complete interactive design reference. Open it in a browser. The in-prototype "Tweaks" panel is a design tool only; don't build it.
