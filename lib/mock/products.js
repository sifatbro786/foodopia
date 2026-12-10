// Mock products, shaped like future Product documents (DECISIONS D6, D12, D48).
// Only lib/data/* may import this file.
//
// PRICES AND PACKS: the client's "Menu & Price List" (2026-12-09). Rotis come in packs of 5,
// beetroot and spinach rotis / breads in three flours, momo is new, red rice roti is not on the
// menu (hidden until the client says otherwise).
// CLIENT ANSWERS (2026-12-09, D50): loaf 1 lb (454 g), 5 rotis ~200 g, "Oats Wheat" = oat flour,
// frozen items keep 3 months, cookie / honey shelf life, cookie and sweet sweeteners, soya kebab
// binder, momo frozen raw and steamed. STILL ESTIMATES (docs/CONTENT-NEEDED.md): momo weight and
// filling, the rest of each ingredient list.
// Never invented: nutrition values, diet tags, ratings, certifications. The menu's
// "Low-Carb, High-Protein" and "Diabetic-Friendly" are claims and stay off (D48).

const CREATED = "2026-12-07T00:00:00.000Z";

const CAT = {
    bread: "6750c0000000000000000001",
    roti: "6750c0000000000000000002",
    cookies: "6750c0000000000000000003",
    kebab: "6750c0000000000000000004",
    sweets: "6750c0000000000000000005",
    honeyNuts: "6750c0000000000000000006",
    momo: "6750c0000000000000000007",
};

// Shared facts per product family, so a change of policy is one edit.
const FROZEN_ROTI = {
    storage: "frozen",
    shelfLifeDays: 90, // client: 3 months in the freezer
    deliveryScope: "dhaka_only",
    inventoryMode: "made_to_order",
    leadTimeHours: 24,
    allergens: ["গম (গ্লুটেন)"],
    heatingInstructions: {
        bn: "ফ্রিজ থেকে বের করে সরাসরি গরম তাওয়ায় দিন। দুই পাশে 30 থেকে 40 সেকেন্ড করে সেঁকুন, ফুলে উঠলেই হয়ে গেছে। তেল লাগে না।",
        en: "Straight from the freezer onto a hot tawa, 30 to 40 seconds each side until it puffs. No oil needed.",
    },
};

const FRESH_BREAD = {
    storage: "ambient",
    shelfLifeDays: 2,
    deliveryScope: "dhaka_only",
    inventoryMode: "made_to_order",
    leadTimeHours: 24,
    allergens: ["গম (গ্লুটেন)"],
    heatingInstructions: {
        bn: "ঘরের তাপমাত্রায় 2 দিন, ফ্রিজে 5 দিন ভালো থাকে। খাওয়ার আগে টোস্টার বা তাওয়ায় হালকা সেঁকে নিন।",
        en: "Keeps 2 days at room temperature, 5 days in the fridge. Toast lightly before eating.",
    },
};

const FROZEN_KEBAB = {
    storage: "frozen",
    shelfLifeDays: 90, // client: 3 months in the freezer
    deliveryScope: "dhaka_only",
    inventoryMode: "made_to_order",
    leadTimeHours: 24,
    heatingInstructions: {
        bn: "ফ্রোজেন অবস্থাতেই অল্প তেলে মাঝারি আঁচে প্রতি পাশে 3 থেকে 4 মিনিট ভাজুন। এয়ার ফ্রায়ারে 180 ডিগ্রিতে 10 থেকে 12 মিনিট।",
        en: "Shallow fry from frozen on medium heat, 3 to 4 minutes per side. Air fryer: 180°C for 10 to 12 minutes.",
    },
};

// Variant option = the choice the buyer makes on the product page (flour, momo wrapper).
// Classic comes first: it is the cheapest, so the card's "থেকে" price is right.
const FLOUR_OPTION = { bn: "আটা", en: "Flour" };
const FLOUR = {
    classic: { bn: "সাধারণ আটা", en: "Classic Wheat" },
    red: { bn: "লাল আটা", en: "Red Wheat" },
    // Client: "Oats Wheat" on the menu means oat flour.
    oats: { bn: "ওটসের গুঁড়া", en: "Oat flour" },
};

