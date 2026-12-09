import { Suspense } from "react";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import Tag from "@/components/ui/Tag";
import { SnowflakeIcon, ScooterIcon } from "@/components/ui/FoodIcons";
import Breadcrumbs from "@/components/store/Breadcrumbs";
import PageSkeleton from "@/components/store/PageSkeleton";
import ProductCard from "@/components/store/ProductCard";
import SectionHeading from "@/components/store/SectionHeading";
import BuyBox from "@/components/store/product/BuyBox";
import Gallery from "@/components/store/product/Gallery";
import { SITE } from "@/lib/config/site";
import { getDeliveryInfo } from "@/lib/data/delivery";
import { localImage, openGraph } from "@/lib/seo";
import { getProductBySlug, getProductSlugs, getProducts } from "@/lib/data/products";
import { formatClockBn, formatShelfLifeBn, storageLabel } from "@/lib/format";

// Known slugs are prerendered. Under cacheComponents `dynamicParams` does not exist:
// other slugs render at request time and hit notFound() below.
export async function generateStaticParams() {
    const slugs = await getProductSlugs();
    return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const product = await getProductBySlug(slug);
    if (!product) return { title: "খাবার পাওয়া যায়নি" };
    const title = `${product.name.bn} (${product.name.en})`;
    return {
        title,
        description: product.description?.bn || SITE.tagline.bn,
        alternates: { canonical: `/product/${product.slug}` },
        openGraph: openGraph({ url: `/product/${product.slug}`, images: localImage(product.images[0], title) }),
    };
}

function InfoPanel({ title, children }) {
    return (
        <section className="rounded-[22px] bg-white p-5 ring-1 ring-line md:p-6">
            <h2 className="font-display text-subheading">{title}</h2>
            <div className="mt-2 text-[0.9375rem] text-ink-soft">{children}</div>
        </section>
    );
}

async function ProductContent({ params }) {
    const { slug } = await params;
    const product = await getProductBySlug(slug);
    if (!product) notFound();

    const [related, delivery] = await Promise.all([
        getProducts({ categorySlug: product.category?.slug, excludeSlug: product.slug, limit: 4 }),
        getDeliveryInfo(),
    ]);
    const storage = storageLabel(product.storage);
    const cutoff = formatClockBn(delivery.settings.cutoffTime);

    return (
        <>
            {/* Bottom space comes from the related section; without related items (only product in
                its category) this container needs it, or the health note touches the footer. */}
            <Container className={`pt-6 md:pt-8 ${related.length ? "" : "pb-16 md:pb-24"}`}>
                <Breadcrumbs
                    items={[
                        { href: "/", label: "হোম" },
                        product.category ? { href: `/category/${product.category.slug}`, label: product.category.name.bn } : null,
                        { label: product.name.bn },
                    ].filter(Boolean)}
                />

                <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-7">
                        <Gallery images={product.images} alt={`${product.name.bn}, ${product.name.en}`} icon={product.category?.icon} badge={storage?.bn} />
                    </div>

                    <div className="lg:col-span-5">
                        {product.category ? <p className="text-sm font-semibold text-spinach">{product.category.name.bn}</p> : null}
                        <h1 className="font-display text-[2rem] leading-tight md:text-[2.5rem]">{product.name.bn}</h1>
                        <p className="text-ink-soft">{product.name.en}</p>

                        <div className="mt-3 flex flex-wrap gap-2">
                            {storage ? <Tag>{storage.bn}</Tag> : null}
                            {product.deliveryScope === "dhaka_only" ? <Tag tone="crimson">শুধু ঢাকা শহরে</Tag> : null}
                            {product.deliveryScope === "nationwide" ? <Tag tone="spinach">সারা দেশে কুরিয়ার</Tag> : null}
                            {product.inventoryMode === "made_to_order" ? <Tag tone="turmeric">অর্ডার পেয়ে বানানো</Tag> : null}
                        </div>

                        {product.description?.bn ? <p className="mt-4 text-[1.0625rem]">{product.description.bn}</p> : null}

                        <div className="mt-6">
                            <BuyBox product={product} />
                        </div>

                        <p className="mt-4 flex items-start gap-2.5 text-sm text-ink-soft">
                            <ScooterIcon size={28} />
                            <span>
                                <span className="num">{cutoff}</span>র মধ্যে অর্ডার করলে পরদিন ঢাকায় ডেলিভারি।
                                {product.deliveryScope === "dhaka_only" ? " এই খাবারটি কুরিয়ারে ঢাকার বাইরে পাঠানো হয় না।" : " ঢাকার বাইরে কুরিয়ারে পাঠানো যায়।"}
                            </span>
                        </p>
                    </div>
                </div>

                <div className="mt-12 grid gap-4 md:grid-cols-2">
                    <InfoPanel title="উপকরণ">
                        {product.ingredients.length ? <p>{product.ingredients.join(", ")}</p> : <p>উপকরণের তালিকা শিগগিরই যোগ হবে।</p>}
                        {product.allergens.length ? (
                            <p className="mt-3">
                                <span className="font-semibold text-ink">অ্যালার্জি তথ্য:</span> {product.allergens.join(", ")} আছে।
                            </p>
                        ) : null}
                    </InfoPanel>
                    <InfoPanel title="রাখা ও খাওয়ার নিয়ম">
                        {product.shelfLifeDays ? (
                            <p className="flex items-center gap-2">
                                {product.storage === "frozen" ? <SnowflakeIcon size={26} /> : null}
                                <span>
                                    {storage?.bn} অবস্থায় <span className="num">{formatShelfLifeBn(product.shelfLifeDays)}</span> ভালো থাকে।
                                </span>
                            </p>
                        ) : null}
                        {product.heatingInstructions?.bn ? <p className="mt-2">{product.heatingInstructions.bn}</p> : null}
                    </InfoPanel>
                </div>
                <p className="mt-4 text-caption text-ink-soft">{SITE.healthNote.bn}</p>
            </Container>

            {related.length ? (
                <section aria-labelledby="related-title" className="pt-14 pb-16 md:pt-20 md:pb-24">
                    <Container>
                        <SectionHeading
                            id="related-title"
                            eyebrow="একই ধরনের"
                            title="আরো দেখুন"
                            href={product.category ? `/category/${product.category.slug}` : "/shop"}
                            linkLabel="সব দেখুন"
                        />
                        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                            {related.map((p) => (
                                <li key={p._id}>
                                    <ProductCard product={p} />
                                </li>
                            ))}
                        </ul>
                    </Container>
                </section>
            ) : null}
        </>
    );
}

// Not async: params are awaited inside <Suspense> so client navigation stays instant
// (Next "URL data outside of Suspense" insight). generateStaticParams still prerenders
// every known slug in full.
export default function ProductPage({ params }) {
    return (
        <Suspense fallback={<PageSkeleton variant="product" />}>
            <ProductContent params={params} />
        </Suspense>
    );
}
