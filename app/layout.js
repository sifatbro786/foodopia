import { SITE } from "@/lib/config/site";
import { INDEXABLE, NO_INDEX, openGraph } from "@/lib/seo";
import "./globals.css";

// Single root layout (DECISIONS D1). Storefront fonts and chrome live in
// app/(store)/layout.js; the admin group (Phase 5) gets its own layout under this one.

export const metadata = {
    metadataBase: new URL(SITE.url),
    title: {
        default: `${SITE.name} | ${SITE.tagline.bn}`,
        template: `%s | ${SITE.name}`,
    },
    description: `${SITE.tagline.bn}। ঢাকায় হোম ডেলিভারি, সারা দেশে কুরিয়ার। ক্যাশ অন ডেলিভারি, বিকাশ, নগদ।`,
    applicationName: SITE.name,
    openGraph: openGraph(),
    // Page-level openGraph images feed twitter too (Next autofills twitter from openGraph).
    twitter: { card: "summary_large_image" },
    // Whole site noindex until launch (D38). Pages that set their own robots are private pages
    // that stay noindex either way.
    robots: INDEXABLE ? undefined : NO_INDEX,
    formatDetection: { telephone: false },
};

export const viewport = {
    themeColor: "#fff9ee",
};

export default function RootLayout({ children }) {
    return (
        // suppressHydrationWarning: StoreIntro's inline gate sets data-intro before hydration.
        <html lang="bn" data-scroll-behavior="smooth" className="h-full antialiased" suppressHydrationWarning>
            <body className="flex min-h-full flex-col" suppressHydrationWarning>
                {children}
            </body>
        </html>
    );
}
