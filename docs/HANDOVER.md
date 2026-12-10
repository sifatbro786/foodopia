# Handover

**Last phase done:** Phase 1D, Polish & preview (2026-12-07).
**Live for review:** https://foodopia-beta.vercel.app (noindex). Lighthouse skipped (D41).
**Gate:** lint + build on Windows after the last 1D commits, then the **client approves the
design**. Client feedback goes to Phase 2 (new chat).

## Phase 2 progress (2026-12-09)

- Owners: home `Founders` (after HowWeMake), about `FounderProfiles` at `/about#founders`,
  data `lib/content/founders.js`, photos `public/images/team/` (D45).
- Reviews: home `Reviews` (crimson-tint block) from `getReviews()` in `lib/data/reviews.js`;
  6 **sample** reviews in `lib/mock/reviews.js`, dropped when `SITE_INDEXABLE=true` (D46).
- Menu prices (D48): every product, flour options on beetroot / spinach, chicken momo (new
  category, no photo), red rice roti hidden, cart key v2. Checked in the browser (1024, 375).
- Menu board (D49): home `#menu` after the product shelf, `/menu` page, footer link, sitemap.
- Client answers applied (D50): weights, oat flour, shelf life, sweeteners, cutoff 9 PM, 24 h orders,
  video-call returns. Unanswered items listed in CONTENT-NEEDED. Checked in the browser.
- Client answers round 2 applied (D51): bKash / Nagad personal numbers 01915-167044 and 01348-319618
  (`SITE.wallets`), outside Dhaka full delivery charge in advance, own riders in Dhaka with a
  "কখন দিলে সুবিধা" select at checkout, oat items have a little wheat atta, alert phone + email in `.env`.
- D52: public email is foodopiabd@gmail.com (`SITE.email`). Checkout shows the wallet numbers as
  big separate lines with a copy button (`components/store/checkout/WalletNumbers.js`, copies digits
  only) whenever a TrxID is needed.
- D53: with a TrxID checkout also asks the sender number (`senderPhone`), and a বিকাশ / নগদ choice
  (`wallet`) for COD + outside-Dhaka advance. Rules in `lib/checkout/rules.js`; Phase 3 order model
  needs `payment.{wallet, senderPhone, trxId}` and a unique index on `trxId`.
- D54: `previewCheckout` takes `payment`; `payNow` = total for bKash / Nagad, delivery charge for COD
  outside Dhaka, else 0; also returns `payOnDelivery`. Phase 3 order create must pass `payment` too.
- Footer social icons (D47). Instagram / YouTube URLs empty in `lib/config/site.js` until given.
- Checked in the built-in browser at 1024 and 375: no overflow, no console errors.
  `npm run lint` + `npm run build` not run yet for these commits.

## Where things are

- Phases 0 to 1C built; 0, 1A, 1B approved by Sifat; 1C taken as approved when 1D started.
- 1D checked in the built-in browser (dev server):
  - metadata on home, shop, category, product, checkout, track, offer 404: titles, Bangla
    descriptions, canonicals, `og:*` + `twitter:*`, `robots` noindex everywhere (gate off);
  - `/robots.txt` and `/sitemap.xml` render (sitemap: 6 categories, all products, info pages);
  - contrast script (text vs effective background, AA) on 12 routes at 375 px: 0 failures except
    one swatch label on `/styleguide` (internal, noindex);
  - no horizontal overflow at 360 and 414 on 13 routes;
  - checkout at 375: cart bar hidden, wrapper padding 0; drawer stepper usable;
  - keyboard: focus ring turmeric on the green hero, crimson elsewhere; no console errors.
- **Not run yet:** `npm run lint`, `npm run build`, Lighthouse (needs a production build; the
  device shell cannot run Next, see CLAUDE.md).
- Content is still industry **estimates** (D12), see `docs/CONTENT-NEEDED.md`.

## What was built in 1D

