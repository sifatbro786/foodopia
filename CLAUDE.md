@AGENTS.md

# Foodopia: working context

Healthy homemade food store (Kalshi Road, Mirpur, Dhaka). Built by STR Solutions.
One Next.js 16.5 app (App Router, plain JS, Tailwind 4.3, React 19.3, React Compiler,
`cacheComponents` on). Storefront now; MongoDB/Mongoose backend from Phase 3; admin from Phase 5.

Read at the start of every chat, in this order: this file, `docs/HANDOVER.md`,
`docs/PHASES.md`, `docs/DECISIONS.md`. They win over the claude.ai project brief.

Reference only, never write there: `E:/Works/foothpath` (note the spelling).

---

## Commands (on Windows)

```bash
npm run dev      # http://localhost:3000, styleguide at /styleguide
npm run lint
npm run build
```

The device shell (Linux) **cannot** run `next dev` / `next build`: `node_modules` has only
Windows native binaries. Syntax-check there with esbuild installed outside the repo:

```bash
mkdir -p ~/.tools && cd ~/.tools && npm i esbuild
~/.tools/node_modules/.bin/esbuild --loader:.js=jsx --log-level=warning <file> > /dev/null
```

---

## Layout

```
app/
  layout.js              root: <html lang="bn">, globals.css, metadata
  globals.css            Tailwind 4 @theme tokens
  (store)/layout.js      store fonts wrapper + TopBar, SiteHeader, SiteFooter, MobileCartBar
  (store)/page.js        homepage (Phase 1A)
  (store)/shop, category/[slug], product/[slug], cart   catalogue + cart (Phase 1B)
  api/cart/resolve/      POST: prices a guest cart from catalogue data
  icon.svg, favicon.ico, apple-icon.png   app icons
  (store)/styleguide/    design review page (noindex)
components/
  store/                 storefront pieces (shell, ProductCard, AddToCartButton)
  store/home/            homepage sections
  store/cart/            drawer, cart page, line list, summary
  store/product/         Gallery, BuyBox
  store/shop/            ShopResults (URL filters), GridSkeleton
  ui/                    primitives (Button, Tag, Field, Placeholder, Icons, FoodIcons, Container)
lib/
  config/site.js         store identity: name, phones, address, socials, delivery copy
  data/                  async READ functions ("use cache"); the only door to data
  mock/                  mock docs shaped like future Mongo documents
  fonts/store.js         next/font definitions for the storefront
  cart/store.js          guest cart (client): useCartLines, useResolvedCart, addToCart, setLineQty, removeLine, openCart
  cart/resolve.js        server: parseCartInput + resolveCartLines (reuse at checkout)
  api/response.js        ok() / fail() envelope helpers
  format.js              money, weight, clock helpers (Bangla digits)
  images.js              imageSource(): next/image props for local or Unsplash URLs
design-src/              source files not served (logo auto-trace)
docs/                    HANDOVER, PHASES, DECISIONS, ASSETS, CONTENT-NEEDED
```

---

## Conventions

- 4 space indent, double quotes, ES modules, plain JS, `@/` alias to the repo root.
- Server Components by default; `"use client"` only for state, effects or browser APIs.
- Storefront reads data only through `lib/data/*`. Components never import `lib/mock/*`.
- Every route handler returns `{ ok: true, data, meta? }` or `{ ok: false, error: { code, message, fields? } }`.
- Money, delivery charge, discount, totals: server only. Client numbers are display only.
- Store identity lives only in `lib/config/site.js`. No brand strings or phones elsewhere.
- Unknown content is rendered with `<Placeholder>` (`[PLACEHOLDER: ...]`) and listed in `docs/CONTENT-NEEDED.md`.
- Images: plain URL strings in data. New images go in `docs/ASSETS.md`. Unsplash only for ingredient / mood shots.
- Storefront copy: Bangla first, product names BN + EN. No em dashes in UI copy, no banned words (see project instructions), no treat / cure / control claims.
- Comments explain **why**, especially where a choice looks wrong at a glance.
- Storefront and admin are separate visual languages; admin does not copy store tokens.
- Commits: conventional (`feat(store): …`, `fix:`, `chore:`, `docs:`), never `.env`, never pushed by Claude.

---

## Traps. Read before touching these areas.

