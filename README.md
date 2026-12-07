# Bundle Builder

A React prototype of a multi-step security-system bundle builder with a live review panel.

## Run it

Requires Node 18+.

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm test           # unit tests (Vitest): reducer, pricing, persistence
npm run build      # production build to dist/
npm run preview    # serve the production build
npm run images     # regenerate the placeholder product images
```

## What's where

```
src/
  data/catalog.json        the single JSON source: steps, products, variants, prices, seed selection
  lib/catalog.js           indexes the JSON (productsById, stepsById) + small helpers
  lib/money.js             integer-cent arithmetic and formatting
  state/bundleReducer.js   all state changes (pure, tested)
  state/selectors.js       derived data: quantities, "N selected", review lines, totals
  state/storage.js         "Save my system for later" (localStorage)
  state/BundleContext.jsx  wires reducer + selectors + storage into React
  components/              Builder, BuilderStep, ProductCard, PlanCard, VariantSelector,
                           QuantityStepper, Price, ReviewPanel, ReviewLine, CheckoutDialog…
```

## How it works

**Data-driven.** Everything is rendered from `catalog.json`. Adding a product, variant or step means editing JSON, not markup. The design's initial state (2 cameras, motion sensors, MicroSD cards, Cam Unlimited) is the `initialSelection` block.

**One source of truth.** State is `{ openStepId, quantities, activeVariants }`. `quantities` is keyed by product, then variant (`{ "cam-v4": { "white": 1 } }`). Card steppers and review-panel steppers dispatch the same `setQuantity` action, so they stay in sync. Everything else (counts, line items, totals) is derived by selectors, never stored.

**Variants.** Each variant has its own quantity. The card's stepper is bound to the *active* variant, so switching color shows that color's count. Every variant with a count above zero gets its own line in the review panel, labeled with its color.

**"N selected"** counts distinct products with any quantity in that step. Two colors of one camera count once.

**Sense Hub.** Its quantity is derived, not stored: it is 1 whenever any sensor is chosen, and its steppers are disabled. This matches the "Required" / FREE line and the disabled stepper in the design.

**Plan step.** A single-select step. Choosing a plan replaces the current one, and clicking the chosen plan again removes it.

**Persistence.** "Save my system for later" writes only the shopper's choices (quantities, active colors, open step) to `localStorage`, in a versioned payload. Prices are never saved, so a restored system always re-prices against the current catalog. On load, a saved system replaces the seeded design state. It is sanitized against the catalog first, so a stale or corrupt save can't break the page.

**Responsive.** The layout uses container queries, so components respond to the space they actually have:

| Viewport | Layout |
| --- | --- |
| ≥ 1200px | Builder plus a 400px review sidebar (the desktop design). |
| 641–1199px | Builder full width (2-up cards, or 5-up vertical cards when wide enough), review panel below it split into line items and checkout (the second, full-width design). |
| ≤ 640px | Phone layout: page title, full-bleed steps and panel, single-column cards. |

**Accessibility.** Step headers are buttons with `aria-expanded` and `aria-controls`. Color chips form a `radiogroup`. Steppers have labels naming the product and color. Strike-through prices have "Was / Now" text for screen readers. Save feedback uses `role="status"`. "Next" moves focus to the next step. Reduced-motion preferences are respected.

## Decisions & tradeoffs

- **Pricing inconsistency in the design.** The Cam Pan v3 card shows $34.98 each (compare $39.98), but its review line for ×2 shows $47.98 (compare $57.98), which isn't 2 × either price. I treated the **card prices as the source of truth** and made review lines `unit price × quantity`. As a result the seeded total is **$209.87 (was $260.79)**, not the design's $187.89. The savings figure still comes out to the design's **$50.92**. Every other line matches the design.
- **Total = hardware + the plan's first month.** This is the only reading under which the design's own numbers add up ($187.89 = items + $9.99). Shipping is free, and its compare-at price is shown on its own row rather than added to the bundle savings (the design's $238.81 also excludes it).
- **"As low as $X/mo"** is `total / financing.months` (12, set in the JSON). The design's $19.19 doesn't match any formula I could find, so it is a configurable placeholder.
- **Variant name on review lines.** The design shows only the product name. I added a small color label underneath, because otherwise "White ×2" and "Black ×1" would be two identical-looking lines.
- **"N selected" only on the open step.** This follows the written spec. The mobile mock also shows counts on some collapsed steps, which I read as a mock inconsistency.
- **Steps 2–4 content** isn't shown open in the design. The plan cards, sensor cards (motion, entry, hub) and the extra-protection cards (MicroSD, solar panel) are my best guess in the same visual language. The entry sensor, solar panel and Cam Plus plan are invented placeholders.
- **Images are generated SVG placeholders** (`scripts/generate-images.mjs`). The real photography is in Figma. Export it with the same file names into `public/images/` and update the extensions in `catalog.json`.
- **Font:** Outfit (self-hosted via `@fontsource`) stands in for the design's geometric sans.
- **No backend.** The catalog is a local JSON import. All catalog access goes through `lib/catalog.js`, so switching to `fetch('/api/catalog')` would only touch that file and the provider.
- **Checkout** opens a confirmation dialog with the item count and total.
- **"Learn More"** links point to in-page placeholders (`#cam-v4`, …) because there are no product pages.


