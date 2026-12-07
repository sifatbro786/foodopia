import { storeFontVariables } from "@/lib/fonts/store";
import TopBar from "@/components/store/TopBar";
import SiteHeader from "@/components/store/SiteHeader";
import SiteFooter from "@/components/store/SiteFooter";
import MobileCartBar from "@/components/store/MobileCartBar";
import CartDrawer from "@/components/store/cart/CartDrawer";
import StoreIntro from "@/components/store/intro/StoreIntro";

export default function StoreLayout({ children }) {
    return (
        <div className={`${storeFontVariables} store-shell flex min-h-full flex-1 flex-col pb-20 font-body text-ink md:pb-0`}>
            {/* Opening animation, once per tab session. Not in (landing): ad visitors see the product at once. */}
            <StoreIntro />
            <a href="#main" className="skip-link">
                মূল অংশে যান
            </a>
            <TopBar />
            <SiteHeader />
            {/* pb-20 on the wrapper (not main) so the fixed mobile cart bar never covers the footer. */}
            <main id="main" className="flex-1">
                {children}
            </main>
            <SiteFooter />
            <MobileCartBar />
            <CartDrawer />
        </div>
    );
}
