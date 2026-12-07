import { SITE } from "@/lib/config/site";
import { INDEXABLE } from "@/lib/seo";

// No `Disallow: /` before launch on purpose: a crawler blocked by robots.txt never sees the
// noindex meta tag and can still list the bare URL. Noindex is the gate (D38), robots.txt only
// keeps crawlers out of private flows.
export default function robots() {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: ["/api/", "/cart", "/checkout", "/order/", "/styleguide"],
        },
        sitemap: INDEXABLE ? `${SITE.url}/sitemap.xml` : undefined,
    };
}
