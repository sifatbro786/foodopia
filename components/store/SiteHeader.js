import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { PhoneIcon } from "@/components/ui/Icons";
import { CategoryIcon } from "@/components/ui/FoodIcons";
import CartButton from "@/components/store/CartButton";
import SearchForm from "@/components/store/SearchForm";
import { SITE, telLink } from "@/lib/config/site";
import { getCategories } from "@/lib/data/categories";

export default async function SiteHeader() {
    // Cached ("use cache"), so the layout still prerenders under cacheComponents.
    const categories = await getCategories();

    return (
        <header className="border-b border-line bg-white">
            <Container className="flex items-center gap-4 py-3 md:gap-8">
                <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label={`${SITE.name}, হোম`}>
                    <Image src={SITE.logo.src} width={SITE.logo.width} height={SITE.logo.height} alt="" preload className="h-12 w-auto md:h-14" />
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

            <nav aria-label="খাবারের ধরন" className="border-t border-line">
                <Container>
                    <ul className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto py-2 text-[0.9375rem]">
                        <li>
                            <Link href="/shop" className="flex items-center rounded-full bg-spinach px-4 py-1.5 font-semibold whitespace-nowrap text-white hover:bg-spinach-deep">
                                সব খাবার
                            </Link>
                        </li>
                        {categories.map((c) => (
                            <li key={c._id}>
                                <Link
                                    href={`/category/${c.slug}`}
                                    className="flex items-center gap-1.5 rounded-full py-1.5 pr-3.5 pl-2 font-medium whitespace-nowrap hover:bg-wheat"
                                >
                                    <CategoryIcon name={c.icon} size={24} />
                                    {c.name.bn}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </Container>
            </nav>
        </header>
    );
}
