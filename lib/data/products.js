import "server-only";
import { cacheTag } from "next/cache";
import { products } from "@/lib/mock/products";
import { categories } from "@/lib/mock/categories";

// READ contract for products. Phase 0-2: mock data. Phase 3: same signatures and
// return shapes, body swapped to Mongo (lean() + populate("category", "slug name icon")).
//
// Return shape = the Product document with `category` populated as { _id, slug, name, icon }.
// Components depend on this shape, so keep it identical when the DB arrives.
// All arguments are plain values: they are part of the "use cache" key.

export const STORAGE_TYPES = ["frozen", "chilled", "ambient"];
export const SORTS = ["default", "price-asc", "price-desc"];

function withCategory(product) {
    const cat = categories.find((c) => c._id === product.category);
    return {
        ...product,
        category: cat ? { _id: cat._id, slug: cat.slug, name: cat.name, icon: cat.icon } : null,
    };
}

function defaultPrice(p) {
    const v = p.variants.find((x) => x.isDefault) || p.variants[0];
    return typeof v?.price === "number" ? v.price : Number.POSITIVE_INFINITY;
}

// Case-insensitive match on BN / EN names, slug and category names.
// Phase 3: Mongo text index or a regex on name.bn / name.en (escape the input).
function matchesQuery(p, q) {
    const needle = q.toLowerCase();
    return [p.name.bn, p.name.en, p.slug, p.category?.name.bn, p.category?.name.en]
        .filter(Boolean)
        .some((s) => s.toLowerCase().includes(needle));
}

// options: { categorySlug?, storage?, q?, sort?, featured?, excludeSlug?, limit? }
export async function getProducts({ categorySlug, storage, q, sort = "default", featured, excludeSlug, limit } = {}) {
    "use cache";
    cacheTag("catalog", "products");

    let list = products.filter((p) => p.isActive).map(withCategory);
    if (categorySlug) list = list.filter((p) => p.category?.slug === categorySlug);
    if (storage && STORAGE_TYPES.includes(storage)) list = list.filter((p) => p.storage === storage);
    if (q) list = list.filter((p) => matchesQuery(p, q));
    if (featured) list = list.filter((p) => p.isFeatured);
    if (excludeSlug) list = list.filter((p) => p.slug !== excludeSlug);

    if (sort === "price-asc") list.sort((a, b) => defaultPrice(a) - defaultPrice(b));
    else if (sort === "price-desc") list.sort((a, b) => defaultPrice(b) - defaultPrice(a));
    else list.sort((a, b) => a.sortOrder - b.sortOrder);

    return typeof limit === "number" ? list.slice(0, limit) : list;
}

export async function getProductBySlug(slug) {
    "use cache";
    cacheTag("catalog", "products", `product:${slug}`);
    const found = products.find((p) => p.isActive && p.slug === slug);
    return found ? withCategory(found) : null;
}

// For generateStaticParams.
export async function getProductSlugs() {
    "use cache";
    cacheTag("catalog", "products");
    return products.filter((p) => p.isActive).map((p) => p.slug);
}

// Cart / checkout: look up variants by id. Returns { [variantId]: { product, variant } }.
// Only active products; unknown ids are simply absent (the caller marks them unavailable).
export async function getVariantsByIds(variantIds) {
    "use cache";
    cacheTag("catalog", "products");
    const wanted = new Set(variantIds);
    const out = {};
    for (const p of products) {
        if (!p.isActive) continue;
        for (const v of p.variants) {
            if (wanted.has(v._id)) out[v._id] = { product: withCategory(p), variant: v };
        }
    }
    return out;
}
