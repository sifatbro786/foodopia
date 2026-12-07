import "server-only";
import { cacheTag } from "next/cache";
import { products } from "@/lib/mock/products";
import { categories } from "@/lib/mock/categories";

// READ contract for products. Phase 0-2: mock data. Phase 3: same signatures and
// return shapes, body swapped to Mongo (lean() + populate("category", "slug name")).
//
// Return shape = the Product document with `category` populated as { _id, slug, name, icon }.
// Components depend on this shape, so keep it identical when the DB arrives.

function withCategory(product) {
    const cat = categories.find((c) => c._id === product.category);
    return {
        ...product,
        category: cat ? { _id: cat._id, slug: cat.slug, name: cat.name, icon: cat.icon } : null,
    };
}

// options: { categorySlug?, featured?, limit? }. Arguments must stay plain values:
// they are part of the "use cache" key.
export async function getProducts({ categorySlug, featured, limit } = {}) {
    "use cache";
    cacheTag("catalog", "products");

    let list = products.filter((p) => p.isActive).map(withCategory);
    if (categorySlug) list = list.filter((p) => p.category?.slug === categorySlug);
    if (featured) list = list.filter((p) => p.isFeatured);
    list.sort((a, b) => a.sortOrder - b.sortOrder);
    return typeof limit === "number" ? list.slice(0, limit) : list;
}

export async function getProductBySlug(slug) {
    "use cache";
    cacheTag("catalog", "products", `product:${slug}`);
    const found = products.find((p) => p.isActive && p.slug === slug);
    return found ? withCategory(found) : null;
}
