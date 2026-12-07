import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { buttonClasses } from "@/components/ui/Button";
import { ChatIcon, PhoneIcon } from "@/components/ui/Icons";
import CartDrawer from "@/components/store/cart/CartDrawer";
import { storeFontVariables } from "@/lib/fonts/store";
import { SITE, logoWidth, telLink, whatsappLink } from "@/lib/config/site";

// Ad landing layout: no category nav or search, so a visitor from an ad sees one product
// and two ways to order (cart or WhatsApp). Same fonts, tokens and cart as the store.
export default function LandingLayout({ children }) {
    return (
        <div className={`${storeFontVariables} flex min-h-full flex-1 flex-col font-body text-ink`}>
            <a href="#main" className="skip-link">
                মূল অংশে যান
            </a>
            <header className="site-chrome border-b border-line bg-white">
                <Container className="flex items-center justify-between gap-3 py-3">
                    <Link href="/" className="flex items-center gap-2.5" aria-label={`${SITE.name}, হোম`}>
                        <Image src={SITE.logo.src} width={logoWidth(44)} height={44} alt="" loading="eager" className="h-11 w-auto" />
                        <span className="font-display text-[1.375rem] text-crimson">{SITE.name}</span>
                    </Link>
                    <div className="flex items-center gap-2">
                        <a href={telLink()} aria-label={`কল করুন ${SITE.phone.display}`} className={buttonClasses({ variant: "secondary", size: "sm" })}>
                            <PhoneIcon size={16} />
                            <span className="num hidden sm:inline">{SITE.phone.display}</span>
                        </a>
                        <a href={whatsappLink(`হ্যালো ${SITE.name}, অর্ডার করতে চাই।`)} target="_blank" rel="noopener noreferrer" className={buttonClasses({ variant: "spinach", size: "sm" })}>
                            <ChatIcon size={16} />
                            WhatsApp
                        </a>
                    </div>
                </Container>
            </header>
            <main id="main" className="flex-1">
                {children}
            </main>
            <footer className="site-chrome bg-spinach-deep py-6 text-caption text-cream/75">
                <Container className="flex flex-col gap-2 md:flex-row md:justify-between">
                    <p>
                        © {SITE.name} · {SITE.address.bn}
                    </p>
                    <p className="max-w-xl md:text-right">{SITE.healthNote.bn}</p>
                </Container>
            </footer>
            <CartDrawer />
        </div>
    );
}
