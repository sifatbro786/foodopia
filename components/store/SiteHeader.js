import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { PhoneIcon } from "@/components/ui/Icons";
import CartButton from "@/components/store/CartButton";
import SearchForm from "@/components/store/SearchForm";
import { SITE, telLink } from "@/lib/config/site";
import { getCategories } from "@/lib/data/categories";

export default async function SiteHeader() {
    // Cached ("use cache"), so the layout still prerenders under cacheComponents.
    const categories = await getCategories();

    return (
        <header className="border-b border-line bg-paper/95">
            <Container className="flex items-center gap-4 py-3 md:gap-8 md:py-4">
                <Link href="/" className="flex shrink-0 items-center gap-3" aria-label={`${SITE.name}, হোম`}>
                    <Image
                        src={SITE.logo.src}
                        width={SITE.logo.width}
                        height={SITE.logo.height}
                        alt=""
                        preload
                        className="h-14 w-auto md:h-16"
                    />
                    <span className="flex flex-col leading-none">
                        <span className="font-display text-[1.625rem] text-maroon md:text-[1.875rem]">
                            {SITE.name}
                        </span>
                        <span className="mt-1.5 font-hand text-[0.9375rem] text-leaf">
                            মিরপুরের রান্নাঘর থেকে
                        </span>
                    </span>
                </Link>

                <SearchForm id="search-desktop" className="hidden max-w-xl flex-1 md:block" />

                <div className="ml-auto flex items-center gap-3">
                    <a
                        href={telLink()}
                        className="hidden items-center gap-2 text-sm text-ink-soft hover:text-ink lg:flex"
                    >
                        <PhoneIcon size={18} />
                        <span className="flex flex-col leading-tight">
                            <span className="text-caption">অর্ডার করতে কল</span>
                            <span className="font-semibold text-ink">{SITE.phone.display}</span>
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
                    <ul className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto py-1.5 text-[0.9375rem]">
                        <li>
                            <Link
                                href="/shop"
                                className="block rounded-[2px] px-3 py-2 font-semibold whitespace-nowrap text-maroon hover:bg-maroon-tint"
                            >
                                সব খাবার
                            </Link>
                        </li>
                        {categories.map((c) => (
                            <li key={c._id}>
                                <Link
                                    href={`/category/${c.slug}`}
                                    className="block rounded-[2px] px-3 py-2 whitespace-nowrap text-ink hover:bg-paper-deep"
                                >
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
