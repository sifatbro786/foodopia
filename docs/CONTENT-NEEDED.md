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
- [x] Loaf 1 lb (454 g), 5 rotis about 200 g (client, 2026-12-09).
- [x] Momo is frozen raw, steamed 15 to 20 minutes (client, 2026-12-09).
- [ ] Momo: weight of 10 pcs (estimate 300 g), filling and wrapper ingredients, a photo. Not answered.
- [x] "Oats Wheat" = oat flour, shown as "ওটসের গুঁড়া" (client, 2026-12-09).
- [x] Oat flour rotis / breads: a little wheat atta is mixed in, oats alone go hard (client, 2026-12-10). Shown in descriptions and ingredients.
- [x] Red rice flour roti: suspended for now, stays hidden (client, 2026-12-09).
- [x] Menu claims not shown ("Low-Carb, High-Protein", "Diabetic-Friendly", "Healthy"): client has no
      papers, plain names stay (client, 2026-12-09).

### Storage, shelf life, scope

- [x] Frozen rotis, kebabs, momo: 3 months in the freezer (client, 2026-12-09).
- [ ] Rotis: made to order with 24 h lead; heat on tawa from frozen.
- [x] Breads: room temperature 2 days / fridge 5 days (client, 2026-12-09).
- [ ] Kebabs: shallow fry or air fry from frozen (how to cook not confirmed).
- [x] Sweets: fridge 5 days (client, 2026-12-09).
- [x] Cookies: 15 days in a jar, 30 days in the fridge (client, 2026-12-09). Shelf life on the page = 15 days.
- [x] Honey & nuts: 30 days room temperature, 6 months in the fridge (client, 2026-12-09).

### Ingredients and allergens

- [x] Cookies: honey and a little sugar. Sweets: made with sugar, as much removed as possible, then diet
      sugar; date jaggery on request. Soya kebab binder: egg white and oat flour (client, 2026-12-09).
- [ ] Rest of the recipes assumed per product (atta + vegetable + salt + water; breads add yeast;
      cookies: oats, atta, butter, jaggery; kebabs: soya or egg with onion, herbs, spices;
      sweets: milk, chhana, sugar substitute; honey with cashew, almond, walnut).
- [ ] Red rice flatbread (hidden) shows no wheat allergen. Confirm if it comes back.

### Delivery (`lib/mock/delivery.js`)

- [x] Dhaka city: ৳100 up to 1 kg, then ৳15 per extra kg (client, 2026-12-08).
- [x] +৳15 per extra kg above 1 kg in every zone (client, 2026-12-08).
- [x] Dhaka suburbs (Savar, Keraniganj, Tongi, Gazipur, Narayanganj): ৳150 up to 1 kg (client, 2026-12-08). 1 to 2 days is still an estimate. Outside Dhaka 2 to 4 days (time still an estimate).
- [x] Roti and loaf weights from the client (2026-12-09). Momo weight still an estimate.
- [x] Outside Dhaka charge: ৳250 by SA Paribahan, their current minimum rate (client, 2026-12-07).
- [x] Outside Dhaka: cookies and honey & nuts only; the rest Dhaka only (client, 2026-12-09). May change
      after their SA Paribahan trial.
- [ ] Dhaka suburbs: non-perishables only? Not answered.
- [x] Order by 9 PM for next-day delivery (client, 2026-12-09).
- [x] Dhaka delivery by their own people, at a time that suits the buyer (client, 2026-12-10). Checkout asks a rough time.
- [ ] Delivery every day incl. Friday: not answered, still an estimate.
- [x] Outside Dhaka: full delivery charge in advance by bKash / Nagad, rest on delivery (client, 2026-12-10).
- [x] Self pickup from Kalshi Road (client, 2026-12-09).

### Copy

- [ ] Sweets name: "ঘরে তৈরি ডায়েট মিষ্টি / Homemade Diet Sweets" (poster's
      "ডায়াবেটিস রোগীদের উপযোগী মিষ্টি" is a health claim and stays off the site).
