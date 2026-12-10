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
- [x] **Sifat approves the look** (gate for Phase 1A, 2026-12-07)

## Phase 1A: Home page (gate: Sifat review)

- [x] Estimated content in place of placeholders (DECISIONS D12, CONTENT-NEEDED.md)
- [x] Redesign after review (D19 to D23): new fonts, food palette, flat food icons, range hero
- [x] Category icon cards with counts
- [x] Delivery block: cutoff, days, window, zone charges, outside-Dhaka list, payments, pickup
- [x] Product shelf with category pills, health note under it
- [x] Combo / weekly pack block: hidden (no real combos)
- [x] "How we make it" block with the client's real photos + step icons
- [x] Order call-out (WhatsApp / call)
- [x] Reviews section not rendered (no real reviews)
- [x] FAQ teaser (native details) built from delivery data
- [x] Responsive check at 1280 and 375, add-to-cart tested
- [ ] `npm run lint` + `npm run build` on Windows after Phase 1A
- [ ] **Sifat approves the homepage**

## Phase 1B: Catalogue (gate: Sifat review)

- [x] Readable Bangla digits (`num`), new favicon / app icons
- [x] `/shop` with URL filters (category, storage, search BN/EN, sort), empty state, skeleton
- [x] `/category/[slug]` (static params, header band, category switcher)
- [x] `/product/[slug]`: gallery, pack selector + qty (`BuyBox`), tags, ingredients + allergens, storage and heating, delivery notice, health note, related
- [x] Cart: drawer (`<dialog>`) + `/cart`, update qty / remove, server-priced via `POST /api/cart/resolve`
- [x] Header cart + mobile bar open the drawer; active category in header nav
- [x] Diet tag filter: skipped until tags are confirmed (D30)
- [ ] `npm run lint` + `npm run build` on Windows after Phase 1B
- [ ] **Sifat approves catalogue + cart**

## Phase 1C: Checkout & pages (gate: Sifat review)

- [x] English digits site-wide, sort dropdown, unclipped pills, hero underline removed (D31, D32)
- [x] Checkout UI: guest, BD phone, zone/area/address, delivery date, COD / bKash / Nagad + TrxID, server totals (D33)
- [x] Dhaka-only items blocked outside Dhaka city; outside Dhaka pays delivery charge first
- [x] Order success (preview, sessionStorage), track order form
- [x] About, contact, FAQ, policies (`/policies/[slug]`), store 404 (D34, D36)
- [x] `/offer/[slug]` ad landing template (D35)
- [x] Browser check 1280 / 375: checkout flow, validation, pages, 404, no horizontal overflow
- [x] Opening animation (D37), related products gap above footer, lint fix (purity)
- [x] `npm run build` on Windows after Phase 1C (lint re-run after purity fix pending)
- [ ] **Sifat approves checkout + pages**

## Phase 1D: Polish & preview (gate: **client approves design**)

- [x] Mobile pass at 360 / 375 / 414: no horizontal overflow on 13 routes, 44 px touch areas (`tap`, D39)
- [x] Cart bar hidden on cart / checkout and while typing on phones (D39)
- [x] a11y: contrast script on 12 routes (0 failures on store pages), turmeric focus ring on dark blocks, live total at checkout
- [x] Metadata: Bangla descriptions, canonicals, share card `og-default.jpg`, product / category / offer cards, `robots.js`, `sitemap.js`, noindex gate `SITE_INDEXABLE` (D38)
- [x] Logo served at display size (96 px file instead of 640)
- [ ] `npm run lint` + `npm run build` on Windows after Phase 1D
- [x] ~~Lighthouse on Vercel~~ skipped, short-lived deploy (D41); check on the VPS in Phase 8
- [x] Vercel deploy: https://foodopia-beta.vercel.app (noindex, absolute URLs verified)
- [x] Product page gap above footer when there are no related items
- [x] Home "পরিবারের সবার জন্য" section with real ingredient labels (D40)
- [ ] **Client approves design**

## Phase 2: Client revisions (gate: client sign-off)

- [ ] Client feedback changes
- [x] Owners section on home + full bios on about, client's photos and text (D45)
- [x] Home reviews section with sample reviews, hidden on the live site (D46)
- [x] Footer social icons: Facebook, Instagram, YouTube, Messenger (D47)
- [x] Menu prices and packs, flour options, chicken momo, red rice roti hidden (D48)
- [x] Menu board on home (`#menu`) and `/menu` (D49)
- [ ] Real content swapped in (photos, copy, weights)

## Phase 3: Backend core (gate: pricing / delivery tests pass)

- [ ] Mongo connection cached on `globalThis`, Node runtime
- [ ] Models (Product with variant `_id` + `sku`, Category, Order, Customer, DeliveryZone, Coupon, Review, Setting, AdminUser, StockMovement, RateLimit TTL)
- [ ] zod validators, services (catalog, pricing, delivery, stock)
- [ ] Seed from `lib/mock`, switch `lib/data` internals to DB
- [ ] Public route handlers: checkout calculate, create order, track
- [ ] Mongo TTL rate limit, PII-safe logger

## Phase 4: Orders, payment, notifications (gate: full test order on staging)

- [ ] COD + bKash / Nagad Send Money with TrxID checked by hand (personal numbers, no trade licence, no gateway; D51)
- [ ] Idempotent order create, guest capability token
- [ ] New-order alert to `ORDER_ALERT_EMAIL` + wa.me link to `ORDER_ALERT_WHATSAPP` (D51), customer SMS, WhatsApp order message
- [ ] Meta Pixel + Conversions API

## Phase 5: Admin I (gate: Sifat review)

- [ ] Auth (bcrypt, jose JWT cookie) + roles, `proxy.js` guard, role check in every handler and Server Action
- [ ] Layout, dashboard KPIs
- [ ] Products (variants, image upload to `UPLOAD_DIR` with sharp), categories
- [ ] Orders: status flow, invoice (A4 / 80 mm), manual phone order

## Phase 6: Admin II (gate: Sifat review)

- [ ] Delivery zones & charges, coupons, homepage content
- [ ] Reviews: client adds real reviews with photos (name, area, product, text) and moderates; customers + CSV export
- [ ] Kitchen prep list per delivery date
- [ ] Settings (incl. social links: Instagram, YouTube), staff users, sales report

## Phase 7: Testing & hardening (gate: all green)

- [ ] Vitest (pricing, delivery, stock), Playwright checkout e2e
- [ ] Security review, SEO (sitemap, Product JSON-LD), performance, error pages

## Phase 8: Launch (gate: live)

- [ ] VPS (pm2 or Docker + nginx serving `/uploads`, SSL)
- [ ] Uploads + Mongo backups, env docs, domain
- [ ] Admin user guide for client