### 1. `cacheComponents` is on
- Any async data a Server Component awaits must be cached (`"use cache"`) or sit inside
  `<Suspense>`. `lib/data/*` functions are cached; keep it that way when they move to Mongo.
- `new Date()`, `Date.now()`, `Math.random()`, `crypto.randomUUID()` in a Server Component
  break prerender (see `node_modules/next/dist/docs/messages/blocking-prerender-*.md`).
  That is why the footer has no year.
- Awaiting `params` / `searchParams` / `cookies()` needs a `<Suspense>` boundary above it.

### 2. Font variables live on the store wrapper, not `:root`
Font utilities are in `@theme inline` in `globals.css`. Moving them to a plain `@theme` makes
`font-display` / `font-body` resolve to nothing. Fonts: Alkatra (display), Hind Siliguri (body),
Galada (accent). `.font-display` sets weight 600 in the base layer.

### 3. `.gitignore` has `.env*`
It would also ignore `.env.example`, so `!.env.example` is added under it. Keep that line.

### 4. Colour rules
Tokens: cream, wheat, ink, ink-soft, line, line-strong, crimson, spinach, turmeric (+ -deep / -tint), sage.
`sage` never carries text. `turmeric` text only on `spinach` at large sizes (4.6:1). Inputs use
`line-strong`. Check any new text/background pair for 4.5:1. No paper texture, gingham, stitch,
tape, notebook or tilted stickers (Sifat rejected them as AI slop, DECISIONS D21).

### 5. Logo
`public/images/brand/logo-badge.png` is derived from a white-background PNG and the source crops
the top of the ring. Light backgrounds only. Replace when the original file arrives.

### 6. Git from the device shell
Needs delete permission on the repo (git removes its lock files). Each chat's Linux shell is
fresh, so `--global` config there does not persist. Run `git config user.name` inside the repo:
if it prints nothing, commit with `GIT_AUTHOR_NAME/EMAIL` and `GIT_COMMITTER_NAME/EMAIL` set to
the repo author. If a commit dies midway, check for `.git/*.lock` before retrying.

### 7. Variants have ids
Every variant has its own `_id` and `sku` (pack size level). Never match a cart line to a
variant by its label. Footpath matched by option text and silently skipped stock deduction.

### 8. Uploads (Phase 5+)
Saved to `UPLOAD_DIR` outside the repo and outside `public/` (`next start` only serves files that
were in `public/` at build). Uploads cannot work on Vercel.

### 9. Routes linked but not built yet
Header and footer link to `/shop`, `/category/[slug]`, `/cart`, `/policies/*`, `/about`,
`/contact`, `/faq`, `/track`. They 404 until Phases 1B / 1C.

### 10. Fixed mobile cart bar
The bottom padding that keeps the fixed bar off the footer is on the `(store)` wrapper
(`pb-20 md:pb-0`), not on `<main>`. Moving it to `<main>` hides the footer's last line.

### 11. Remote images go through `imageSource()`
`lib/images.js`. Unsplash URLs must be `unoptimized` with CDN params; the Next optimizer timed
out fetching them (504). Local paths are untouched. Use it for every image field from data.

### 12. Catalogue values are estimates
Prices, packs, storage, delivery charges and copy are industry estimates (DECISIONS D12). Do not
treat them as client facts; `docs/CONTENT-NEEDED.md` lists what to confirm. Nutrition and diet
tags are never estimated.

### 13. Digits in display text
Alkatra's Bangla digits are hard to read. Wrap numbers inside `font-display` text in
`<span className="num">` (Hind Siliguri). Prices, charges, counts and times always use `num`.

### 14. Params and pathname under cacheComponents
Dynamic pages: `generateStaticParams` + a non-async default export that awaits `params` inside
`<Suspense>` (see `app/(store)/product/[slug]/page.js`). `searchParams` only inside `<Suspense>`.
Client components using `usePathname` / `useSearchParams` in layouts need a `<Suspense>` with a
same-markup fallback (see `CategoryNav`). Check the Next dev "Insights" badge after any route change.

### 15. Cart prices
Never read or send a price from the client. Lines are `{ productId, variantId, qty }`; prices come
from `POST /api/cart/resolve`. Checkout must call the same `resolveCartLines`.