- [ ] Health note (site.js `healthNote`, footer + under the product grid): standard disclaimer
      that the food is not a medicine and people with a condition should follow their doctor.
- [ ] Kitchen story lines (made after order, hand rolled, half cooked and frozen, ingredients and
      date on every pack).
- [ ] FAQ answers on the homepage (built from the delivery data above).

### Phase 1C pages

- [x] Phone / WhatsApp orders 24 hours (client, 2026-12-09).
- [x] Returns: video call to the page WhatsApp the moment the parcel arrives (client, 2026-12-09).
- [ ] Refund or replacement, refund in 3 to 5 working days, thawed frozen food not returnable: not
      answered, still estimates (`lib/content/policies.js`).
- [ ] Privacy and terms wording (plain-language estimates, not legal review).
- [x] bKash / Nagad: 01915-167044 and 01348-319618, each has bKash and Nagad, both personal; no trade
      licence yet (client, 2026-12-10). Checkout says "Send Money" to either number.
- [ ] Offer page headlines and lines (`lib/mock/offers.js`: spinach roti, oat cookies). No discount shown.
- [ ] About page story (kitchen in Kalshi, made after order) is written from the poster; confirm.

### Phase 1D

- [ ] Share card (`public/images/brand/og-default.jpg`): client OK with the photos and the line
      "ঘরে বানানো রুটি, পাউরুটি, কুকিজ আর কাবাব"?
- [ ] Home "পরিবারের সবার জন্য" section copy (D40). The site does NOT say the food is made for
      diabetes / high blood pressure; it says every product lists ingredients to check against a
      doctor's list. Client OK?
- [x] Domain: **foodopiabd.com** (Sifat, 2026-12-09). Client buys it from their own account. Set
      `NEXT_PUBLIC_SITE_URL=https://foodopiabd.com` and `SITE_INDEXABLE=true` only on the live deploy.

### Phase 2 (owners, reviews, socials)

- [ ] Owner titles: Ayman "শেফ ও প্রতিষ্ঠাতা", Numana "চিকিৎসক ও সহ-উদ্যোক্তা". Not answered; kept, not asked again.
- [x] Numana: no better photo for now; the current one stays (client, 2026-12-09).
- [x] Customers are fine with their names shown (client, 2026-12-09).
- [x] Real reviews: the client adds them (with photos) from the admin dashboard (Phase 6). Samples in
      `lib/mock/reviews.js` disappear on the live site.
- [x] Instagram page is being made, YouTube later: the client will set both links from the admin
      dashboard (Phase 6 settings). Icons show without a link until then.

## Still unknown (not estimated on purpose)

- Nutrition values. Never estimated: a wrong number on a food for diabetics is a real risk.
- Diet tags (diabetic friendly, low carb, high protein, gluten free). Claims need proof.
- Ratings, customer counts, certifications, BFSA / trade licence number. (Reviews: samples only, see Phase 2.)
- Real combo / weekly packs (section hidden until they exist).
- Coffee (Bancoff) and "Diet Food Wraps": left out of the catalogue.
- Photos for oats flatbread, red whole wheat flatbread, soya kebab, sweets, honey jar, momo: the client will send
  good ones later (2026-12-09).

## Asked on 2026-12-09 (second round, kept short on purpose)

Sifat: repeating questions reads as AI. Do **not** re-ask anything marked "not answered" above; those
keep their estimate until the client brings them up. Open questions sent:

- [x] bKash / Nagad number, personal or merchant, trade licence (decides "Send Money" vs "Payment"
      wording and whether a gateway is possible in Phase 4).
- [x] Outside Dhaka: only the delivery charge in advance, or the full amount?
- [x] Dhaka delivery by their own rider or a courier; usual delivery time of day.
- [x] Oat flour rotis / breads: wheat atta mixed in? (allergen note)
- [x] Phone number and email for new-order alerts (Phase 4).

All five answered on 2026-12-10, applied in D51. Open from it: the public email (site shows
foodopia.an@gmail.com, alerts go to foodopiabd@gmail.com); Sifat to decide whether the site switches.
