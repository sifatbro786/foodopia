import { storeFontVariables } from "@/lib/fonts/store";
import TopBar from "@/components/store/TopBar";
import SiteHeader from "@/components/store/SiteHeader";
import SiteFooter from "@/components/store/SiteFooter";
import MobileCartBar from "@/components/store/MobileCartBar";

export default function StoreLayout({ children }) {
    return (
        <div className={`${storeFontVariables} paper-texture flex min-h-full flex-1 flex-col font-body text-ink`}>
            <a href="#main" className="skip-link">
                মূল অংশে যান
            </a>
            <TopBar />
            <SiteHeader />
            {/* Bottom padding on mobile so the fixed cart bar never covers the footer. */}
            <main id="main" className="flex-1 pb-24 md:pb-0">
                {children}
            </main>
            <SiteFooter />
            <MobileCartBar />
        </div>
    );
}
