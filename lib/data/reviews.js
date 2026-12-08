import "server-only";
import { cacheTag } from "next/cache";
import { reviews } from "@/lib/mock/reviews";
import { products } from "@/lib/mock/products";
import { INDEXABLE } from "@/lib/seo";

// READ contract for customer reviews. Phase 0-2: mock data. Phase 3: same signature and shape,
// body swapped to Mongo (Review.find({ isApproved: true }).populate("product", "slug name")).
//
// Return shape = the Review document with `product` populated as { _id, slug, name } or null.
// Sample reviews (isSample) are dropped on the live site (D46): they exist only for the client
// review copy, which is noindex. The Phase 3 query must keep that filter.

function withProduct(review) {
    if (!review.product) return { ...review, product: null };
    const p = products.find((x) => x._id === review.product && x.isActive);
    return { ...review, product: p ? { _id: p._id, slug: p.slug, name: p.name } : null };
}

// options: { limit? }. Featured first, then sortOrder.
export async function getReviews({ limit } = {}) {
    "use cache";
    cacheTag("reviews");

    let list = reviews.filter((r) => r.isApproved);
    if (INDEXABLE) list = list.filter((r) => !r.isSample);

    list = list.map(withProduct).sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || a.sortOrder - b.sortOrder);
    return typeof limit === "number" ? list.slice(0, limit) : list;
}
