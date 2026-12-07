// Mock products, shaped like future Product documents (see docs/DECISIONS.md D6).
// Source: the client's "Healthy Food Collection" poster. Only lib/data/* may import this.
//
// Unknown values are null or [] on purpose. Never fill in a price, pack size, weight,
// nutrition value, diet tag or storage type that the client has not confirmed:
// the UI renders <Placeholder> for null and docs/CONTENT-NEEDED.md tracks the gap.

const CREATED = "2026-12-07T00:00:00.000Z";

const CAT = {
    bread: "6750c0000000000000000001",
    roti: "6750c0000000000000000002",
    cookies: "6750c0000000000000000003",
    kebab: "6750c0000000000000000004",
    sweets: "6750c0000000000000000005",
    honeyNuts: "6750c0000000000000000006",
};

// Builds a full document so every mock product has exactly the same keys.
// n is a stable sequence number used for _id, variant _id and sku.
function product({ n, slug, sku, category, name, images = [], isFeatured = false }) {
    const seq = String(n).padStart(2, "0");
    return {
        _id: `6750a00000000000000000${seq}`,
        slug,
        name,
        category,
        description: { bn: null, en: null },
        ingredients: [],
        allergens: [],
        nutrition: null,
        dietTags: [],
        storage: null, // "frozen" | "chilled" | "ambient"
        shelfLifeDays: null,
        heatingInstructions: null, // { bn, en }
        deliveryScope: null, // "dhaka_only" | "nationwide"
        inventoryMode: null, // "stock" | "made_to_order"
        leadTimeHours: null,
        images,
        // One placeholder pack per product. Each variant has its own _id and sku:
        // cart lines and stock movements reference the variant id, never the label.
        variants: [
            {
                _id: `6750b00000000000000000${seq}`,
                sku: `FDP-${sku}-01`,
                label: null, // { bn, en } e.g. 8 pcs / 400 g
                pcs: null,
                weightGrams: null,
                price: null,
                compareAtPrice: null,
                stock: null,
                isDefault: true,
            },
        ],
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
        images: [`${IMG}/bread-red-loaf-01.jpg`],
        isFeatured: true,
    }),
    product({
        n: 2,
        slug: "beetroot-flatbread",
        sku: "BEET-RTI",
        category: CAT.roti,
        name: { bn: "বিটরুটের রুটি", en: "Beetroot Flatbread" },
        images: [`${IMG}/roti-red-stack.jpg`],
    }),
    product({
        n: 3,
        slug: "spinach-bread",
        sku: "SPIN-BRD",
        category: CAT.bread,
        name: { bn: "পালংশাকের পাউরুটি", en: "Spinach Bread" },
        images: [`${IMG}/bread-spinach-ai.jpg`],
        isFeatured: true,
    }),
    product({
        n: 4,
        slug: "spinach-flatbread",
        sku: "SPIN-RTI",
        category: CAT.roti,
        name: { bn: "পালংশাকের রুটি", en: "Spinach Flatbread" },
        images: [`${IMG}/roti-spinach.jpg`],
        isFeatured: true,
    }),
    product({
        n: 5,
        slug: "oats-bread",
        sku: "OATS-BRD",
        category: CAT.bread,
        name: { bn: "ওটসের পাউরুটি", en: "Oats Bread" },
        images: [`${IMG}/bread-oats-ai.jpg`],
    }),
    product({
        n: 6,
        slug: "oats-flatbread",
        sku: "OATS-RTI",
        category: CAT.roti,
        name: { bn: "ওটসের রুটি", en: "Oats Flatbread" },
    }),
    product({
        n: 7,
        slug: "red-whole-wheat-bread",
        sku: "RWW-BRD",
        category: CAT.bread,
        name: { bn: "লাল গমের আটার পাউরুটি", en: "Red Whole Wheat Bread" },
        images: [`${IMG}/bread-red-loaf-02.jpg`],
    }),
    product({
        n: 8,
        slug: "red-whole-wheat-flatbread",
        sku: "RWW-RTI",
        category: CAT.roti,
        name: { bn: "লাল গমের আটার রুটি", en: "Red Whole Wheat Flatbread" },
    }),
    product({
        n: 9,
        slug: "whole-wheat-bread",
        sku: "WW-BRD",
        category: CAT.bread,
        name: { bn: "সাধারণ গমের আটার পাউরুটি", en: "Classic Whole Wheat Bread" },
        images: [`${IMG}/bread-whole-wheat-ai.jpg`],
    }),
    product({
        n: 10,
        slug: "whole-wheat-flatbread",
        sku: "WW-RTI",
        category: CAT.roti,
        name: { bn: "সাধারণ গমের আটার রুটি", en: "Classic Whole Wheat Flatbread" },
        images: [`${IMG}/roti-whole-wheat-ai.jpg`],
    }),
    product({
        n: 11,
        slug: "red-rice-flatbread",
        sku: "RRICE-RTI",
        category: CAT.roti,
        name: { bn: "লাল চালের আটার রুটি", en: "Red Rice Flour Flatbread" },
        images: [`${IMG}/roti-red-rice-ai.jpg`],
    }),
    product({
        n: 12,
        slug: "oat-cookies",
        sku: "OAT-CKY",
        category: CAT.cookies,
        name: { bn: "ওটস কুকিজ", en: "Oat Cookies" },
        images: [`${IMG}/oat-cookies-01.jpg`, `${IMG}/oat-cookies-02.jpg`],
        isFeatured: true,
    }),
    product({
        n: 13,
        slug: "soya-kebab",
        sku: "SOYA-KBB",
        category: CAT.kebab,
        name: { bn: "সয়া বড়ির কাবাব", en: "Soya Chunks Kebab" },
    }),
    product({
        n: 14,
        slug: "egg-kebab",
        sku: "EGG-KBB",
        category: CAT.kebab,
        // Poster says "Low carb high protein egg kebab". Those are claims, kept out
        // of the name until the client gives numbers (docs/CONTENT-NEEDED.md).
        name: { bn: "ডিমের কাবাব", en: "Egg Kebab" },
        images: [`${IMG}/kebab-egg-ai.jpg`],
    }),
    product({
        n: 15,
        slug: "homemade-sweets",
        sku: "SWT",
        category: CAT.sweets,
        // Poster name is a health claim; neutral name until approved (DECISIONS D7).
        name: { bn: "ঘরে তৈরি মিষ্টি", en: "Homemade Sweets" },
    }),
    product({
        n: 16,
        slug: "honey-and-nuts",
        sku: "HNY-NUT",
        category: CAT.honeyNuts,
        name: { bn: "মধু ও বাদাম", en: "Honey & Nuts" },
        // Unsplash ingredient shot (Christina Branco), not the client's jar. docs/ASSETS.md.
        images: ["https://images.unsplash.com/photo-1548365329-c628c7005461"],
    }),
];
