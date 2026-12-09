# Content needed from the client

The client cannot be reached for now. On 2026-12-07 Sifat asked for industry-standard values
in place of placeholders. So the site shows **estimates**, listed below. Each must be
confirmed or corrected before launch (Phase 2). Tick a line with the date when confirmed.

Benchmarks used (Dec 2026): branded frozen atta roti 20 pcs / 1200 g ≈ ৳220 and homemade
10 pcs ≈ ৳100; brown / multigrain loaves ৳100 to ৳200+ (300 g brown ≈ ৳149); Dhaka courier
rate cards: same city ৳70, suburbs ৳110, rest of Bangladesh ৳130 (up to 1 kg).
Foodopia is priced as a premium homemade, specialty-flour product, above branded roti.

## Decided by Sifat (no client input needed)

- [x] Primary phone / WhatsApp: **01348-319618** (first listed). 01355-236629 is not used.
- [x] Payments: **Cash on delivery, bKash, Nagad**. Merchant accounts unknown, so online payment
      will be "send money + TrxID" until a gateway exists (Phase 4).
- [x] Logo: use the current PNG (transparent badge derived from it). No original file expected.
- [x] Red loaf / roti photos: decided by look. `bread-red-loaf-01` (pinker) = beetroot bread,
      `bread-red-loaf-02` (darker) = red whole wheat bread, `roti-red-stack` = beetroot roti.

## Estimated, confirm before launch

### Prices and packs (`lib/mock/products.js`)

- [x] Prices and packs from the client's menu (2026-12-09, D48): rotis 5 pcs, breads 1 loaf,
      beetroot / spinach in classic, red and oats wheat, momo 10 pcs, cookies 200 g (7 pcs),
      kebabs 420 g (6 pcs), honey & nuts 250 g, sweets 250 g.
- [ ] Weight of one loaf (estimate 400 g) and of a 5-roti pack (estimate 300 g): they set the delivery charge.
- [ ] Momo: weight of 10 pcs (estimate 300 g), filling and wrapper ingredients, frozen or fresh, how to cook, a photo.
- [ ] "Oats Wheat" is oats mixed with wheat flour? Shown as "ওটস মেশানো আটা".
- [ ] Red rice flour roti is not on the menu. Hidden. Still sold?
- [ ] Menu claims not shown: "Low-Carb, High-Protein" egg kebab, "Diabetic-Friendly" sweets, "Healthy" cookies.
      They need lab values / proof; the site uses plain names.

### Storage, shelf life, scope

- [ ] Rotis: frozen, 30 days, Dhaka only, made to order (24 h lead). Heat on tawa from frozen.
- [ ] Breads: room temperature 2 days / fridge 5 days, Dhaka only, made to order.
- [ ] Kebabs: frozen, 30 days, Dhaka only, made to order. Shallow fry or air fry from frozen.
- [ ] Sweets: chilled, 5 days, Dhaka only, made to order.
- [ ] Cookies: room temperature, 30 days, nationwide, from stock.
- [ ] Honey & nuts: room temperature, 180 days, nationwide, from stock.

### Ingredients and allergens

- [ ] Typical recipes assumed per product (atta + vegetable + salt + water; breads add yeast;
      cookies: oats, atta, butter, jaggery; kebabs: soya or egg with onion, herbs, spices;
      sweets: milk, chhana, sugar substitute; honey with cashew, almond, walnut).
- [ ] Red rice flatbread shows no wheat allergen. Confirm no wheat is added.

### Delivery (`lib/mock/delivery.js`)

- [x] Dhaka city: ৳100 up to 1 kg, then ৳15 per extra kg (client, 2026-12-08).
- [x] +৳15 per extra kg above 1 kg in every zone (client, 2026-12-08).
- [x] Dhaka suburbs (Savar, Keraniganj, Tongi, Gazipur, Narayanganj): ৳150 up to 1 kg (client, 2026-12-08). 1 to 2 days is still an estimate. Outside Dhaka 2 to 4 days (time still an estimate).
- [ ] Pack weights (`weightGrams` per variant) now set the Dhaka delivery charge; they are estimates.
- [x] Outside Dhaka charge: ৳250 by SA Paribahan, their current minimum rate (client, 2026-12-07).
- [ ] Perishables (roti, bread, kebab, sweets) Dhaka city only. Suburbs get non-perishables only.
- [ ] Order cutoff 8 PM for next-day delivery; delivery 10 AM to 8 PM, every day incl. Friday.
- [ ] Outside Dhaka: delivery charge paid in advance by bKash / Nagad.
- [ ] Self pickup from Kalshi Road, call first.

### Copy

- [ ] Sweets name: "ঘরে তৈরি ডায়েট মিষ্টি / Homemade Diet Sweets" (poster's
      "ডায়াবেটিস রোগীদের উপযোগী মিষ্টি" is a health claim and stays off the site).
- [ ] Health note (site.js `healthNote`, footer + under the product grid): standard disclaimer
      that the food is not a medicine and people with a condition should follow their doctor.
- [ ] Kitchen story lines (made after order, hand rolled, half cooked and frozen, ingredients and
      date on every pack).
- [ ] FAQ answers on the homepage (built from the delivery data above).

### Phase 1C pages

- [ ] Order line hours: every day 9 AM to 9 PM (`site.js` `hours`).
- [ ] Returns: report a problem within 24 hours with photos; refund or replacement; frozen food not
      returnable once thawed by the customer (`lib/content/policies.js`).
- [ ] Privacy and terms wording (plain-language estimates, not legal review).
- [ ] bKash / Nagad personal or merchant number for "send money + TrxID" (checkout shows the main phone for now).
- [ ] Offer page headlines and lines (`lib/mock/offers.js`: spinach roti, oat cookies). No discount shown.
- [ ] About page story (kitchen in Kalshi, made after order) is written from the poster; confirm.

### Phase 1D

- [ ] Share card (`public/images/brand/og-default.jpg`): client OK with the photos and the line
      "ঘরে বানানো রুটি, পাউরুটি, কুকিজ আর কাবাব"?
- [ ] Home "পরিবারের সবার জন্য" section copy (D40). The site does NOT say the food is made for
      diabetes / high blood pressure; it says every product lists ingredients to check against a
      doctor's list. Client OK?
- [ ] Domain name (needed for `NEXT_PUBLIC_SITE_URL`, canonicals and sitemap before launch).

### Phase 2 (owners, reviews, socials)

- [ ] Owner titles on the site: Ayman "শেফ ও প্রতিষ্ঠাতা", Numana "চিকিৎসক ও সহ-উদ্যোক্তা". English spellings "Ayman", "Numana" (file said "Numana Koel": full name wanted?).
- [ ] Numana: OK to show her photo at the chamber? A sharper portrait would help (current crop is 688 px wide).
- [ ] Real reviews: customer name (or first name only), area, product, text, photo, and the customer's OK to publish. Samples in `lib/mock/reviews.js` disappear on the live site.
- [ ] Instagram and YouTube page URLs (`SITE.socials`; icons show without a link until then).

## Still unknown (not estimated on purpose)

- Nutrition values. Never estimated: a wrong number on a food for diabetics is a real risk.
- Diet tags (diabetic friendly, low carb, high protein, gluten free). Claims need proof.
- Ratings, customer counts, certifications, BFSA / trade licence number. (Reviews: samples only, see Phase 2.)
- Real combo / weekly packs (section hidden until they exist).
- Domain name.
- Coffee (Bancoff) and "Diet Food Wraps": left out of the catalogue.
- Watermark-free photos; missing photos for oats flatbread, red whole wheat flatbread, soya kebab, sweets, the client's own honey jar.
