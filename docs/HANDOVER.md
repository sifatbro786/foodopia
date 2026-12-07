# Handover

**Last phase done:** Phase 1C, Checkout & pages (2026-12-07).
**Gate:** Sifat reviews checkout, success, track, FAQ, about, contact, policies, 404 and the offer
pages. Then a new chat for Phase 1D.

## Where things are

- Phases 0, 1A, 1B approved by Sifat (1B fixes requested and done: sort dropdown, pill ring clip,
  hero underline removed, English digits).
- Phase 1C built and checked in the built-in browser at 1280 and 375 px:
  - outside Dhaka + spinach roti: line marked "এই এলাকায় পাঠানো যায় না", pay-now = delivery charge, submit disabled;
  - Dhaka city COD: bad phone shows field error + focus; `+880 1712-345678` normalises; success page
    shows name, order no `FDP-YYMMDD-XXXX`, preview banner, totals; cart cleared;
  - `/track` validation, `/faq` (10 items), `/about`, `/contact`, `/policies/*`, `/offer/*`;
  - unmatched URL → 404 status with store header/footer; `/product/nope` → store 404;
  - no horizontal overflow on mobile (offer header overflow fixed, CLAUDE.md trap 16).
- `npm run lint` / `npm run build` after 1C: **ask Sifat to run them**.
- Content is industry **estimates** (D12), all listed in `docs/CONTENT-NEEDED.md`.

## What was built in 1C

| Area | Files |
|---|---|
| Rules | `lib/checkout/rules.js` (PAYMENT_METHODS, normalizeBdPhone, needsTrxId, validateCheckout), `dates.js`, `preview.js` |
| API | `app/api/checkout/preview/route.js` (POST, totals + optional validation, nothing saved) |
| Checkout | `app/(store)/checkout/page.js`, `components/store/checkout/CheckoutView.js` |
| Success / track | `app/(store)/order/success/page.js` + `OrderSuccessView.js` (sessionStorage), `app/(store)/track/page.js` + `TrackForm.js` |
| Pages | `faq`, `about`, `contact`, `policies/[slug]`; `components/store/PageHeader.js`, `FaqList.js`, `NotFoundContent.js` |
| Content | `lib/content/faq.js` (`buildFaq`), `lib/content/policies.js` |
| 404 | `app/(store)/not-found.js`, `app/not-found.js` (wraps StoreLayout) |
| Landing | `app/(landing)/layout.js`, `app/(landing)/offer/[slug]/page.js`, `lib/mock/offers.js`, `lib/data/offers.js` |
| Fixes | English digits (`lib/format.js`), `SortSelect.js`, `data-scroll-behavior`, hero image parent `relative` |

## Decisions this phase (D31 to D37)

English digits; no underline + sort dropdown; checkout preview API; not-found pattern; `(landing)`
group; content in `lib/content`; opening animation once per session (D37).

## Known issues / traps

- No order is saved. Success page is a preview; Phase 3 creates orders (re-run `previewCheckout`
  on the server, never trust form totals).
- `/api/*` has no rate limit or Origin check yet (Phase 3, Mongo TTL).
- bKash / Nagad number shown = main phone until the client gives a payment number.
- `/track` only validates the form; real lookup in Phase 3.
- Dev: "caches disabled" log comes from DevTools "Disable cache" / hard reload, not code.
- CLAUDE.md traps 13 (digits), 16 (button `hidden`), 17 (power cut NUL files), 18 (checkout totals).

## Next phase: 1D Polish & preview (exact tasks)

1. Read `node_modules/next/dist/docs/` for metadata, `opengraph-image`, `sitemap`/`robots` before using them.
2. Mobile pass on every page at 360 / 375 / 414; tap targets ≥ 44 px; sticky bar vs drawer vs keyboard on checkout.
3. a11y: contrast of every text pair, focus rings, keyboard through header → drawer → checkout,
   form errors announced (`aria-describedby`, `aria-invalid`), `<dialog>` labelled, skip link.
4. Metadata per page (title template, descriptions in Bangla), OG image (logo + product photo, no
   claims), `robots` noindex on `/styleguide`, `/checkout`, `/order/*`, `/track`.
5. Lighthouse (mobile) on home, product, checkout: fix LCP image (`preload`), CLS, unused JS.
   Run once with the intro playing (fresh session) and once without; the intro must not hurt LCP.
6. Vercel preview deploy (Sifat links the repo; env vars from `.env.example`), share URL with client.
7. esbuild, lint/build on Windows, screenshots, handover.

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

## Needed from the client (when reachable)

Confirm the "Estimated" items in `docs/CONTENT-NEEDED.md` (now incl. hours, returns window, payment
number, offer copy), nutrition values if any, real reviews, watermark-free photos, domain.
