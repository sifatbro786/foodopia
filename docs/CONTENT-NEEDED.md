# Content needed from the client

Everything the site shows as `[PLACEHOLDER: ...]` traces back to a line here.
When the client answers, update the data, then tick the line with the date.

## Contact and identity

- [ ] Primary phone / WhatsApp: the Facebook page says **01348-319618**, the "Diet Food Wraps" ad says **01355-236629**. Which is primary, and is the second one active? (`lib/config/site.js` uses 01348-319618 for now.)
- [ ] Shop hours / order hours.
- [ ] Original logo file (AI / PDF / SVG from the designer, or PNG with transparency at 1000 px+). The current transparent badge is derived from a white-background PNG.
- [ ] Domain name.
- [ ] Trade licence / BFSA registration number to display (if any).
- [ ] Curbside pickup from Mirpur (page lists it): offer it at checkout, yes / no?

## Catalogue (per product)

- [ ] Final product list with BN + EN names. Current mock list (16) is from the "Healthy Food Collection" poster, with bread and flatbread split where the poster says "Flatbread & Bread".
- [ ] Pack sizes (pcs / grams), weights, prices for every product.
- [ ] Ingredients, allergens (wheat, egg, soy, nuts, milk...), shelf life.
- [ ] Storage: frozen / chilled / room temperature, and heating steps.
- [ ] Made to order or kept in stock? Lead time in hours if made to order.
- [ ] Which products can go by courier outside Dhaka, which are Dhaka only.
- [ ] Nutrition values only if they can stand behind them (lab or calculated with a source).
- [ ] Which tags are true per product: diabetic friendly, low sugar / no added sugar, high protein (with numbers), low carb, gluten free. Note: whole wheat products cannot be gluten free.
- [ ] Sweets: approved product name. The poster calls them "ডায়াবেটিস রোগীদের উপযোগী মিষ্টি", which is a health claim; the mock uses "ঘরে তৈরি মিষ্টি / Homemade Sweets" until approved. What are they made with?
- [ ] Red loaf photos (`bread-red-loaf-01/02`) and red flatbread stack (`roti-red-stack`): beetroot, red whole wheat or red rice?
- [ ] Bancoff coffee beans: sell on the site, yes / no?
- [ ] "Diet Food Wraps": a product, yes / no? Details if yes.
- [ ] "Frozen roti" (seen on a sticker in an ad): which rotis are sold frozen?
- [ ] Real photos without watermark, or permission to shoot. Missing entirely: oats flatbread, red whole wheat flatbread, soya kebab, sweets, honey & nuts (their own jar).
- [ ] Real combo / weekly packs, if any.

## Delivery and payment

- [ ] Delivery areas inside Dhaka, charges, delivery days, order cutoff time.
- [ ] Courier outside Dhaka: which courier, charge, which products allowed.
- [ ] Payment methods: COD, bKash merchant / personal, SSLCommerz account?
- [ ] Advance delivery charge for outside Dhaka orders (common anti fake order rule): yes / no?

## Policies and copy

- [ ] Approved health wording (we may not write treat / cure / control claims). Suggested line for review: "কোনো অসুখ থাকলে খাবার বাছাইয়ে আপনার ডাক্তারের পরামর্শ মেনে চলুন।"
- [ ] Return / refund policy for fresh and frozen food: damaged or wrong item only, reported within how many hours, with a photo?
- [ ] About text in the owner's words: who cooks, since when, where.
- [ ] Real customer reviews with permission (else the reviews section stays hidden).
