import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { PhoneIcon } from "@/components/ui/Icons";
import CartButton from "@/components/store/CartButton";
import CategoryNav, { CategoryNavList } from "@/components/store/CategoryNav";
import SearchForm from "@/components/store/SearchForm";
import { SITE, logoWidth, telLink } from "@/lib/config/site";
import { getCategories } from "@/lib/data/categories";

export default async function SiteHeader() {
    // Cached ("use cache"), so the layout still prerenders under cacheComponents.
    const categories = await getCategories();

    return (
        <header className="site-chrome border-b border-line bg-white">
            <Container className="flex items-center gap-4 py-3 md:gap-8">
                <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label={`${SITE.name}, হোম`}>
                    {/* Width/height = displayed size (56 px tall), so the srcset serves ~66/132 px files instead of
                        the 494 px source. Eager, not preload: the logo is never the LCP element. */}
                    <Image src={SITE.logo.src} width={logoWidth(56)} height={56} alt="" loading="eager" className="h-12 w-auto md:h-14" />
                    <span className="flex flex-col leading-none">
                        <span className="font-display text-[1.5rem] text-crimson md:text-[1.75rem]">{SITE.name}</span>
                        <span className="mt-1 text-[0.75rem] font-medium text-ink-soft md:text-caption">ঘরে বানানো রুটি ও পাউরুটি</span>
                    </span>
                </Link>

                <SearchForm id="search-desktop" className="hidden max-w-xl flex-1 md:block" />

                <div className="ml-auto flex items-center gap-4">
                    <a href={telLink()} className="hidden items-center gap-2.5 lg:flex">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-spinach-tint text-spinach">
                            <PhoneIcon size={18} />
                        </span>
                        <span className="flex flex-col leading-tight">
                            <span className="text-caption text-ink-soft">অর্ডার করতে কল</span>
                            <span className="font-semibold">{SITE.phone.display}</span>
                        </span>
                    </a>
                    <CartButton />
                </div>
            </Container>

            <Container className="pb-3 md:hidden">
                <SearchForm id="search-mobile" />
            </Container>

            <Suspense fallback={<CategoryNavList categories={categories} />}>
                <CategoryNav categories={categories} />
            </Suspense>
        </header>
    );
}
