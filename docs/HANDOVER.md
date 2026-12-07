# Handover

**Last phase done:** Phase 0, Foundation (2026-12-07).
**Gate:** Sifat approves the look on `/styleguide`. Then open a new chat for Phase 1A (homepage).

## Where things are

- `npm run lint` and `npm run build` pass on Windows. Dev server checked in the built-in
  browser at 1280px and 375px: no console errors, no horizontal overflow, all images load
  (including both Unsplash URLs).
- `/` is a temporary "দোকান সাজানো চলছে" page. `/styleguide` is the review page (noindex).

## What was built

| Area | Files |
|---|---|
| Repo hygiene | `CLAUDE.md` (imports `AGENTS.md`), `.gitattributes` (LF, images binary), `.gitignore` now keeps `.env.example` |
| Docs | `docs/HANDOVER.md`, `PHASES.md`, `DECISIONS.md` (D1 to D11), `ASSETS.md`, `CONTENT-NEEDED.md` |
| Assets | `public/images/{products,ads,unconfirmed,brand}/`, old to new map in `docs/ASSETS.md`. `brand/logo-badge.png` is a derived transparent stopgap. Auto-trace SVG moved to `design-src/` (not served). |
| Config | `next.config.mjs`: `images.localPatterns` (`/images/**`, `/uploads/**`), `remotePatterns` for `images.unsplash.com/photo-**`. `.env.example` (`NEXT_PUBLIC_SITE_URL`, future keys commented). `.env` has the same key. |
| Identity | `lib/config/site.js`: name, tagline, phone, WhatsApp, email, address + map link, socials, delivery line, logo. Helpers `whatsappLink(msg)`, `telLink()`. |
| Data contract | `lib/mock/{categories,products}.js` (6 categories, 16 products, unknown fields null). `lib/data/categories.js` (`getCategories`, `getCategoryBySlug`), `lib/data/products.js` (`getProducts({categorySlug, featured, limit})`, `getProductBySlug`). All `"use cache"` + `cacheTag`, `server-only`. Returned shape: Product doc with `category` populated `{ _id, slug, name }`. |
| Helpers | `lib/product.js` (`getDefaultVariant`, `getPrimaryImage`), `lib/format.js` (`formatTaka` Bangla digits, returns null for unknown; `formatNumberBn`; `storageLabel`), `lib/cart/store.js` (`useCartCount`, key `foodopia.cart.v1`, `notifyCartChange`) |
| Design system | `lib/fonts/store.js` (Young Serif, Tiro Bangla, Anek Bangla, Galada). `app/globals.css`: colour + type tokens in `@theme`, fonts in `@theme inline`, `.paper-texture`, `.gingham`, `.gingham-soft`, `.stitch`, `.skip-link`, `.no-scrollbar` |
| Layouts | `app/layout.js` (`<html lang="bn">`, metadata template), `app/(store)/layout.js` (font vars, skip link, shell) |
| UI primitives | `components/ui/`: `Button` (+ `buttonClasses`), `Sticker`, `Tag`, `Placeholder`, `Field` (`TextField` with prefix, `TextAreaField`, `SelectField`), `Container`, `Icons` |
| Store shell | `components/store/`: `TopBar`, `SiteHeader` (logo, search, phone, cart, category strip), `SearchForm` (GET `/shop?q=`), `CartButton`, `SiteFooter` (gingham band, contact, links, payment + health placeholders), `MobileCartBar`, `ProductCard`, `PhotoComing` |
| Review page | `app/(store)/styleguide/page.js`: colours with contrast, type scale, buttons, one product card, stickers/tags, form states, imagery + textures |

## Decisions this phase (details in DECISIONS.md)

- One root layout; store fonts scoped to the `(store)` wrapper (no multiple root layouts, no experimental global 404).
- `lib/data` is cached from day one so Phase 3 only swaps function bodies.
- Brief fonts kept, all verified in `next/font` data. Palette kept, plus `line-strong`, `maroon-tint`, `leaf-tint`, `leaf-deep`.
- Prices in Bangla digits, phones in Latin digits.
- 16 mock products (bread and flatbread split). Coffee and diet wraps left out. Sweets named neutrally.
- No stock photo stands in for a product; empty products show the "ছবি আসছে" tile.

## Known issues / traps

- Every price, pack, delivery scope and storage value is a visible `[PLACEHOLDER]` until the client answers `CONTENT-NEEDED.md`.
- Logo badge is cut at the top ring (source PNG). Light backgrounds only.
- Header/footer link to routes that do not exist yet (`/shop`, `/category/*`, `/cart`, `/product/*`, `/policies/*`, `/about`, `/faq`, `/contact`, `/track`): 404 until 1B / 1C.
- `ProductCard` "কার্টে যোগ" button has no handler yet (carries `data-variant-id`).
- Mobile bottom padding lives on the store wrapper (`pb-20 md:pb-0`), not `<main>`, so the fixed bar clears the footer. Keep it there.
- Next 16: `priority` on `next/image` is deprecated, use `preload`. No `new Date()` in Server Components.
- Device shell cannot run `next dev/build`; verify with esbuild, Sifat runs lint/build on Windows.

## Next phase: 1A Home page (exact tasks)

1. Read `node_modules/next/dist/docs/` for anything new used (e.g. `generateMetadata`, `Suspense` with cacheComponents).
2. `app/(store)/page.js`: replace the temporary page.
3. Hero: asymmetric split, 7/12 real photo (`roti-spinach.jpg` or `bread-red-loaf-01.jpg`), 5/12 spec card from `getProducts({ featured: true, limit: 1 })`: BN/EN name, pack, price, storage, delivery area (placeholders where null), qty stepper (UI only), Add to cart, WhatsApp order link via `whatsappLink()`. No slogan banner.
4. "ধরন অনুযায়ী কিনুন" photo tiles from `getCategories()` (category `image`, `PhotoComing` for null).
5. Delivery and bake schedule card, notebook style, all `[PLACEHOLDER]`.
6. Product grid with `ProductCard` from `getProducts()`.
7. Combo block hidden when no data; kitchen story with real photos only; reviews section not rendered (no real reviews); FAQ teaser (storage, heating, delivery) with placeholder answers.
8. Health wording line near product content as `[PLACEHOLDER: approved health wording]`.
9. Responsive check at 375 / 768 / 1280, esbuild, lint/build on Windows, screenshots.

## Commands

```bash
# Windows
npm run dev        # http://localhost:3000/styleguide
npm run lint
npm run build

# device shell (syntax check)
mkdir -p ~/.tools && cd ~/.tools && npm i esbuild
~/.tools/node_modules/.bin/esbuild --loader:.js=jsx --jsx=automatic --log-level=error <file> > /dev/null
```

## Needed from the client (top items)

Primary phone (01348-319618 vs 01355-236629), prices + pack sizes, storage / shelf life,
delivery areas + charges + cutoff, payment methods, original logo file, which red bread/roti
is which, approved sweets name and health wording. Full list: `docs/CONTENT-NEEDED.md`.
