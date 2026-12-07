// Mock products, shaped like future Product documents (DECISIONS D6, D12).
// Source: the client's "Healthy Food Collection" poster.
// Only lib/data/* may import this file.
//
// Prices, packs, storage, shelf life, delivery scope and ingredients are ESTIMATES
// based on comparable Dhaka products (homemade and branded frozen roti, brown / multigrain
// loaves), because the client cannot be reached. Each one is listed in
// docs/CONTENT-NEEDED.md to confirm before launch.
// Still never invented: nutrition values, diet tags, ratings, reviews, certifications.

const CREATED = "2026-12-07T00:00:00.000Z";

const CAT = {
    bread: "6750c0000000000000000001",
    roti: "6750c0000000000000000002",
    cookies: "6750c0000000000000000003",
    kebab: "6750c0000000000000000004",
    sweets: "6750c0000000000000000005",
    honeyNuts: "6750c0000000000000000006",
};

// Shared facts per product family, so a change of policy is one edit.
const FROZEN_ROTI = {
    storage: "frozen",
    shelfLifeDays: 30,
    deliveryScope: "dhaka_only",
    inventoryMode: "made_to_order",
    leadTimeHours: 24,
    allergens: ["গম (গ্লুটেন)"],
    heatingInstructions: {
        bn: "ফ্রিজ থেকে বের করে সরাসরি গরম তাওয়ায় দিন। দুই পাশে ৩০ থেকে ৪০ সেকেন্ড করে সেঁকুন, ফুলে উঠলেই হয়ে গেছে। তেল লাগে না।",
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
        bn: "ঘরের তাপমাত্রায় ২ দিন, ফ্রিজে ৫ দিন ভালো থাকে। খাওয়ার আগে টোস্টার বা তাওয়ায় হালকা সেঁকে নিন।",
        en: "Keeps 2 days at room temperature, 5 days in the fridge. Toast lightly before eating.",
    },
};

const FROZEN_KEBAB = {
    storage: "frozen",
    shelfLifeDays: 30,
    deliveryScope: "dhaka_only",
    inventoryMode: "made_to_order",
    leadTimeHours: 24,
    heatingInstructions: {
        bn: "ফ্রোজেন অবস্থাতেই অল্প তেলে মাঝারি আঁচে প্রতি পাশে ৩ থেকে ৪ মিনিট ভাজুন। এয়ার ফ্রায়ারে ১৮০ ডিগ্রিতে ১০ থেকে ১২ মিনিট।",
        en: "Shallow fry from frozen on medium heat, 3 to 4 minutes per side. Air fryer: 180°C for 10 to 12 minutes.",
    },
};

const ROTI_PACKS = (price10, price20) => [
    { label: { bn: "১০ পিস", en: "10 pcs" }, pcs: 10, weightGrams: 600, price: price10 },
    { label: { bn: "২০ পিস", en: "20 pcs" }, pcs: 20, weightGrams: 1200, price: price20 },
];

const LOAF = (price) => [{ label: { bn: "১টি পাউরুটি (৪০০ গ্রাম)", en: "1 loaf (400 g)" }, pcs: 1, weightGrams: 400, price }];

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
    packs = [],
    isFeatured = false,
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
        // Each pack is a variant with its own _id and sku: cart lines and stock
        // movements reference the variant id, never the label.
        variants: packs.map((p, i) => ({
            _id: `6750b0000000000000000${seq}${i}`,
            sku: `FDP-${sku}-${String(i + 1).padStart(2, "0")}`,
            label: p.label,
            pcs: p.pcs,
            weightGrams: p.weightGrams,
            price: p.price,
            compareAtPrice: null,
            stock: null, // made to order items do not track stock
            isDefault: i === 0,
        })),
        isActive: true,
        isFeatured,
        sortOrder: n,
        createdAt: CREATED,
        updatedAt: CREATED,
    };
}

const IMG = "/images/products";

