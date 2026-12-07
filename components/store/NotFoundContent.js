import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { CategoryIcon } from "@/components/ui/FoodIcons";
import { ArrowRightIcon } from "@/components/ui/Icons";
import SearchForm from "@/components/store/SearchForm";
import { SITE, logoWidth, telLink, whatsappLink } from "@/lib/config/site";
import { getCategories } from "@/lib/data/categories";

// Bare 404 (D42). `data-bare-page` hides the store / landing header, footer, cart bar and intro
// (globals.css), so this page carries its own logo row. Instead of two buttons it offers what a
// lost buyer needs: search, the categories, and the phone.
export default async function NotFoundContent() {
    const categories = await getCategories();

    return (
        <div data-bare-page="" className="flex min-h-dvh flex-col bg-cream">
            <Container className="flex items-center justify-between gap-4 py-5">
                <Link href="/" className="flex items-center gap-2.5" aria-label={`${SITE.name}, হোম`}>
                    <Image src={SITE.logo.src} width={logoWidth(48)} height={48} alt="" loading="eager" className="h-12 w-auto" />
                    <span className="font-display text-[1.5rem] text-crimson">{SITE.name}</span>
                </Link>
                <Link href="/" className="tap text-sm font-semibold text-spinach underline-offset-4 hover:underline">
                    হোমে ফিরুন
                </Link>
            </Container>

            <Container className="flex flex-1 items-center pt-6 pb-14 md:pt-10 md:pb-20">
                <div className="grid w-full gap-10 lg:grid-cols-12 lg:gap-14">
                    <div className="lg:col-span-5">
                        <p className="num text-sm tracking-widest text-ink-soft">404</p>
                        <h1 className="mt-1 font-display text-[2rem] leading-tight md:text-title">এই পাতাটা খুঁজে পাইনি</h1>
                        <p className="mt-3 text-ink-soft">লিংকটা হয়তো বদলে গেছে বা টাইপে ভুল হয়েছে। খাবারের নাম লিখে খুঁজুন, অথবা ধরন দেখে বেছে নিন।</p>
                        <SearchForm id="search-404" className="mt-6 max-w-md" />
                        <p className="mt-6 text-sm text-ink-soft">
                            তবুও না পেলে ফোন করুন{" "}
                            <a href={telLink()} className="num font-semibold text-ink underline underline-offset-4">
                                {SITE.phone.display}
                            </a>{" "}
                            বা{" "}
                            <a href={whatsappLink(`হ্যালো ${SITE.name}, একটা খাবার খুঁজছি।`)} target="_blank" rel="noopener noreferrer" className="font-semibold text-spinach underline underline-offset-4">
                                WhatsApp করুন
                            </a>
                            ।
                        </p>
                    </div>

                    <nav aria-label="খাবারের ধরন" className="lg:col-span-7">
                        <p className="mb-3 text-sm font-semibold text-spinach">ধরন দেখে খুঁজুন</p>
                        <ul className="grid gap-2.5 sm:grid-cols-2">
                            {categories.map((c) => (
                                <li key={c._id}>
                                    <Link href={`/category/${c.slug}`} className="group flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-line hover:ring-spinach">
                                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-wheat">
                                            <CategoryIcon name={c.icon} size={32} />
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block font-display text-[1.0625rem] leading-snug">{c.name.bn}</span>
                                            <span className="block text-caption text-ink-soft">{c.name.en}</span>
                                        </span>
                                        <ArrowRightIcon size={16} className="text-ink-soft group-hover:text-spinach" />
                                    </Link>
                                </li>
                            ))}
                            <li className="sm:col-span-2">
                                <Link href="/shop" className="flex items-center justify-between gap-3 rounded-2xl bg-spinach px-5 py-4 font-semibold text-white hover:bg-spinach-deep">
                                    সব খাবার একসাথে দেখুন
                                    <ArrowRightIcon size={18} />
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </div>
            </Container>
        </div>
    );
}
