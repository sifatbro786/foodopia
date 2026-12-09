// The printed menu as data (client's "Menu & Price List", 2026-12-09, D49). Only the grouping and
// order live here; names, packs and prices come from the catalogue, so the board never disagrees
// with the product pages or checkout. Pure: safe in Server and Client Components.

// Roti + bread pairs: one row per flour. `swatch` is the colour of the roti itself (decoration).
// `rowLabel` names the single row of a one-flour pair.
const PAIRS = [
    { title: { bn: "বিটরুট", en: "Beetroot" }, flatbread: "beetroot-flatbread", bread: "beetroot-bread", swatch: "#A3172F" },
    { title: { bn: "পালংশাক", en: "Spinach" }, flatbread: "spinach-flatbread", bread: "spinach-bread", swatch: "#1E5631" },
    { title: { bn: "ওটস", en: "Oats" }, flatbread: "oats-flatbread", bread: "oats-bread", swatch: "#D9C08A", rowLabel: "ওটস মেশানো আটা" },
    { title: { bn: "লাল গমের আটা", en: "Red Whole Wheat" }, flatbread: "red-whole-wheat-flatbread", bread: "red-whole-wheat-bread", swatch: "#8B4A2B", rowLabel: "লাল আটা" },
    { title: { bn: "সাধারণ গমের আটা", en: "Classic Whole Wheat" }, flatbread: "whole-wheat-flatbread", bread: "whole-wheat-bread", swatch: "#E3A04B", rowLabel: "সাধারণ আটা" },
];

// Products with options shown as their own table (momo wrappers).
const OPTION_TABLES = ["chicken-momo"];

// Everything else, one line each, in menu order.
const SINGLES = ["oat-cookies", "soya-kebab", "egg-kebab", "honey-and-nuts", "diet-sweets"];

// products: the getProducts() list (active only). Missing or inactive products are skipped.
export function buildMenu(products) {
    const bySlug = new Map(products.map((p) => [p.slug, p]));
    const groups = [];

    for (const pair of PAIRS) {
        const flatbread = bySlug.get(pair.flatbread);
        const bread = bySlug.get(pair.bread);
        if (!flatbread && !bread) continue;
        const base = flatbread || bread;
        // Rows follow the flatbread's options; the bread variant with the same option sits beside it.
        const rows = base.variants.map((v) => {
            const key = v.option?.en || null;
            const match = (p) => (p ? p.variants.find((x) => (x.option?.en || null) === key) || null : null);
            return {
                label: v.option?.bn || pair.rowLabel || "",
                flatbread: flatbread ? { slug: flatbread.slug, variant: match(flatbread) } : null,
                bread: bread ? { slug: bread.slug, variant: match(bread) } : null,
            };
        });
        groups.push({
            kind: "pair",
            key: pair.flatbread,
            title: pair.title,
            swatch: pair.swatch,
            flatbreadPack: flatbread?.variants[0]?.pack || null,
            breadPack: bread?.variants[0] ? { ...bread.variants[0].pack, pcs: bread.variants[0].pcs } : null,
            rows,
        });
    }

    for (const slug of OPTION_TABLES) {
        const p = bySlug.get(slug);
        if (!p) continue;
        groups.push({ kind: "options", key: slug, product: p });
    }

    const singles = SINGLES.map((slug) => bySlug.get(slug)).filter(Boolean);
    if (singles.length) groups.push({ kind: "singles", key: "singles", products: singles });

    // Menu numbers (01, 02...): one per group, one per single item.
    let n = 0;
    for (const g of groups) {
        g.n = n + 1;
        n += g.kind === "singles" ? g.products.length : 1;
    }
    return groups;
}