| Area | Files |
|---|---|
| SEO helpers | `lib/seo.js` (`openGraph`, `localImage`, `INDEXABLE`, `NO_INDEX`, `DEFAULT_OG_IMAGE`) |
| Site URL | `lib/config/site.js` `siteUrl()` (env, then Vercel host), `logoWidth()` |
| Root metadata | `app/layout.js` (description, openGraph, twitter card, noindex gate, themeColor = cream) |
| Page metadata | product, category, policies, offer (`generateMetadata`); canonicals on home, shop, about, contact, faq; track description |
| Crawlers | `app/robots.js`, `app/sitemap.js` |
| Share card | `public/images/brand/og-default.jpg`, source `design-src/og-default.html` |
| Touch / mobile | `tap` utility + cart-bar rules in `app/globals.css`; `tap` on Button `sm`, QtyStepper `sm`, AddToCartButton, search submits, pills (CategoryNav, ProductShelf, ShopResults, category, policies), SectionHeading, HomeFaq, footer socials; footer links `min-h-11`; drawer close 44 px |
| Cart bar | `.store-shell` on the store wrapper, `.mobile-cart-bar`, `data-hide-cart-bar` on `/cart`, `/checkout` |
| a11y | turmeric focus ring in dark blocks; checkout total `aria-live`, blocked-items note `role=status` |
| Perf | header / landing logo sized to display height + `loading="eager"` (no preload); footer logo `sizes`; Gallery preloads only the first photo |
| Env | `SITE_INDEXABLE=false` in `.env` and `.env.example` |

## Late 1D additions

- Product page: bottom padding when there are no related items (health note touched the footer).
- Home: `SharedTable` section after the product shelf (D40), health note moved into it; white ticks.
- Bare 404 with search + categories, no header / footer (D42). Unknown slugs still answer 200 + noindex.

## Decisions this phase

D38 (metadata, share cards, noindex gate, robots/sitemap), D39 (touch areas, cart bar, focus ring),
D40 ("one table" section, no disease claim), D41 (Vercel review copy, no Lighthouse), D42 (bare 404).

## Known issues / traps

- Lighthouse not measured (D41). Measure on the VPS in Phase 8, with and without the intro (D37).
- Product name links in cards are 29 px tall (text links; the photo is the big target). Footer
  inline "ম্যাপে দেখুন" is inline text. Both are allowed exceptions; left as is.
- Offer 404 prints two robots tags (Next's not-found + ours). Harmless.
- New traps in CLAUDE.md: 21 (openGraph replaces), 22 (indexing gate), 23 (`tap` + absolute), 24 (cart bar CSS), 25 (`.site-chrome`).
- Offer pages for ads: /offer/spinach-roti, /offer/oat-cookies (no link from the store on purpose).
- From earlier: no order saved, `/track` is a form only, no rate limit on `/api/*` (Phase 3).

## Vercel deploy (Sifat)

1. Vercel: New Project → import the GitHub repo → framework Next.js, build `npm run build`.
2. Env vars: `NEXT_PUBLIC_SITE_URL=https://<project>.vercel.app`, `SITE_INDEXABLE=false`.
3. Deploy, open `/`, `/product/spinach-flatbread`, `/checkout` on a phone.
4. Paste the URL in a WhatsApp / Messenger chat to check the share card.
5. Chrome DevTools → Lighthouse → Mobile on home, product, checkout (once in a fresh incognito
   window so the intro plays, once after reload). Send the scores; fix in this phase or Phase 2.

## Next phase: 2 Client revisions (after client review)

1. Collect client feedback (screenshots / voice notes) into `docs/CLIENT-FEEDBACK.md`.
2. Swap confirmed content: prices, packs, photos, copy, payment number, hours (CONTENT-NEEDED).
3. Fix any Lighthouse issues found on the deploy.
4. Re-run the contrast script and overflow sweep (same approach as 1D: iframe per route).

## Commands

```bash
# Windows
npm run dev        # http://localhost:3000  (styleguide: /styleguide)
npm run lint
npm run build

# device shell
mkdir -p ~/.tools && cd ~/.tools && npm i esbuild
~/.tools/node_modules/.bin/esbuild --loader:.js=jsx --jsx=automatic --log-level=error <file> > /dev/null
git config user.name   # set in repo .git/config (sifatbro786)
```

## Needed from the client

OK on the share card; domain; everything still open in `docs/CONTENT-NEEDED.md` (prices, packs,
hours, returns window, payment number, offer copy, real reviews, watermark-free photos).
