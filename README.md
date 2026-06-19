# Custom Product Card — Shopify Dawn Theme

A bespoke product card component built on top of the [Dawn](https://github.com/Shopify/dawn) starter theme.  
Features variant colour swatches, hover image swap, sale badge, and reactive pricing — all in vanilla JS with TailwindCSS utility classes.

---

## Project structure

```
.
├── assets/
│   ├── custom-product-card.css   # Tailwind output (committed, do not edit by hand)
│   └── custom-product-card.js    # Vanilla JS — swatch interactivity
├── sections/
│   └── custom-collection.liquid  # Section wrapper that renders the card grid
├── snippets/
│   └── custom-product-card.liquid # The card component itself
├── src/
│   └── custom-product-card.css   # Tailwind entry-point  (@tailwind directives)
├── templates/
│   └── page.product-card-demo.json # Page template for /pages/product-card-demo
├── tailwind.config.js
└── package.json
```

> Dawn's existing `snippets/card-product.liquid` is **not modified**.

---

## Prerequisites

| Tool | Minimum version |
|------|----------------|
| Node.js | 18+ |
| npm | 9+ |
| Shopify CLI | 3+ |

---

## Install

```bash
git clone <your-repo-url>
cd my-assessment
npm install
```

---

## Tailwind build

### One-time production build
```bash
npm run build:css
```
Outputs a minified `assets/custom-product-card.css`.

### Watch mode (development)
```bash
npm run dev
```
Re-compiles `assets/custom-product-card.css` on every save.

> **Always run a build before pushing to Shopify** so the compiled CSS is up-to-date.

---

## Push to Shopify

### First-time setup
```bash
shopify theme dev --store your-store.myshopify.com
```
This authenticates and starts a local development session that hot-reloads Liquid/JS/CSS.

### Deploy to a live theme
```bash
shopify theme push --store your-store.myshopify.com
```

---

## Creating the demo page in Shopify admin

1. **Online Store → Pages → Add page**
2. Set the title to `Product Card Demo` (the handle will become `product-card-demo`).
3. Under **Theme template**, choose `page.product-card-demo`.
4. Save.
5. Navigate to `https://your-store.myshopify.com/pages/product-card-demo`.

---

## Setting up Metafields in Shopify admin

Both metafields live on the **Variant** resource.

### 1. `custom.swatch_hex` — hex colour for the swatch

| Field | Value |
|-------|-------|
| Namespace | `custom` |
| Key | `swatch_hex` |
| Type | Single line text |
| Description | Hex colour code for the variant swatch (e.g. `#4A90D9`) |

**Setup path:**  
Settings → Custom data → Products → Variants → Add definition → fill in the table above.

For each variant:  
Product → Variants → [variant] → Metafields → `custom.swatch_hex` = `#4A90D9`

---

### 2. `custom.secondary_image` — hover image

| Field | Value |
|-------|-------|
| Namespace | `custom` |
| Key | `secondary_image` |
| Type | File reference (Image) |
| Description | Alternate product image shown on card hover |

**Setup path:**  
Settings → Custom data → Products → Variants → Add definition → fill in the table above.

For each variant:  
Product → Variants → [variant] → Metafields → `custom.secondary_image` → upload image.

---

## Connecting the section to a collection

1. Open **Online Store → Themes → Customize**.
2. Navigate to your demo page (`/pages/product-card-demo`).
3. Click the **Custom collection** section.
4. Pick a collection from the **Collection** picker.
5. Save.

---

## Features

### Sale badge + markdown pricing
- A red pill badge reading **"On Sale!"** appears in the top-left corner of the image when `variant.compare_at_price > variant.price`.
- The pricing block renders ~~original~~ price (gray, strikethrough) + sale price (red).
- Switches to regular gray price when the variant is not on sale.
- Badge and pricing update reactively on every swatch click.

### Variant swatches
- One circular swatch per variant, coloured from `custom.swatch_hex`.
- Active swatch carries a dark `outline` ring with `outline-offset: 2px`.
- Clicking a swatch updates the primary image, secondary image, badge, and pricing.

### Hover image swap
- Primary image is visible by default.
- On hover the primary fades to `opacity-0` and the secondary fades to `opacity-1` via a 300 ms CSS `transition-opacity`.
- Secondary image src is updated per swatch click so the correct variant image is always shown.

### Product info
- **Brand** — `product.vendor`, 11 px, uppercase, `letter-spacing: 0.12 em`, `gray-400`.
- **Title** — 14 px, `font-weight: 500`, `gray-900`, links to the product page.
- **Pricing** — updates reactively; no page reload.

---

## Design specs

| Token | Value |
|-------|-------|
| Card width | ~320 px (`w-80`) |
| Image ratio | 3 : 4 portrait |
| Badge border/text | `#ef4444` (red-500) |
| Badge padding | 2 px 10 px |
| Badge font-size | 11 px |
| Swatch size | 20 x 20 px |
| Swatch gap | 6 px |
| Active swatch ring | `outline-offset: 2px`, `outline-gray-900` |
| Brand font | 11 px, uppercase, `letter-spacing: 0.12 em`, `gray-400` |
| Title font | 14 px, `font-weight: 500`, `gray-900` |
| Price font | 14 px |
| Hover transition | `opacity`, 300 ms |

---

## JS architecture

`assets/custom-product-card.js` is a self-contained IIFE. On `DOMContentLoaded` it queries every `.custom-product-card` element and attaches swatch `click` listeners.

All variant data is embedded at render time in `data-*` attributes on each swatch `<button>`:

| Attribute | Content |
|-----------|---------|
| `data-primary-img` | URL of the variant's featured image |
| `data-secondary-img` | URL of the variant's secondary (hover) image |
| `data-money-price` | Formatted price string (e.g. `$29.00`) |
| `data-money-compare-price` | Formatted compare-at price string |
| `data-on-sale` | `"true"` / `"false"` |

No additional API calls are made on interaction.

---

## Tech stack

| Layer | Technology |
|-------|-----------|
| Theme base | Shopify Dawn |
| Templating | Liquid |
| Styling | TailwindCSS v3 (CLI build) |
| JavaScript | Vanilla JS (ES5-compatible IIFE) |
| Package manager | npm |
