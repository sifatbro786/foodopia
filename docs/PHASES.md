# Phases

One chat per phase. Each phase ends with a `docs/HANDOVER.md` update and a
`docs: handover after phase X` commit. Tick items here as they land.

## Phase 0: Foundation (gate: Sifat approves the look on `/styleguide`)

- [x] `CLAUDE.md` (imports `AGENTS.md`), `.gitattributes`, `docs/` set
- [x] Images renamed into `public/images/...`, mapping in `docs/ASSETS.md`
- [x] Transparent logo badge (stopgap, derived from PNG)
- [x] Folder structure: `app/(store)`, `components/store`, `components/ui`, `lib/config`, `lib/mock`, `lib/data`
- [x] `lib/config/site.js` (store identity in one place)
- [x] Mock categories + products (all poster items, prices/packs as placeholders)
- [x] `lib/data/*` async read contract with `"use cache"` + tags
- [x] Unsplash `remotePatterns`, `.env.example`
- [x] Fonts via `next/font` (Bangla subsets), Tailwind 4 `@theme` tokens, contrast checked, `<html lang="bn">`
- [x] Store shell: top bar, header (logo, search, categories, cart count), footer, mobile sticky cart bar
- [x] `/styleguide` (colours, type, buttons, product card, stickers, form input)
- [x] `npm run lint` + `npm run build` pass on Windows, desktop + mobile screenshots checked
- [ ] **Sifat approves the look** (gate for Phase 1A)

## Phase 1A: Home page (gate: Sifat review)

- [ ] Asymmetric hero: real product photo (7/12) + spec card (5/12) with qty, Add to cart, WhatsApp order
- [ ] "ধরন অনুযায়ী কিনুন" category photo tiles
- [ ] Delivery and bake schedule notebook card (placeholders)
- [ ] Product grid from `getProducts()`
- [ ] Combo / weekly pack block (placeholder, hidden if no data)
- [ ] Kitchen story block (real photos only)
- [ ] Reviews section hidden until real reviews exist
- [ ] FAQ teaser
- [ ] Responsive pass

## Phase 1B: Catalogue (gate: Sifat review)

- [ ] `/shop` with filters (category, storage, diet tag) in the URL
- [ ] `/category/[slug]`
- [ ] `/product/[slug]`: pack selector, specs, storage and heating, delivery scope notice, related
- [ ] Cart store (guest localStorage, `foodopia.cart.v1`), cart drawer + `/cart` (subtotal only)
- [ ] Wire `AddToCartButton`, header search to `/shop?q=`

## Phase 1C: Checkout & pages (gate: Sifat review)

- [ ] Checkout UI: guest, BD phone, district/area, delivery date, payment choice
- [ ] Order success, track order
- [ ] About, contact, FAQ, policies (`/policies/[slug]`), 404
- [ ] `/offer/[slug]` ad landing template

## Phase 1D: Polish & preview (gate: **client approves design**)

- [ ] Mobile pass, a11y (contrast, focus, keyboard)
- [ ] Metadata, OG images, Lighthouse
- [ ] Vercel preview deploy for the client

## Phase 2: Client revisions (gate: client sign-off)

- [ ] Client feedback changes
- [ ] Real content swapped in (prices, packs, photos, copy)

## Phase 3: Backend core (gate: pricing / delivery tests pass)

- [ ] Mongo connection cached on `globalThis`, Node runtime
- [ ] Models (Product with variant `_id` + `sku`, Category, Order, Customer, DeliveryZone, Coupon, Review, Setting, AdminUser, StockMovement, RateLimit TTL)
- [ ] zod validators, services (catalog, pricing, delivery, stock)
- [ ] Seed from `lib/mock`, switch `lib/data` internals to DB
- [ ] Public route handlers: checkout calculate, create order, track
- [ ] Mongo TTL rate limit, PII-safe logger

## Phase 4: Orders, payment, notifications (gate: full test order on staging)

- [ ] COD + bKash / SSLCommerz (manual bKash TrxID fallback)
- [ ] Idempotent order create, guest capability token
- [ ] Admin email + customer SMS, WhatsApp order message
- [ ] Meta Pixel + Conversions API

## Phase 5: Admin I (gate: Sifat review)

- [ ] Auth (bcrypt, jose JWT cookie) + roles, `proxy.js` guard, role check in every handler and Server Action
- [ ] Layout, dashboard KPIs
- [ ] Products (variants, image upload to `UPLOAD_DIR` with sharp), categories
- [ ] Orders: status flow, invoice (A4 / 80 mm), manual phone order

## Phase 6: Admin II (gate: Sifat review)

- [ ] Delivery zones & charges, coupons, homepage content
- [ ] Reviews moderation, customers + CSV export
- [ ] Kitchen prep list per delivery date
- [ ] Settings, staff users, sales report

## Phase 7: Testing & hardening (gate: all green)

- [ ] Vitest (pricing, delivery, stock), Playwright checkout e2e
- [ ] Security review, SEO (sitemap, Product JSON-LD), performance, error pages

## Phase 8: Launch (gate: live)

- [ ] VPS (pm2 or Docker + nginx serving `/uploads`, SSL)
- [ ] Uploads + Mongo backups, env docs, domain
- [ ] Admin user guide for client
