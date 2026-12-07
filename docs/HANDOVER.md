# Handover

**Last phase done:** Phase 1A, Home page (2026-12-07).
**Gate:** Sifat reviews the homepage at `/`. Then open a new chat for Phase 1B (catalogue).

## Where things are

- Phase 0 approved. Phase 1A built and checked in the built-in browser at 1280px and 375px:
  no console errors, no horizontal overflow, no broken images, add to cart works.
- `npm run lint` / `npm run build` after Phase 1A: **ask Sifat to confirm** (last run was after Phase 0).
- The client cannot be reached. Content is **industry estimates** (DECISIONS D12), listed in
  `docs/CONTENT-NEEDED.md`. Nutrition and diet tags are never estimated.

## What was built in 1A

| Area | Files |
|---|---|
| Estimated catalogue | `lib/mock/products.js`: 16 products with packs (variants with `_id` + `sku`), prices, storage, shelf life, heating, delivery scope, made to order / stock, ingredients, allergens, descriptions |
| Delivery data | `lib/mock/delivery.js` (3 zones: Dhaka city ৳70, suburbs ৳110, outside Dhaka ৳130; settings: cutoff 20:00, window, days, pickup). `lib/data/delivery.js getDeliveryInfo()` (cached, tag `delivery`) |
| Store identity | `lib/config/site.js`: `payments` (COD, bKash, Nagad), `healthNote` disclaimer, primary phone note |
| Helpers | `lib/format.js`: `formatWeightBn`, `formatClockBn` ("20:00" to "রাত ৮টা", no Date). `lib/images.js imageSource()` |
| Cart | `lib/cart/store.js addToCart()` (variant-keyed, max 20 per line, no price), `components/store/AddToCartButton.js` |
| Homepage | `app/(store)/page.js` + `components/store/home/`: `HomeHero` (h1 + 7/12 photo with stickers + 5/12 `HeroBuyBox` client: pack radios, specs, qty, total, Add to cart, WhatsApp prefilled), `CategoryTiles` (counts), `DeliveryNotebook` (lined-paper card, zone table, outside-Dhaka list, payments, pickup), product grid with `ProductCard`, `KitchenStory` (real photos), `HomeFaq` (native details). `components/store/SectionHeading.js` |
| Footer | payment tags + health note replace the placeholders |

## Decisions this phase (DECISIONS D12 to D18)

- Estimates instead of placeholders; nutrition / diet tags / reviews never invented.
- Perishables Dhaka city only; cookies and honey & nuts nationwide.
- Unsplash images bypass the Next optimizer through `imageSource()` (optimizer fetch timed out, 504).
- Minimal `addToCart` now so review shows a live cart count; drawer and edits stay in 1B.
- Hero product constant `HERO_PRODUCT_SLUG` until the Phase 6 homepage setting.
- Sweets named "ঘরে তৈরি ডায়েট মিষ্টি"; fixed health disclaimer in `site.js`.

## Known issues / traps

- Routes still missing (404): `/shop`, `/category/*`, `/product/*`, `/cart`, `/faq`, `/about`, `/contact`, `/track`, `/policies/*`.
- `HeroBuyBox` total is display only. Real totals come from the server (Phase 3).
- Kitchen collage crops `roti-plain-stack.jpg` tightly at square; swap if the client sends better photos.
- Any image from data must go through `imageSource()` (CLAUDE.md trap 11).
- Delivery zones are display data; checkout must enforce `dhaka_only` against the chosen zone.

## Next phase: 1B Catalogue (exact tasks)

1. Read `node_modules/next/dist/docs/` for: dynamic routes + `generateStaticParams`, `params` / `searchParams` as promises with cacheComponents (needs `<Suspense>`), `generateMetadata`, `notFound`.
2. `/shop`: all products, filters in the URL (`?category=&storage=&q=`), search by BN/EN name. Filtering runs in `lib/data` (add args to `getProducts`, keep them plain for the cache key).
3. `/category/[slug]`: `getCategoryBySlug` + products, `notFound()` for unknown slug, `generateStaticParams` from categories.
4. `/product/[slug]`: gallery (images[]), pack selector (reuse `HeroBuyBox` logic, extract a shared `BuyBox`), specs (weight, storage, shelf life, made to order), ingredients + allergens, heating instructions, delivery scope notice, health note, related products from the same category.
5. Cart: drawer (opens after add) and `/cart` page. Lines resolve product + variant through a server action or route handler that reads `lib/data` (prices never from localStorage). Subtotal only, delivery calculated at checkout. Update qty / remove in `lib/cart/store.js`.
6. Header search submits to `/shop?q=`. Active category link state.
7. esbuild, lint/build on Windows, screenshots 375 / 768 / 1280.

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

Confirm everything under "Estimated" in `docs/CONTENT-NEEDED.md` (prices, packs, storage,
delivery charges and cutoff, recipes / allergens, sweets name, health note), plus nutrition
values if they have them, real reviews, watermark-free photos, domain.
