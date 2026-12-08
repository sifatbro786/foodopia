# Assets

Every image in the repo or hotlinked by the site is listed here. Keep it current:
when an image is added, renamed, replaced or removed, update this file in the same commit.

Labels:
- **real**: the client's own photo of their product (most carry the Foodopia logo watermark).
- **ai**: AI styled product shot supplied by the client. Usable as a placeholder only. Replace with a real photo before launch if the client can shoot one.
- **ad**: Facebook ad creative with baked-in text. Never use as a product image. May be used inside `/offer/[slug]` ad landing pages only if the client asks.
- **stock**: Unsplash ingredient or mood shot. Never presented as a Foodopia product or a real customer.

## Brand

| File | Source | Notes |
|---|---|---|
| `public/images/brand/logo-original.png` | client (`public/logo.png`) | 589x425, RGBA but fully opaque white background. Do not use on coloured backgrounds. |
| `public/images/brand/logo-badge.png` | derived from the PNG in Phase 0 | Transparent, trimmed to 494x424. Flood-filled background removal, soft edge. **Stopgap.** The source crops the top of the gingham ring, so a few edge squares are missing; fine on `paper`, visible on dark backgrounds. Use only on light backgrounds until the original logo file arrives. |
| `design-src/logo-autotrace.svg` | client (`public/logo.svg`) | VTracer auto-trace, 128 KB, includes a background rect. Not a real vector. Kept out of `public/` so it is never served. |

| `public/images/brand/og-default.jpg` | built in Phase 1D from `design-src/og-default.html` | 1200x630 share card (Facebook, WhatsApp, Messenger). Client's real photos only (red roti stack, spinach roti, oat cookies cropped past the watermark), logo badge, Bangla line, no prices / claims / phone. Rebuild from the HTML if the logo or photos change. |
| `design-src/og-default.html` | Phase 1D | Source of the share card. Needs `@fontsource/alkatra` + `@fontsource/hind-siliguri` under `design-src/fonts` to render; not served. |

A transparent logo **is** needed (header sits on cream paper, footer on `paper-deep`). Asked in `CONTENT-NEEDED.md`: original logo file (AI / PDF / SVG made in a design tool, or a PNG with transparency at 1000 px+).

## Product photos: old name to new name

| Old file (`public/`) | New file | Label | What it shows |
|---|---|---|---|
| `473179092_623323930113609_…_n.jpg` | `images/products/bread-red-loaf-01.jpg` | real | Sliced red loaf on white. Likely beetroot, **confirm** (could be red whole wheat). |
| `923397406_1177708984782830_…_n.jpg` | `images/products/bread-red-loaf-02.jpg` | real | Sliced red loaf, darker. Same question as above. |
| `473347479_623323916780277_…_n.jpg` | `images/products/bread-mixed-sliced.jpg` | real | Several breads sliced together. |
| `474437701_627152696397399_…_n.jpg` | `images/products/oat-cookies-01.jpg` | real | Oat cookies close up. |
| `929523514_1178740948012967_…_n.jpg` | `images/products/oat-cookies-02.jpg` | real | Same shot as 01 (re-upload). Keep one later. |
| `923922955_1178740988012963_…_n.jpg` | `images/products/roti-plain-stack.jpg` | real | Light flatbreads on gingham cloth. Flour type unconfirmed. |
| `924869370_1177708938116168_…_n.jpg` | `images/products/roti-red-stack.jpg` | real | Stack of red flatbreads. Beetroot or red rice, **confirm**. |
| `928268778_1181209021099493_…_n.jpg` | `images/products/roti-spinach.jpg` | real | Spinach flatbread on a steel plate. |
| `924772541_1178740878012974_…_n.jpg` | `images/products/bread-oats-ai.jpg` | ai | Oats bread loaf. |
| `925949469_1179848584568870_…_n.jpg` | `images/products/bread-spinach-ai.jpg` | ai | Spinach bread loaf. |
| `927286421_1182050184348710_…_n.jpg` | `images/products/roti-red-rice-ai.jpg` | ai | Red rice flatbread stack. |
| `927870495_1181212927765769_…_n.jpg` | `images/products/bread-whole-wheat-ai.jpg` | ai | Whole wheat loaf. |
| `928943737_1180983291122066_…_n.jpg` | `images/products/roti-whole-wheat-ai.jpg` | ai | Whole wheat roti stack. |
| `933307740_1185092407377821_…_n.jpg` | `images/products/kebab-egg-ai.jpg` | ai | Egg kebab plate. |

## Ad creatives and other client images

