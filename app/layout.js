import { SITE } from "@/lib/config/site";
import "./globals.css";

// Single root layout (DECISIONS D1). Storefront fonts and chrome live in
// app/(store)/layout.js; the admin group (Phase 5) gets its own layout under this one.

export const metadata = {
    metadataBase: new URL(SITE.url),
    title: {
        default: `${SITE.name} | ${SITE.tagline.bn}`,
        template: `%s | ${SITE.name}`,
    },
    description: SITE.tagline.bn,
};

export const viewport = {
    themeColor: "#f6f3ea",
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
