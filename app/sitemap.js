import { cacheLife } from "next/cache";
import { SITE } from "@/lib/config/site";
import { POLICY_SLUGS } from "@/lib/content/policies";
import { getCategorySlugs } from "@/lib/data/categories";
import { getProductSlugs } from "@/lib/data/products";

// Public, indexable pages only: no cart, checkout, order, track, offer or styleguide URLs.
// No lastModified: new Date() would make it per-request under cacheComponents, and the
// mock data has no updatedAt yet (Phase 3 can add product.updatedAt).
export default async function sitemap() {
    "use cache";
    cacheLife("days");

    const [categories, products] = await Promise.all([getCategorySlugs(), getProductSlugs()]);
    const paths = [
        "/",
        "/shop",
        "/menu",
        ...categories.map((s) => `/category/${s}`),
        ...products.map((s) => `/product/${s}`),
        "/about",
        "/contact",
        "/faq",
        ...POLICY_SLUGS.map((s) => `/policies/${s}`),
    ];
    return paths.map((path) => ({ url: new URL(path, SITE.url).toString() }));
}