// Client: a loaf is 1 pound (454 g), 5 rotis about 200 g. Weight drives the delivery charge (D44).
const ROTI_PACK = { pack: { bn: "5 পিস", en: "5 pcs" }, pcs: 5, weightGrams: 200 };
const LOAF_PACK = { pack: { bn: "1টি পাউরুটি (1 পাউন্ড)", en: "1 loaf (1 lb)" }, pcs: 1, weightGrams: 454 };

const ROTI5 = (price) => [{ ...ROTI_PACK, price }];
const LOAF = (price) => [{ ...LOAF_PACK, price }];
const byFlour = (base, { classic, red, oats }) => [
    { ...base, option: FLOUR.classic, price: classic },
    { ...base, option: FLOUR.red, price: red },
    { ...base, option: FLOUR.oats, price: oats },
];

// Builds a full document so every mock product has exactly the same keys.
// n is a stable sequence number used for _id, variant _id and sku.
function product({
    n,
    slug,
    sku,
    category,
    name,
    description,
    ingredients = [],
    allergens = [],
    storage = null,
    shelfLifeDays = null,
    heatingInstructions = null,
    deliveryScope = null,
    inventoryMode = null,
    leadTimeHours = null,
    images = [],
    optionName = null,
    packs = [],
    isFeatured = false,
    isActive = true,
    sortOrder = n,
}) {
    const seq = String(n).padStart(2, "0");
    return {
        _id: `6750a00000000000000000${seq}`,
        slug,
        name,
        category,
        description,
        ingredients,
        allergens,
        nutrition: null, // only real values from the client, never estimated
        dietTags: [], // only client confirmed tags
        storage, // "frozen" | "chilled" | "ambient"
        shelfLifeDays,
        heatingInstructions, // { bn, en }
        deliveryScope, // "dhaka_only" | "nationwide"
        inventoryMode, // "stock" | "made_to_order"
        leadTimeHours,
        images,
        // What the variants differ by, when they carry an `option` ("আটা বাছুন"). Null = packs only.
        optionName,
        // Each variant has its own _id and sku: cart lines and stock movements reference the
        // variant id, never the label. `label` is the full text for cart, checkout and WhatsApp.
        variants: packs.map((p, i) => ({
            _id: `6750b0000000000000000${seq}${i}`,
            sku: `FDP-${sku}-${String(i + 1).padStart(2, "0")}`,
            option: p.option || null,
            pack: p.pack,
            label: p.option ? { bn: `${p.option.bn}, ${p.pack.bn}`, en: `${p.option.en}, ${p.pack.en}` } : p.pack,
            pcs: p.pcs,
            weightGrams: p.weightGrams,
            price: p.price,
            compareAtPrice: null,
            stock: null, // made to order items do not track stock
            isDefault: i === 0,
        })),
        isActive,
        isFeatured,
        sortOrder,
        createdAt: CREATED,
        updatedAt: CREATED,
    };
}

const IMG = "/images/products";
// Client 2026-12-10: the oat option has a little wheat atta too (oats alone make it hard).
const FLOUR_INGREDIENT = "সাধারণ আটা, লাল আটা বা ওটসের গুঁড়া (যেটা বাছবেন; ওটসেরটায় অল্প গমের আটা থাকে)";

