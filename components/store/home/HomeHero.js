import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { buttonClasses } from "@/components/ui/Button";
import { ChatIcon } from "@/components/ui/Icons";
import { BrushUnderline, CheckIcon, FoodPattern } from "@/components/ui/FoodIcons";
import { whatsappLink } from "@/lib/config/site";
import { formatClockBn, formatTaka } from "@/lib/format";
import { imageSource } from "@/lib/images";

// Bento slots: first is tall, last is wide. Order comes from the page.
const SLOTS = [
    "row-span-2",
    "",
    "",
    "col-span-2",
];

function lowestPrice(product) {
    const prices = product.variants.map((v) => v.price).filter((p) => typeof p === "number");
    return prices.length ? Math.min(...prices) : null;
}

// Hero: green block with a food-icon pattern, the shop's promise on the left and the
// range on the right (four real products with prices), not a single highlighted item.
export default function HomeHero({ products, settings }) {
    const cutoff = settings?.cutoffTime ? formatClockBn(settings.cutoffTime) : null;
    const facts = [
        "হাতে বেলা, সবজির রঙ",
        cutoff ? `${cutoff}র মধ্যে অর্ডার, পরদিন ডেলিভারি` : null,
        "ক্যাশ অন ডেলিভারি, বিকাশ, নগদ",
    ].filter(Boolean);

    return (
        <section aria-labelledby="home-title" className="px-2 pt-2 md:px-4 md:pt-4">
            <div className="relative overflow-hidden rounded-[22px] bg-spinach text-cream md:rounded-block">
                <FoodPattern id="hero-pattern" className="text-white/[0.07]" />
                <div aria-hidden="true" className="absolute -right-32 -bottom-40 h-[28rem] w-[28rem] rounded-full bg-spinach-deep/60" />

                <Container className="relative grid gap-10 py-10 md:py-14 lg:grid-cols-12 lg:items-center lg:gap-12">
                    <div className="lg:col-span-6">
                        <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm text-cream/90">
                            <span className="h-2 w-2 rounded-full bg-turmeric" aria-hidden="true" />
                            কালশী রোড, মিরপুর · ঘরে বানানো খাবার
                        </p>
                        <h1 id="home-title" className="mt-5 font-display text-[2.25rem] leading-[1.2] text-white md:text-[3.25rem] md:leading-[1.15]">
                            সবজির রঙে{" "}
                            <span className="relative inline-block text-turmeric">
                                রঙিন রুটি
                                <BrushUnderline className="text-turmeric/35" />
                            </span>
                            , মিরপুরের রান্নাঘর থেকে
                        </h1>
                        <p className="mt-5 max-w-xl text-[1.0625rem] text-cream/85">
                            বিটরুট, পালংশাক, ওটস, লাল আটা আর লাল চালের রুটি ও পাউরুটি। সাথে ওটস কুকিজ, কাবাব, মিষ্টি আর মধু ও বাদাম।
                        </p>
                        <div className="mt-7 flex flex-wrap gap-3">
                            <Link href="#products" className={buttonClasses({ variant: "accent", size: "lg" })}>
                                খাবার দেখুন
                            </Link>
                            <a
                                href={whatsappLink("হ্যালো, আমি অর্ডার করতে চাই।")}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={buttonClasses({ variant: "light", size: "lg" })}
                            >
                                <ChatIcon size={18} />
                                WhatsApp-এ অর্ডার
                            </a>
                        </div>
                        <ul className="mt-8 grid gap-2.5 text-[0.9375rem] text-cream/90 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                            {facts.map((f) => (
                                <li key={f} className="flex items-center gap-2.5">
                                    <CheckIcon className="text-turmeric" />
                                    {f}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <ul className="grid h-[440px] grid-cols-2 grid-rows-3 gap-3 sm:h-[520px] lg:col-span-6 lg:h-[560px]">
                        {products.slice(0, 4).map((p, i) => {
                            const image = p.images[0];
                            const from = lowestPrice(p);
                            return (
                                <li key={p._id} className={`relative overflow-hidden rounded-2xl bg-spinach-deep ${SLOTS[i]}`}>
                                    <Link href={`/product/${p.slug}`} className="group block h-full w-full">
                                        {image ? (
                                            <Image
                                                {...imageSource(image, { width: 800 })}
                                                alt={`${p.name.bn}, ${p.name.en}`}
                                                fill
                                                preload={i === 0}
                                                sizes={i === 3 ? "(min-width: 1024px) 560px, 100vw" : "(min-width: 1024px) 280px, 50vw"}
                                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        ) : null}
                                        <span className="absolute right-2.5 bottom-2.5 left-2.5 flex flex-wrap items-center justify-between gap-x-2 rounded-xl bg-cream/95 px-3 py-2 text-ink shadow-sm sm:right-auto">
                                            <span className="font-display text-[0.9375rem] leading-tight sm:text-base">{p.name.bn}</span>
                                            {from !== null ? (
                                                <span className="text-sm font-semibold text-crimson">{formatTaka(from)} থেকে</span>
                                            ) : null}
                                        </span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </Container>
            </div>
        </section>
    );
}
