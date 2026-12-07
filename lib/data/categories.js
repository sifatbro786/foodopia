import "server-only";
import { cacheTag } from "next/cache";
import { categories } from "@/lib/mock/categories";

// READ contract for categories. Phase 0-2: mock data. Phase 3: same signatures and
// return shapes, body swapped to Mongo. Cached because cacheComponents is on and the
// header renders these in the store layout (uncached data there would block prerender).

export async function getCategories() {
    "use cache";
    cacheTag("catalog", "categories");
    return categories
        .filter((c) => c.isActive)
        .sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getCategoryBySlug(slug) {
    "use cache";
    cacheTag("catalog", "categories");
    return categories.find((c) => c.isActive && c.slug === slug) || null;
}

// For generateStaticParams.
export async function getCategorySlugs() {
    "use cache";
    cacheTag("catalog", "categories");
    return categories.filter((c) => c.isActive).map((c) => c.slug);
}
