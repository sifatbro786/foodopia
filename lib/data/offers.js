import "server-only";
import { cacheTag } from "next/cache";
import { offers } from "@/lib/mock/offers";

// READ contract for ad landing offers. Phase 6 swaps the body to Mongo.

export async function getOfferBySlug(slug) {
    "use cache";
    cacheTag("offers", `offer:${slug}`);
    return offers.find((o) => o.isActive && o.slug === slug) || null;
}

export async function getOfferSlugs() {
    "use cache";
    cacheTag("offers");
    return offers.filter((o) => o.isActive).map((o) => o.slug);
}