export const products = [
    product({
        n: 1,
        slug: "beetroot-bread",
        sku: "BEET-BRD",
        category: CAT.bread,
        name: { bn: "বিটরুটের পাউরুটি", en: "Beetroot Bread" },
        description: {
            bn: "আটার সাথে বিটরুট মিশিয়ে বানানো নরম পাউরুটি। রংটা পুরোটাই বিটরুটের।",
            en: "Soft whole wheat loaf made with beetroot. The colour comes from the beetroot.",
        },
        ingredients: ["গমের আটা", "বিটরুট", "ইস্ট", "লবণ", "পানি"],
        ...FRESH_BREAD,
        images: [`${IMG}/bread-red-loaf-01.jpg`],
        packs: LOAF(240),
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
            en: "Hand-rolled whole wheat flatbread with beetroot. Half cooked and frozen, finish it on a tawa.",
        },
        ingredients: ["গমের আটা", "বিটরুট", "লবণ", "পানি"],
        ...FROZEN_ROTI,
        images: [`${IMG}/roti-red-stack.jpg`],
        packs: ROTI_PACKS(200, 380),
    }),
    product({
        n: 3,
        slug: "spinach-bread",
        sku: "SPIN-BRD",
        category: CAT.bread,
        name: { bn: "পালংশাকের পাউরুটি", en: "Spinach Bread" },
        description: {
            bn: "পালংশাক বেটে আটার সাথে মেখে বানানো পাউরুটি। সবুজ রংটা শাকের।",
            en: "Whole wheat loaf made with blended spinach. The green is from the spinach.",
        },
        ingredients: ["গমের আটা", "পালংশাক", "ইস্ট", "লবণ", "পানি"],
        ...FRESH_BREAD,
        images: [`${IMG}/bread-spinach-ai.jpg`],
        packs: LOAF(240),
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
            en: "Hand-rolled whole wheat flatbread with spinach. Half cooked and frozen, ready on the tawa in two minutes.",
        },
        ingredients: ["গমের আটা", "পালংশাক", "লবণ", "পানি"],
        ...FROZEN_ROTI,
        images: [`${IMG}/roti-spinach.jpg`],
        packs: ROTI_PACKS(200, 380),
        isFeatured: true,
    }),
    product({
        n: 5,
        slug: "oats-bread",
        sku: "OATS-BRD",
        category: CAT.bread,
        name: { bn: "ওটসের পাউরুটি", en: "Oats Bread" },
        description: {
            bn: "আটার সাথে ওটস মিশিয়ে বানানো পাউরুটি, উপরে ওটস ছড়ানো।",
            en: "Whole wheat and oats loaf with an oat topping.",
        },
        ingredients: ["গমের আটা", "ওটস", "ইস্ট", "লবণ", "পানি"],
        ...FRESH_BREAD,
        images: [`${IMG}/bread-oats-ai.jpg`],
        packs: LOAF(220),
    }),
    product({
        n: 6,
        slug: "oats-flatbread",
        sku: "OATS-RTI",
        category: CAT.roti,
        name: { bn: "ওটসের রুটি", en: "Oats Flatbread" },
        description: {
            bn: "ওটস গুঁড়া আর আটা মিশিয়ে হাতে বেলা রুটি। হালকা সেঁকে ফ্রোজেন করা।",
            en: "Hand-rolled flatbread with oat flour and whole wheat. Half cooked and frozen.",
        },
        ingredients: ["গমের আটা", "ওটস", "লবণ", "পানি"],
        ...FROZEN_ROTI,
        packs: ROTI_PACKS(210, 400),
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
        packs: LOAF(200),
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
        packs: ROTI_PACKS(170, 320),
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
        packs: LOAF(180),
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
        packs: ROTI_PACKS(150, 280),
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
        packs: ROTI_PACKS(220, 420),
    }),
    product({
        n: 12,
        slug: "oat-cookies",
        sku: "OAT-CKY",
        category: CAT.cookies,
        name: { bn: "ওটস কুকিজ", en: "Oat Cookies" },
        description: {
            bn: "ওটস আর আটায় বেক করা মচমচে কুকিজ। চায়ের সাথে বা অফিসের ব্যাগে।",
            en: "Crunchy baked cookies with oats and whole wheat. For tea or the office bag.",
        },
        ingredients: ["ওটস", "গমের আটা", "মাখন", "গুড়", "বেকিং পাউডার"],
        allergens: ["গম (গ্লুটেন)", "দুধ (মাখন)"],
        storage: "ambient",
        shelfLifeDays: 30,
        heatingInstructions: {
            bn: "এয়ারটাইট বয়ামে রাখুন, প্যাকেট খোলার পর ২ সপ্তাহের মধ্যে খেয়ে নিন।",
            en: "Keep in an airtight jar; finish within 2 weeks of opening.",
        },
        deliveryScope: "nationwide",
        inventoryMode: "stock",
        images: [`${IMG}/oat-cookies-01.jpg`, `${IMG}/oat-cookies-02.jpg`],
        packs: [
            { label: { bn: "২৫০ গ্রাম", en: "250 g" }, pcs: null, weightGrams: 250, price: 280 },
            { label: { bn: "৫০০ গ্রাম", en: "500 g" }, pcs: null, weightGrams: 500, price: 540 },
        ],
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
        ingredients: ["সয়া বড়ি", "আলু", "পেঁয়াজ", "ধনেপাতা", "মসলা", "বেসন"],
        allergens: ["সয়া"],
        ...FROZEN_KEBAB,
        packs: [{ label: { bn: "১০ পিস", en: "10 pcs" }, pcs: 10, weightGrams: 500, price: 280 }],
    }),
    product({
        n: 14,
        slug: "egg-kebab",
        sku: "EGG-KBB",
        category: CAT.kebab,
        // Poster says "Low carb high protein egg kebab". Kept out of the name: no lab numbers.
        name: { bn: "ডিমের কাবাব", en: "Egg Kebab" },
        description: {
            bn: "ডিম, সবজি আর মসলায় বানানো কাবাব। ফ্রোজেন, শুধু ভেজে নিন।",
            en: "Kebab made with egg, vegetables and spices. Frozen, just fry.",
        },
        ingredients: ["ডিম", "পেঁয়াজ", "কাঁচা মরিচ", "ধনেপাতা", "মসলা"],
        allergens: ["ডিম"],
        ...FROZEN_KEBAB,
        images: [`${IMG}/kebab-egg-ai.jpg`],
        packs: [{ label: { bn: "১০ পিস", en: "10 pcs" }, pcs: 10, weightGrams: 500, price: 320 }],
    }),
    product({
        n: 15,
        slug: "diet-sweets",
        sku: "SWT",
        category: CAT.sweets,
        // Poster name "ডায়াবেটিস রোগীদের উপযোগী মিষ্টি" is a health claim (DECISIONS D7, D12).
        name: { bn: "ঘরে তৈরি ডায়েট মিষ্টি", en: "Homemade Diet Sweets" },
        description: {
            bn: "চিনির বদলে বিকল্প মিষ্টি দিয়ে বানানো ঘরোয়া মিষ্টি। ঠিক কী দিয়ে মিষ্টি করা, প্যাকেটে লেখা থাকে।",
            en: "Homemade sweets made with a sugar substitute. The sweetener used is written on the pack.",
        },
        ingredients: ["দুধ", "ছানা", "চিনির বিকল্প"],
        allergens: ["দুধ"],
        storage: "chilled",
        shelfLifeDays: 5,
        heatingInstructions: {
            bn: "ফ্রিজে রাখুন। খাওয়ার ১০ মিনিট আগে বের করে নিন।",
            en: "Keep refrigerated. Take out 10 minutes before serving.",
        },
        deliveryScope: "dhaka_only",
        inventoryMode: "made_to_order",
        leadTimeHours: 24,
        packs: [
            { label: { bn: "৫০০ গ্রাম", en: "500 g" }, pcs: null, weightGrams: 500, price: 450 },
            { label: { bn: "১ কেজি", en: "1 kg" }, pcs: null, weightGrams: 1000, price: 880 },
        ],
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
        shelfLifeDays: 180,
        heatingInstructions: {
            bn: "শুকনো চামচ ব্যবহার করুন। ঠান্ডায় মধু জমে গেলে বয়াম গরম পানিতে কিছুক্ষণ রাখুন।",
            en: "Use a dry spoon. If the honey sets in the cold, stand the jar in warm water.",
        },
        deliveryScope: "nationwide",
        inventoryMode: "stock",
        // Unsplash ingredient shot (Christina Branco), not the client's jar. docs/ASSETS.md.
        images: ["https://images.unsplash.com/photo-1548365329-c628c7005461"],
        packs: [
            { label: { bn: "২৫০ গ্রাম", en: "250 g" }, pcs: null, weightGrams: 250, price: 550 },
            { label: { bn: "৫০০ গ্রাম", en: "500 g" }, pcs: null, weightGrams: 500, price: 1050 },
        ],
    }),
];
