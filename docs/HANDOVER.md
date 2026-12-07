# Handover

**Last phase done:** Phase 1A, Home page (2026-12-07).
**Gate:** Sifat reviews the homepage at `/`. Then open a new chat for Phase 1B (catalogue).

## Where things are

- Phase 0 approved. Phase 1A built, then **fully redesigned after Sifat's review** (DECISIONS D19 to D23).
  Checked in the built-in browser at 1280px and 375px: no broken images, no horizontal overflow, add to cart works.
- `npm run lint` / `npm run build` after Phase 1A: **ask Sifat to confirm** (last run was after Phase 0).
- The client cannot be reached. Content is **industry estimates** (DECISIONS D12), listed in
  `docs/CONTENT-NEEDED.md## What was built in 1A

| Area | Files |
|---|---|
| Estimated catalogue + delivery | `lib/mock/products.js`, `lib/mock/delivery.js`, `lib/data/delivery.js` (DECISIONS D12, D13) |
| Store identity | `lib/config/site.js`: `payments` (COD, bKash, Nagad), `healthNote` |
| Design system | `app/globals.css` (food palette tokens), `lib/fonts/store.js` (Alkatra, Hind Siliguri, Galada), `components/ui/FoodIcons.js` (flat food icons, `FoodPattern`, `BrushUnderline`, `CategoryIcon`), `Button` (pill variants incl. accent / light), `Tag` (pills) |
| Shell | `TopBar` (spinach-deep), `SiteHeader` (white, pill search, icon category strip, crimson cart), `SiteFooter` (spinach-deep + pattern), `MobileCartBar` |
| Cart | `lib/cart/store.js addToCart()`, `AddToCartButton` (round + on phones, pill from sm) |
| Homepage | `app/(store)/page.js` + `components/store/home/`: `HomeHero` (green block, range grid of 4 products with prices, `HERO_PRODUCT_SLUGS`), `CategoryRow` (icon cards), `ProductShelf` (client, category pills), `HowWeMake` (real photos + 3 step icons), `DeliveryBand` (zones, payments, outside-Dhaka list), `HomeFaq`, `OrderCta` (crimson block) |
| Card | `components/store/ProductCard.js` (pure: works in server and client), `PhotoComing` (category icon on wheat) |
| Styleguide | `/styleguide` rebuilt on the new tokens (colours, type, buttons, icons, cards, tags, form) |

## Decisions this phase (DECISIONS D12 to D23)

- Industry estimates instead of placeholders; nutrition / diet tags / reviews never invented.
- Perishables Dhaka city only; cookies and honey & nuts nationwide.
- Unsplash images bypass the Next optimizer through `imageSource()`.
- Redesign: Alkatra + Hind Siliguri, spinach / crimson / turmeric palette, flat food icons and pattern,
  range hero. Tape, notebook, stitch, gingham, paper texture, tilted stickers removed (Sifat: AI slop).

## Known issues / traps

- `npm run lint` / `npm run build` after the redesign: ask Sifat to run them.
- Routes still missing (404): `/shop`, `/category/*`, `/product/*`, `/cart`, `/faq`, `/about`, `/contact`, `/track`, `/policies/*`.
- Logo PNG has a white box; in the dark footer it sits on a cream disc.
- Any image from data must go through `imageSource()` (CLAUDE.md trap 11).
- Delivery zones are display data; checkout must enforce `dhaka_only` against the chosen zone.

t enforce `dhaka_only` against the chosen zone.

## Next phase: 1B Catalogue (exact tasks)

1. Read `node_modules/next/dist/docs/` for: dynamic routes + `generateStaticParams`, `params` / `searchParams` as promises with cacheComponents (needs `<Suspense>`), `generateMetadata`, `notFound`.
2. `/shop`: all products, filters in the URL (`?category=&storage=&q=`), search by BN/EN name. Filtering runs in `lib/data` (add args to `getProducts`, keep them plain for the cache key).
3. `/category/[slug]`: `getCategoryBySlug` + products, `notFound()` for unknown slug, `generateStaticParams` from categories.
4. `/product/[slug]`: gallery (images[]), pack selector + qty in a client `BuyBox` (the old HeroBuyBox is in git history, commit b7925b8; restyle to the new tokens), specs (weight, storage, shelf life, made to order), ingredients + allergens, heating instructions, delivery scope notice, health note, related products from the same category.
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