| Old file | New file | Label | Notes |
|---|---|---|---|
| `913798567_1174380475115681_…_n.jpg` | `images/ads/diet-wraps.jpg` | ad | "Diet Food Wraps" ad, shows 01355-236629 and gluten free / low carb claims. Product unconfirmed. |
| `926127714_1176586484895080_…_n.jpg` | `images/ads/collection-poster.jpg` | ad | "Healthy Food Collection" poster. Source of the product list. Shows 01348-319618. |
| `934143619_1186100780610317_…_n.jpg` | `images/ads/honey-nuts.jpg` | ad | Honey & nuts ad with baked-in title. |
| `938189153_1188636680356727_…_n.jpg` | `images/ads/ai-family-frozen-roti.jpg` | ad (ai people) | AI mother and child with frozen roti. **Never present as real customers or the owner.** |
| `473273388_623385273440808_…_n.jpg` | `images/unconfirmed/coffee-bancoff-light.jpg` | real | Bancoff Arabica coffee bag. Not in the catalogue until the client confirms. |
| `473599348_623385226774146_…_n.jpg` | `images/unconfirmed/coffee-bancoff-dark.jpg` | real | Second Bancoff bag. Same. |

## Products with no photo yet

Photo per mock product (`lib/mock/products.js`). "tile" = the designed "ছবি আসছে" placeholder, no image.

| Product | Image now | Confidence |
|---|---|---|
| Beetroot bread | `bread-red-loaf-01.jpg` (real) | decided by look (pinker loaf) |
| Beetroot flatbread | `roti-red-stack.jpg` (real) | decided by look |
| Spinach bread | `bread-spinach-ai.jpg` (ai) | matches |
| Spinach flatbread | `roti-spinach.jpg` (real) | matches |
| Oats bread | `bread-oats-ai.jpg` (ai) | matches |
| Oats flatbread | tile | no photo |
| Red whole wheat bread | `bread-red-loaf-02.jpg` (real) | decided by look (darker loaf) |
| Red whole wheat flatbread | tile | no photo |
| Classic whole wheat bread | `bread-whole-wheat-ai.jpg` (ai) | matches |
| Classic whole wheat flatbread | `roti-whole-wheat-ai.jpg` (ai) | matches. `roti-plain-stack.jpg` may also be this, confirm |
| Red rice flour flatbread | `roti-red-rice-ai.jpg` (ai) | matches |
| Oat cookies | `oat-cookies-01.jpg` (real) | matches |
| Soya chunks kebab | tile | no photo |
| Egg kebab | `kebab-egg-ai.jpg` (ai) | matches |
| Sweets | tile | no photo. A stock photo of someone else's sweets would misrepresent the product. |
| Honey & nuts | Unsplash honey jar (stock) | ingredient shot, not their jar |

## Unsplash (hotlinked, `images.unsplash.com` allowed in `next.config.mjs`)

URLs are stored without query params. `lib/images.js imageSource()` adds `?w=&q=75&auto=format&fit=crop` and marks them `unoptimized` (the Next optimizer timed out fetching Unsplash, DECISIONS D14).

| Used for | URL | Photographer | Photo page |
|---|---|---|---|
| Honey & nuts product placeholder | `https://images.unsplash.com/photo-1548365329-c628c7005461` | Christina Branco (@starvingartistfoodphotography) | https://unsplash.com/photos/G_xYDS6UuXo |
| Styleguide imagery sample (ingredient shot) | `https://images.unsplash.com/photo-1543158181-1274e5362710` | Maksim Shutov (@maksimshutov) | https://unsplash.com/photos/pUa1On18Jno |

Both are under the free Unsplash License (not Unsplash+). Both verified rendering in the browser (Phase 1A).

## Homepage usage (Phase 1A, after redesign)

- Hero grid: `roti-spinach.jpg` (real), `bread-red-loaf-01.jpg` (real), `oat-cookies-01.jpg` (real), `kebab-egg-ai.jpg` (ai).
- How we make it: `bread-mixed-sliced.jpg`, `roti-red-stack.jpg`, `oat-cookies-01.jpg` (all real).
- All icons and background patterns are hand-written SVG in `components/ui/FoodIcons.js` (no third-party assets).

## Team (owners)

| File | Source | Notes |
|---|---|---|
| `public/images/team/ayman.jpg` | client (`public/Ayman.jpeg`, 2026-12-08) | 960x1200, 4:5 crop of the original, chef's uniform in a kitchen. Original kept in `design-src/team/ayman-original.jpeg`. |
| `public/images/team/numana.jpg` | client (`public/Numana Koel.jpeg`, 2026-12-08) | 688x860 crop. The original shows her employer's medical form on the desk; the crop stops above its printed name. Original in `design-src/team/numana-original.jpeg`. Ask for a higher resolution portrait. |
