import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { SITE } from "@/lib/config/site";
import { imageSource } from "@/lib/images";

// Home reviews. One featured review large on the left, the rest as a two-column masonry on
// desktop and a swipe row on phones. Renders nothing when there are no reviews (the live site
// drops samples, D46). Stars only when a review has a real rating; samples have none.

function Stars({ rating }) {
    if (typeof rating !== "number") return null;
    return (
        <p className="mb-2 text-turmeric-deep" aria-label={`5-এর মধ্যে ${rating}`}>
            {[1, 2, 3, 4, 5].map((n) => (
                <span key={n} aria-hidden="true" className={n <= rating ? "" : "text-line-strong/40"}>
                    ★
                </span>
            ))}
        </p>
    );
}

function Byline({ review }) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <p className="leading-tight">
                <span className="block font-semibold">{review.customerName}</span>
                <span className="text-caption text-ink-soft">{review.area}</span>
            </p>
            {review.product ? (
                <Link href={`/product/${review.product.slug}`} className="tap rounded-full bg-wheat px-3 py-1 text-caption font-semibold text-spinach hover:bg-turmeric-tint">
                    {review.product.name.bn}
                </Link>
            ) : null}
        </div>
    );
}

function ReviewCard({ review }) {
    const photo = review.images[0];
    return (
        <li className="w-[82%] shrink-0 snap-start rounded-2xl bg-white p-5 shadow-[0_6px_16px_-12px_rgb(28_36_29/0.4)] md:mb-4 md:w-auto md:break-inside-avoid">
            {photo ? (
                <span className="relative mb-4 block aspect-[4/3] overflow-hidden rounded-xl bg-wheat">
                    <Image {...imageSource(photo, { width: 600 })} alt={`${review.customerName}-এর পাঠানো ছবি`} fill sizes="(min-width: 768px) 320px, 80vw" className="object-cover" />
                </span>
            ) : null}
            <Stars rating={review.rating} />
            <p className="text-[0.9375rem]">{review.body}</p>
            <div className="mt-4 border-t border-dashed border-line-strong/50 pt-3">
                <Byline review={review} />
            </div>
        </li>
    );
}

export default function Reviews({ reviews }) {
    if (!reviews.length) return null;
    const [featured, ...rest] = reviews;
    const hasSamples = reviews.some((r) => r.isSample);

    return (
        <section aria-labelledby="home-reviews" className="pt-14 md:pt-20">
            <Container>
                <div className="grid gap-8 rounded-[22px] bg-crimson-tint p-6 md:rounded-block md:p-10 lg:grid-cols-12 lg:gap-10 lg:p-12">
                    <div className="lg:col-span-5">
                        <p className="text-sm font-semibold text-crimson">যাঁরা খেয়েছেন</p>
                        <h2 id="home-reviews" className="mt-1 font-display text-[1.75rem] leading-tight md:text-title">
                            খাওয়ার পর ওঁরা যা বললেন
                        </h2>

                        <figure className="mt-6">
                            <span aria-hidden="true" className="block font-display text-[4rem] leading-[0.6] text-crimson">
                                “
                            </span>
                            <Stars rating={featured.rating} />
                            <blockquote className="mt-2 text-[1.1875rem] leading-relaxed md:text-[1.3125rem]">{featured.body}</blockquote>
                            <figcaption className="mt-5 max-w-sm">
                                <Byline review={featured} />
                            </figcaption>
                        </figure>

                        <p className="mt-8 text-sm">
                            <a href={SITE.socials.facebook} target="_blank" rel="noopener noreferrer" className="font-semibold text-crimson underline underline-offset-4">
                                Facebook পেজে আরও রিভিউ দেখুন
                            </a>
                        </p>
                        {/* Shown only while sample reviews are in the data (client review copy). */}
                        {hasSamples ? <p className="mt-2 text-caption text-ink-soft">নমুনা রিভিউ। আসল রিভিউ আর ছবি এলে এগুলো বদলে যাবে।</p> : null}
                    </div>

                    {rest.length ? (
                        <ul
                            className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-1 md:mx-0 md:block md:columns-2 md:gap-4 md:overflow-visible md:px-0 md:pb-0 lg:col-span-7"
                            aria-label="আরও রিভিউ"
                        >
                            {rest.map((r) => (
                                <ReviewCard key={r._id} review={r} />
                            ))}
                        </ul>
                    ) : null}
                </div>
            </Container>
        </section>
    );
}