export const products = [
    product({
        n: 1,
        slug: "beetroot-bread",
        sku: "BEET-BRD",
        category: CAT.bread,
        name: { bn: "বিটরুটের পাউরুটি", en: "Beetroot Bread" },
        description: {
            bn: "আটার সাথে বিটরুট মিশিয়ে বানানো নরম পাউরুটি। রংটা পুরোটাই বিটরুটের। সাধারণ আটা, লাল আটা বা ওটসের গুঁড়ায় পাবেন।",
            en: "Soft loaf made with beetroot. The colour comes from the beetroot. In classic, red wheat or oat flour.",
        },
        ingredients: [FLOUR_INGREDIENT, "বিটরুট", "ইস্ট", "লবণ", "পানি"],
        ...FRESH_BREAD,
        images: [`${IMG}/bread-red-loaf-01.jpg`],
        optionName: FLOUR_OPTION,
        packs: byFlour(LOAF_PACK, { classic: 350, red: 400, oats: 400 }),
        isFeatured: true,
    }),
    product({
        n: 2,
        slug: "beetroot-flatbread",
        sku: "BEET-RTI",
        category: CAT.roti,
        name: { bn: "বিটরুটের রুটি", en: "Beetroot Flatbread" },
        description: {
            bn: "বিটরুট বেটে আটার সাথে মেখে হাতে বেলা রুটি। হালকা সেঁকে ফ্রোজেন করা, বাসায় শুধু তাওয়ায় গরম করবেন।",
            en: "Hand-rolled flatbread with beetroot. Half cooked and frozen, finish it on a tawa.",
        },
        ingredients: [FLOUR_INGREDIENT, "বিটরুট", "লবণ", "পানি"],
        ...FROZEN_ROTI,
        images: [`${IMG}/roti-red-stack.jpg`],
        optionName: FLOUR_OPTION,
        packs: byFlour(ROTI_PACK, { classic: 150, red: 175, oats: 175 }),
    }),
    product({
        n: 3,
        slug: "spinach-bread",
        sku: "SPIN-BRD",
        category: CAT.bread,
        name: { bn: "পালংশাকের পাউরুটি", en: "Spinach Bread" },
        description: {
            bn: "পালংশাক বেটে আটার সাথে মেখে বানানো পাউরুটি। সবুজ রংটা শাকের। সাধারণ আটা, লাল আটা বা ওটসের গুঁড়ায় পাবেন।",
            en: "Loaf made with blended spinach. The green is from the spinach. In classic, red wheat or oat flour.",
        },
        ingredients: [FLOUR_INGREDIENT, "পালংশাক", "ইস্ট", "লবণ", "পানি"],
        ...FRESH_BREAD,
        images: [`${IMG}/bread-spinach-ai.jpg`],
        optionName: FLOUR_OPTION,
        packs: byFlour(LOAF_PACK, { classic: 320, red: 370, oats: 390 }),
        isFeatured: true,
    }),
    product({
        n: 4,
        slug: "spinach-flatbread",
        sku: "SPIN-RTI",
        category: CAT.roti,
        name: { bn: "পালংশাকের রুটি", en: "Spinach Flatbread" },
        description: {
            bn: "পালংশাক বেটে আটার সাথে মেখে হাতে বেলা রুটি। হালকা সেঁকে ফ্রোজেন করা, সকালের নাস্তায় দুই মিনিটে তৈরি।",
            en: "Hand-rolled flatbread with spinach. Half cooked and frozen, ready on the tawa in two minutes.",
        },
        ingredients: [FLOUR_INGREDIENT, "পালংশাক", "লবণ", "পানি"],
        ...FROZEN_ROTI,
        images: [`${IMG}/roti-spinach.jpg`],
        optionName: FLOUR_OPTION,
        packs: byFlour(ROTI_PACK, { classic: 125, red: 150, oats: 150 }),
        isFeatured: true,
    }),
    product({
        n: 5,
        slug: "oats-bread",
        sku: "OATS-BRD",
        category: CAT.bread,
        name: { bn: "ওটসের পাউরুটি", en: "Oats Bread" },
        description: {
            bn: "ওটসের গুঁড়ার সাথে অল্প গমের আটা মিশিয়ে বানানো পাউরুটি, উপরে ওটস ছড়ানো। শুধু ওটসে পাউরুটি শক্ত হয়ে যায়, তাই আটা দিই।",
            en: "Oat flour loaf with a little wheat atta and an oat topping. Oats alone make it hard.",
        },
        ingredients: ["ওটসের গুঁড়া", "গমের আটা", "ইস্ট", "লবণ", "পানি"],
        ...FRESH_BREAD,
        images: [`${IMG}/bread-oats-ai.jpg`],
        packs: LOAF(380),
    }),
    product({
        n: 6,
        slug: "oats-flatbread",
        sku: "OATS-RTI",
        category: CAT.roti,
        name: { bn: "ওটসের রুটি", en: "Oats Flatbread" },
        description: {
            bn: "ওটসের গুঁড়ার সাথে অল্প গমের আটা মিশিয়ে হাতে বেলা রুটি, যাতে নরম থাকে। হালকা সেঁকে ফ্রোজেন করা।",
            en: "Hand-rolled oat flour flatbread with a little wheat atta to keep it soft. Half cooked and frozen.",
        },
        ingredients: ["ওটসের গুঁড়া", "গমের আটা", "লবণ", "পানি"],
        ...FROZEN_ROTI,
        packs: ROTI5(125),
    }),
    product({
        n: 7,
        slug: "red-whole-wheat-bread",
        sku: "RWW-BRD",
        category: CAT.bread,
        name: { bn: "লাল গমের আটার পাউরুটি", en: "Red Whole Wheat Bread" },
        description: {
            bn: "লাল গমের লাল আটা দিয়ে বানানো ঘন পাউরুটি।",
            en: "Dense loaf made with red whole wheat flour.",
        },
        ingredients: ["লাল গমের আটা", "ইস্ট", "লবণ", "পানি"],
        ...FRESH_BREAD,
        images: [`${IMG}/bread-red-loaf-02.jpg`],
        packs: LOAF(280),
    }),
    product({
        n: 8,
        slug: "red-whole-wheat-flatbread",
        sku: "RWW-RTI",
        category: CAT.roti,
        name: { bn: "লাল গমের আটার রুটি", en: "Red Whole Wheat Flatbread" },
        description: {
            bn: "লাল আটায় হাতে বেলা রুটি। হালকা সেঁকে ফ্রোজেন করা।",
            en: "Hand-rolled red whole wheat flatbread. Half cooked and frozen.",
        },
        ingredients: ["লাল গমের আটা", "লবণ", "পানি"],
        ...FROZEN_ROTI,
        packs: ROTI5(110),
    }),
    product({
        n: 9,
        slug: "whole-wheat-bread",
        sku: "WW-BRD",
        category: CAT.bread,
        name: { bn: "সাধারণ গমের আটার পাউরুটি", en: "Classic Whole Wheat Bread" },
        description: {
            bn: "রোজকার নাস্তার জন্য আটার পাউরুটি।",
            en: "Everyday whole wheat loaf.",
        },
        ingredients: ["গমের আটা", "ইস্ট", "লবণ", "পানি"],
        ...FRESH_BREAD,
        images: [`${IMG}/bread-whole-wheat-ai.jpg`],
        packs: LOAF(250),
    }),
    product({
        n: 10,
        slug: "whole-wheat-flatbread",
        sku: "WW-RTI",
        category: CAT.roti,
        name: { bn: "সাধারণ গমের আটার রুটি", en: "Classic Whole Wheat Flatbread" },
        description: {
            bn: "বাসার মতো আটার রুটি, হাতে বেলা। হালকা সেঁকে ফ্রোজেন করা।",
            en: "Home-style whole wheat roti, hand rolled. Half cooked and frozen.",
        },
        ingredients: ["গমের আটা", "লবণ", "পানি"],
        ...FROZEN_ROTI,
        images: [`${IMG}/roti-whole-wheat-ai.jpg`],
        packs: ROTI5(100),
    }),
    product({
        n: 11,
        slug: "red-rice-flatbread",
        sku: "RRICE-RTI",
        category: CAT.roti,
        name: { bn: "লাল চালের আটার রুটি", en: "Red Rice Flour Flatbread" },
        description: {
            bn: "লাল চালের আটায় বানানো নরম রুটি। হালকা সেঁকে ফ্রোজেন করা।",
            en: "Soft flatbread made with red rice flour. Half cooked and frozen.",
        },
        ingredients: ["লাল চালের আটা", "লবণ", "পানি"],
        ...FROZEN_ROTI,
        // Rice flour has no wheat; confirm the recipe has no wheat added before saying so.
        allergens: [],
        images: [`${IMG}/roti-red-rice-ai.jpg`],
        // Client 2026-12-09: suspended for now. Hidden, no price, until they bring it back.
        packs: ROTI5(null),
        isActive: false,
    }),
    product({
        n: 12,
        slug: "oat-cookies",
        sku: "OAT-CKY",
        category: CAT.cookies,
        // Menu says "Healthy Oat Cookies"; "healthy" is a claim, the name stays plain.
        name: { bn: "ওটস কুকিজ", en: "Oat Cookies" },
        description: {
            bn: "ওটস আর আটায় বেক করা মচমচে কুকিজ। চায়ের সাথে বা অফিসের ব্যাগে।",
            en: "Crunchy baked cookies with oats and wheat. For tea or the office bag.",
        },
        ingredients: ["ওটস", "গমের আটা", "মাখন", "মধু", "সামান্য চিনি", "বেকিং পাউডার"], // client: honey + a little sugar
        allergens: ["গম (গ্লুটেন)", "দুধ (মাখন)"],
        storage: "ambient",
        shelfLifeDays: 15, // client: 15 days in a jar, 30 in the fridge
        heatingInstructions: {
            bn: "এয়ারটাইট বয়ামে 15 দিন ভালো থাকে, ফ্রিজে রাখলে 30 দিন।",
            en: "Keeps 15 days in an airtight jar, 30 days in the fridge.",
        },
        deliveryScope: "nationwide",
        inventoryMode: "stock",
        images: [`${IMG}/oat-cookies-01.jpg`, `${IMG}/oat-cookies-02.jpg`],
        // Menu: 200 g = 7 cookies of 30 g.
        packs: [{ pack: { bn: "200 গ্রাম (7 পিস)", en: "200 g (7 pcs)" }, pcs: 7, weightGrams: 200, price: 250 }],
        isFeatured: true,
    }),
    product({
        n: 13,
        slug: "soya-kebab",
        sku: "SOYA-KBB",
        category: CAT.kebab,
        name: { bn: "সয়া বড়ির কাবাব", en: "Soya Chunks Kebab" },
        description: {
            bn: "সয়া বড়ি, সবজি আর মসলায় বানানো কাবাব। ফ্রোজেন, শুধু ভেজে নিন।",
            en: "Kebab made with soya chunks, vegetables and spices. Frozen, just fry.",
        },
        // Client: egg white and oat flour bind it (no besan).
        ingredients: ["সয়া বড়ি", "ডিমের সাদা অংশ", "ওটসের গুঁড়া", "আলু", "পেঁয়াজ", "ধনেপাতা", "মসলা"],
        allergens: ["সয়া", "ডিম", "ওটস (গ্লুটেন থাকতে পারে)"],
        ...FROZEN_KEBAB,
        // Menu: 420 g = 6 kebabs of 70 g.
        packs: [{ pack: { bn: "6 পিস (420 গ্রাম)", en: "6 pcs (420 g)" }, pcs: 6, weightGrams: 420, price: 240 }],
    }),
    product({
        n: 14,
        slug: "egg-kebab",
        sku: "EGG-KBB",
        category: CAT.kebab,
        // Menu says "Low-Carb, High-Protein Egg Kebab". Nutrient claims need lab values (D48).
        name: { bn: "ডিমের কাবাব", en: "Egg Kebab" },
        description: {
            bn: "ডিম, সবজি আর মসলায় বানানো কাবাব। ফ্রোজেন, শুধু ভেজে নিন।",
            en: "Kebab made with egg, vegetables and spices. Frozen, just fry.",
        },
        ingredients: ["ডিম", "পেঁয়াজ", "কাঁচা মরিচ", "ধনেপাতা", "মসলা"],
        allergens: ["ডিম"],
        ...FROZEN_KEBAB,
        images: [`${IMG}/kebab-egg-ai.jpg`],
        packs: [{ pack: { bn: "6 পিস (420 গ্রাম)", en: "6 pcs (420 g)" }, pcs: 6, weightGrams: 420, price: 225 }],
    }),
    product({
        n: 15,
        slug: "diet-sweets",
        sku: "SWT",
        category: CAT.sweets,
        // Menu name "Diabetic-Friendly Sweets / ডায়াবেটিক-বান্ধব মিষ্টি" is a health claim (D7, D40, D48).
        name: { bn: "ঘরে তৈরি ডায়েট মিষ্টি", en: "Homemade Diet Sweets" },
        // Client: sugar is needed to make it, as much as possible is removed after, then diet sugar.
        // Khejur gur on request. Do not call it sugar free.
        description: {
            bn: "ঘরে বানানো মিষ্টি। বানানোর পর যতটা সম্ভব চিনি সরিয়ে ডায়েট সুগার দেওয়া হয়। চাইলে খাঁটি খেজুরের গুড় দিয়ে বানিয়ে দিই, অর্ডারের সময় বলে দিন।",
            en: "Homemade sweets. After cooking, as much sugar as possible is removed and diet sugar is used. Made with pure date jaggery on request.",
        },
        ingredients: ["দুধ", "ছানা", "চিনি (বানানোর পর যতটা সম্ভব সরানো হয়)", "ডায়েট সুগার"],
        allergens: ["দুধ"],
        storage: "chilled",
        shelfLifeDays: 5,
        heatingInstructions: {
            bn: "ফ্রিজে রাখুন। খাওয়ার 10 মিনিট আগে বের করে নিন।",
            en: "Keep refrigerated. Take out 10 minutes before serving.",
        },
        deliveryScope: "dhaka_only",
        inventoryMode: "made_to_order",
        leadTimeHours: 24,
        packs: [{ pack: { bn: "250 গ্রাম", en: "250 g" }, pcs: null, weightGrams: 250, price: 380 }],
    }),
    product({
        n: 16,
        slug: "honey-and-nuts",
        sku: "HNY-NUT",
        category: CAT.honeyNuts,
        name: { bn: "মধু ও বাদাম", en: "Honey & Nuts" },
        description: {
            bn: "খাঁটি মধুতে ডুবানো কাজু, কাঠবাদাম আর আখরোট। সকালে এক চামচ, বা দই আর ওটসের সাথে।",
            en: "Cashews, almonds and walnuts in honey. A spoon in the morning, or over yoghurt and oats.",
        },
        ingredients: ["মধু", "কাজুবাদাম", "কাঠবাদাম", "আখরোট"],
        allergens: ["বাদাম"],
        storage: "ambient",
        shelfLifeDays: 30, // client: 30 days at room temperature, 6 months in the fridge
        heatingInstructions: {
            bn: "ঘরের তাপমাত্রায় 30 দিন, ফ্রিজে 6 মাস ভালো থাকে। শুকনো চামচ ব্যবহার করুন। ঠান্ডায় মধু জমে গেলে বয়াম গরম পানিতে কিছুক্ষণ রাখুন।",
            en: "Keeps 30 days at room temperature, 6 months in the fridge. Use a dry spoon. If the honey sets, stand the jar in warm water.",
        },
        deliveryScope: "nationwide",
        inventoryMode: "stock",
        // Unsplash ingredient shot (Christina Branco), not the client's jar. docs/ASSETS.md.
        images: ["https://images.unsplash.com/photo-1548365329-c628c7005461"],
        packs: [{ pack: { bn: "250 গ্রাম", en: "250 g" }, pcs: null, weightGrams: 250, price: 500 }],
    }),
    product({
        n: 17,
        slug: "chicken-momo",
        sku: "CHK-MOMO",
        // Menu lists momo right after the rotis; 11 is free (red rice roti is hidden).
        sortOrder: 11,
        category: CAT.momo,
        name: { bn: "চিকেন মোমো", en: "Chicken Momo" },
        description: {
            bn: "মুরগির কিমা ভরা মোমো। খোসা তিন রকম: সাধারণ, পালংশাক বা বিটরুট মেশানো। কাঁচা অবস্থায় ফ্রোজেন করা, বাসায় ভাপে সেদ্ধ করে খাবেন।",
            en: "Momo filled with minced chicken. Three wrappers: classic, spinach or beetroot. Frozen raw, steam at home.",
        },
        // Estimate (typical recipe): the client has not given the filling yet.
        ingredients: ["আটা বা ময়দা", "মুরগির কিমা", "পেঁয়াজ", "আদা ও রসুন", "মসলা", "পালংশাক বা বিটরুট (রঙিন খোসায়)"],
        allergens: ["গম (গ্লুটেন)"],
        storage: "frozen",
        shelfLifeDays: 90, // client: 3 months in the freezer
        deliveryScope: "dhaka_only",
        inventoryMode: "made_to_order",
        leadTimeHours: 24,
        heatingInstructions: {
            bn: "কাঁচা মোমো, তাই ভাপে পুরো সেদ্ধ করতে হবে। ফ্রিজ থেকে বের করে সরাসরি 15 থেকে 20 মিনিট ভাপে দিন।",
            en: "These are raw: steam them through. Straight from the freezer, 15 to 20 minutes.",
        },
        optionName: { bn: "খোসা", en: "Wrapper" },
        // Weight estimate: ~30 g per momo.
        packs: [
            { option: { bn: "সাধারণ", en: "Classic" }, pack: { bn: "10 পিস", en: "10 pcs" }, pcs: 10, weightGrams: 300, price: 250 },
            { option: { bn: "পালংশাক", en: "Spinach" }, pack: { bn: "10 পিস", en: "10 pcs" }, pcs: 10, weightGrams: 300, price: 280 },
            { option: { bn: "বিটরুট", en: "Beetroot" }, pack: { bn: "10 পিস", en: "10 pcs" }, pcs: 10, weightGrams: 300, price: 280 },
        ],
    }),
];
