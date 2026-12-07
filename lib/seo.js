import { SITE } from "@/lib/config/site";

// Shared metadata pieces. Metadata merges shallowly per segment (Next docs, "Merging"): a page
// that sets `openGraph` replaces the root one entirely, so pages build theirs with openGraph().

// Search indexing is OFF unless SITE_INDEXABLE=true. The review deploy on Vercel shows estimated
// prices and copy (DECISIONS D12); it must not land in search results before launch (D38).
export const INDEXABLE = process.env.SITE_INDEXABLE === "true";

export const NO_INDEX = { index: false, follow: false };

// public/images/brand/og-default.jpg, built from design-src/og-default.html (client photos only).
export const DEFAULT_OG_IMAGE = {
    url: "/images/brand/og-default.jpg",
    width: 1200,
    height: 630,
    alt: `${SITE.name}: ঘরে বানানো রুটি, পাউরুটি, কুকিজ আর কাবাব`,
};

export function openGraph({ images, ...rest } = {}) {
    return {
        type: "website",
        siteName: SITE.name,
        locale: "bn_BD",
        images: images?.length ? images : [DEFAULT_OG_IMAGE],
        ...rest,
    };
}

// Only our own photos go into share cards. Remote (Unsplash) URLs are mood shots, never a
// product (CLAUDE.md images rule), so they fall back to the default card.
export function localImage(src, alt) {
    return typeof src === "string" && src.startsWith("/") ? [{ url: src, alt }] : undefined;
}
