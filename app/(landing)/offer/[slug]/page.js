import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import Tag from "@/components/ui/Tag";
import { CheckIcon, FoodPattern, ScooterIcon } from "@/components/ui/FoodIcons";
import FaqList from "@/components/store/FaqList";
import PageSkeleton from "@/components/store/PageSkeleton";
import BuyBox from "@/components/store/product/BuyBox";
import Gallery from "@/components/store/product/Gallery";
import { buildFaq } from "@/lib/content/faq";
import { getDeliveryInfo } from "@/lib/data/delivery";
import { getOfferBySlug, getOfferSlugs } from "@/lib/data/offers";
import { getProductBySlug } from "@/lib/data/products";
import { chargeLabel } from "@/lib/checkout/delivery";
import { formatClockBn, storageLabel } from "@/lib/format";
import { localImage, openGraph } from "@/lib/seo";

export async function generateStaticParams() {
    const slugs = await getOfferSlugs();
    return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const offer = await getOfferBySlug(slug);
    if (!offer) return { title: "অফার পাওয়া যায়নি" };
    const product = await getProductBySlug(offer.productSlug);
    return {
        title: offer.headline.bn,
        description: offer.sub.bn,
        // Ad landing = a second door to a product page: shared on Facebook, kept out of search (D38).
        robots: { index: false, follow: true },
        openGraph: openGraph({ url: `/offer/${slug}`, images: localImage(product?.images[0], offer.headline.bn) }),
    };
}

async function OfferContent({ params }) {
    const { slug } = await params;
    const offer = await getOfferBySlug(slug);
    if (!offer) notFound();
    const [product, delivery] = await Promise.all([getProductBySlug(offer.productSlug), getDeliveryInfo()]);
    if (!product) notFound();

    const storage = storageLabel(product.storage);
    const city = delivery.zones.find((z) => z.slug === "dhaka-city");
    const faq = buildFaq(delivery).filter((i) => i.home).slice(0, 4);

    return (
        <>
            <section className="px-2 pt-2 md:px-4 md:pt-4">
                <div className="relative overflow-hidden rounded-[22px] bg-spinach text-white md:rounded-block">
                    <FoodPattern id={`offer-${slug}`} className="text-white/[0.07]" />
                    <Container className="relative py-8 md:py-12">
                        <h1 className="max-w-3xl font-display text-[2rem] leading-[1.2] md:text-[2.75rem]">{offer.headline.bn}</h1>
                        <p className="mt-3 max-w-2xl text-[1.0625rem] text-cream/85">{offer.sub.bn}</p>
                    </Container>
                </div>
            </section>

            <Container className="py-8 md:py-12">
                <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-6">
                        <Gallery images={product.images} alt={`${product.name.bn}, ${product.name.en}`} icon={product.category?.icon} badge={storage?.bn} />
                    </div>
                    <div className="lg:col-span-6">
                        <p className="text-sm font-semibold text-spinach">{product.category?.name.bn}</p>
                        <h2 className="font-display text-[1.875rem] leading-tight">{product.name.bn}</h2>
                        <p className="text-ink-soft">{product.name.en}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {storage ? <Tag>{storage.bn}</Tag> : null}
                            {product.deliveryScope === "dhaka_only" ? <Tag tone="crimson">শুধু ঢাকা শহরে</Tag> : <Tag tone="spinach">সারা দেশে কুরিয়ার</Tag>}
                        </div>
                        <ul className="mt-5 space-y-2.5">
                            {offer.points.map((pt) => (
                                <li key={pt.bn} className="flex items-start gap-2.5">
                                    <CheckIcon className="mt-1 text-turmeric" />
                                    <span>{pt.bn}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-6">
                            <BuyBox product={product} />
                        </div>
                        <p className="mt-4 flex items-start gap-2.5 text-sm text-ink-soft">
                            <ScooterIcon size={28} />
                            <span>
                                <span className="num">{formatClockBn(delivery.settings.cutoffTime)}</span>র মধ্যে অর্ডারে পরদিন ঢাকায় ডেলিভারি
                                {city ? (
                                    <>
                                        , চার্জ <span className="num">{chargeLabel(city)}</span>
                                    </>
                                ) : null}
                                ।
                            </span>
                        </p>
                    </div>
                </div>

                <div className="mt-12 grid gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                        <h2 className="font-display text-[1.75rem] leading-tight">যা জানতে চান</h2>
                        <Link href="/shop" className="mt-3 inline-block font-semibold text-spinach underline-offset-4 hover:underline">
                            আমাদের সব খাবার দেখুন
                        </Link>
                    </div>
                    <div className="lg:col-span-8">
                        <FaqList items={faq} />
                    </div>
                </div>
            </Container>
        </>
    );
}

// Not async: params awaited inside Suspense (CLAUDE.md trap 14).
export default function OfferPage({ params }) {
    return (
        <Suspense fallback={<PageSkeleton variant="product" />}>
            <OfferContent params={params} />
        </Suspense>
    );
}
