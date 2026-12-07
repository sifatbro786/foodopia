# Handover

**Last phase done:** Phase 1B, Catalogue + cart (2026-12-07).
**Gate:** Sifat reviews `/shop`, a category, a product page and the cart. Then a new chat for Phase 1C.

## Where things are

- Phases 0 and 1A approved (1A after a full redesign: DECISIONS D19 to D23).
- Phase 1B built and checked in the built-in browser (1280 px and 375 px): shop filters and search
  (BN + EN), sort, category pages, product pages, unknown slug 404, pack + qty add to cart, drawer,
  `/cart` qty / remove, server pricing, no horizontal overflow, no Next dev insights.
- `npm run lint` / `npm run build` after 1B: **ask Sifat to run them** (last confirmed after Phase 0).
- Content is industry **estimates** (D12), listed in `docs/CONTENT-NEEDED.md`.

## What was built in 1B

| Area | Files |
|---|---|
| Digits | `num` utility in `app/globals.css` (Hind Siliguri for numbers in display text, D24) |
| Icons | `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png` (D25) |
| Data | `lib/data/products.js`: `getProducts({ categorySlug, storage, q, sort, featured, excludeSlug, limit })`, `getProductSlugs`, `getVariantsByIds`, `STORAGE_TYPES`, `SORTS`. `lib/data/categories.js`: `getCategorySlugs` |
| API | `lib/api/response.js` (`ok` / `fail`), `lib/cart/resolve.js` (`parseCartInput`, `resolveCartLines`), `app/api/cart/resolve/route.js` |
| Cart client | `lib/cart/store.js` (`useCartLines`, `useCartCount`, `useResolvedCart`, `addToCart`, `setLineQty`, `removeLine`, `openCart`, `onCartOpen`), `components/ui/QtyStepper.js`, `components/store/cart/*` (Drawer, PageView, LineList, Summary, Empty) |
| Pages | `app/(store)/shop/page.js` + `components/store/shop/ShopResults.js`, `GridSkeleton.js`; `app/(store)/category/[slug]/page.js`; `app/(store)/product/[slug]/page.js` + `components/store/product/Gallery.js`, `BuyBox.js`; `app/(store)/cart/page.js`; `components/store/Breadcrumbs.js`, `PageSkeleton.js` |
| Header | `components/store/CategoryNav.js` (active state, in Suspense), cart buttons open the drawer |

## Decisions this phase (D24 to D30)

Readable digits; new app icons; static params + params awaited in Suspense; pathname nav in
Suspense; cart priced only on the server; `<dialog>` drawer; URL-based shop filters.

## Known issues / traps

- Routes still missing (404): `/checkout` (drawer and cart link to it), `/about`, `/contact`, `/faq`,
  `/track`, `/policies/*`, `/offer/*`. The 404 page is Next's default (custom one in 1C).
- `/api/cart/resolve` has no rate limit or Origin check yet (Phase 3, Mongo TTL).
- Smooth scrolling is on (`html { scroll-behavior: smooth }`): screenshot tools can catch mid-scroll frames.
- CLAUDE.md traps 13 to 15 (digits, params / pathname under cacheComponents, cart prices).

## Next phase: 1C Checkout & pages (exact tasks)

1. Read `node_modules/next/dist/docs/` for Server Actions / forms (`useActionState`), `not-found.js`,
   and anything new used. Check the dev Insights badge after each route.
2. `/checkout` (UI only, no order saved yet): guest form (name, BD mobile `01XXXXXXXXX` validation,
   delivery zone select from `getDeliveryInfo`, area / address, note), delivery date (next day after
   cutoff, skip none), payment choice (COD, bKash, Nagad with "send money + TrxID" instructions,
   outside Dhaka = delivery charge in advance). Order summary from `useResolvedCart` + the zone charge.
   Block Dhaka-only items for suburb / outside-Dhaka zones with a clear message.
3. Order success page `/order/[orderNo]` (mock data) and `/track` (order no + phone form).
4. `/about`, `/contact` (map link, phones, WhatsApp), `/faq` (reuse HomeFaq items, move to `lib/content`),
   `/policies/[slug]` (delivery, returns for perishables, privacy, terms) in plain Bangla.
5. `app/(store)/not-found.js` in the new design.
6. `/offer/[slug]` ad landing template (one product focus, WhatsApp + add to cart, no header nav clutter).
7. esbuild, lint/build on Windows, screenshots 375 / 1280, handover.

## Commands

```bash
# Windows
npm run dev        # http://localhost:3000  (styleguide: /styleguide)
npm run lint
npm run build

# device shell
mkdir -p ~/.tools && cd ~/.tools && npm i esbuild
~/.tools/node_modules/.bin/esbuild --loader:.js=jsx --jsx=automatic --log-level=error <file> > /dev/null
git config user.name   # set in repo .git/config (sifatbro786); plain git commit works
```

## Needed from the client (when reachable)

Confirm the "Estimated" items in `docs/CONTENT-NEEDED.md`, plus nutrition values if they have them,
real reviews, watermark-free photos, domain.
