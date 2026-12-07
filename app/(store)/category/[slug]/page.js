import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import { CategoryIcon, FoodPattern } from "@/components/ui/FoodIcons";
import Breadcrumbs from "@/components/store/Breadcrumbs";
import PageSkeleton from "@/components/store/PageSkeleton";
import ProductCard from "@/components/store/ProductCard";
import { getCategories, getCategoryBySlug, getCategorySlugs } from "@/lib/data/categories";
import { getProducts } from "@/lib/data/products";
import { formatNumberBn } from "@/lib/format";
import { localImage, openGraph } from "@/lib/seo";

export async function generateStaticParams() {
    const slugs = await getCategorySlugs();
    return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const category = await getCategoryBySlug(slug);
    if (!category) return { title: "ধরন পাওয়া যায়নি" };
    const title = `${category.name.bn} (${category.name.en})`;
    return {
        title,
        description: `মিরপুরের রান্নাঘরে বানানো ${category.name.bn}। প্যাক সাইজ, দাম, রাখার নিয়ম আর ডেলিভারির তথ্য।`,
        alternates: { canonical: `/category/${category.slug}` },
        openGraph: openGraph({ url: `/category/${category.slug}`, images: localImage(category.image, title) }),
    };
}

async function CategoryContent({ params }) {
    const { slug } = await params;
    const category = await getCategoryBySlug(slug);
    if (!category) notFound();

    const [products, categories] = await Promise.all([getProducts({ categorySlug: slug }), getCategories()]);

    return (
        <Container className="py-6 md:py-8">
            <Breadcrumbs items={[{ href: "/", label: "হোম" }, { href: "/shop", label: "সব খাবার" }, { label: category.name.bn }]} />

            <header className="relative mt-4 flex items-center gap-5 overflow-hidden rounded-[22px] bg-spinach px-6 py-7 text-white md:px-10 md:py-9">
                <FoodPattern id="category-pattern" className="text-white/[0.07]" />
                <span className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-cream md:h-24 md:w-24">
                    <CategoryIcon name={category.icon} size={56} />
                </span>
                <div className="relative">
                    <h1 className="font-display text-[2rem] leading-tight md:text-title">{category.name.bn}</h1>
                    <p className="text-cream/80">
                        {category.name.en} · <span className="num">{formatNumberBn(products.length)}</span>টি খাবার
                    </p>
                </div>
            </header>

            <div className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 py-1.5" aria-label="অন্য ধরন">
                {categories.map((c) => (
                    <Link
                        key={c._id}
                        href={`/category/${c.slug}`}
                        aria-current={c.slug === slug ? "page" : undefined}
                        className={`tap inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap ${c.slug === slug ? "bg-spinach text-white" : "bg-white ring-1 ring-line hover:ring-spinach"}`}
                    >
                        <CategoryIcon name={c.icon} size={22} />
                        {c.name.bn}
                    </Link>
                ))}
            </div>

            <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
                {products.map((p) => (
                    <li key={p._id}>
                        <ProductCard product={p} />
                    </li>
                ))}
            </ul>
        </Container>
    );
}

// Not async: params are awaited inside <Suspense> so client navigation stays instant
// (Next "URL data outside of Suspense" insight). generateStaticParams still prerenders
// every known slug in full.
export default function CategoryPage({ params }) {
    return (
        <Suspense fallback={<PageSkeleton variant="category" />}>
            <CategoryContent params={params} />
        </Suspense>
    );
}
