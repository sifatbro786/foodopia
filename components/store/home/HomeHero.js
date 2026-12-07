import Image from "next/image";
import Container from "@/components/ui/Container";
import Sticker from "@/components/ui/Sticker";
import HeroBuyBox from "@/components/store/home/HeroBuyBox";
import { formatClockBn, storageLabel } from "@/lib/format";

// Asymmetric hero: one real product photo (7/12) and its buy card (5/12).
// No slogan banner; the h1 says plainly what the shop sells and where it delivers.
export default function HomeHero({ product, settings }) {
    const storage = storageLabel(product.storage);
    const image = product.images[0];
    const cutoffText = settings?.cutoffTime
        ? `${formatClockBn(settings.cutoffTime)}র মধ্যে অর্ডার করলে পরদিন ঢাকায় পৌঁছে যাবে`
        : null;

    return (
        <section aria-labelledby="home-title" className="border-b border-line">
            <Container className="py-6 md:py-8">
                <div className="mb-5 grid gap-2 md:mb-6 md:grid-cols-12 md:items-end">
                    <h1 id="home-title" className="font-display text-[1.75rem] leading-tight md:col-span-8 md:text-[2.375rem] md:leading-[1.2]">
                        ঘরে বানানো রুটি, পাউরুটি আর কাবাব
                        <span className="block text-ink-soft">মিরপুরের রান্নাঘর থেকে আপনার বাসায়</span>
                    </h1>
                    <p className="text-ink-soft md:col-span-4 md:text-right">
                        বিটরুট, পালংশাক, ওটস, লাল আটা আর লাল চালের রুটি। হাতে বেলা, হালকা সেঁকে ফ্রোজেন করা।
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
                    <figure className="relative lg:col-span-7">
                        <div className="relative aspect-[4/3] overflow-hidden border border-line bg-paper-deep lg:aspect-auto lg:h-full lg:min-h-[460px]">
                            {image ? (
                                <Image
                                    src={image}
                                    alt={`${product.name.bn}, ${product.name.en}`}
                                    fill
                                    preload
                                    sizes="(min-width: 1200px) 680px, (min-width: 1024px) 58vw, 100vw"
                                    className="object-cover"
                                />
                            ) : null}
                        </div>
                        {storage ? (
                            <span className="absolute top-4 left-4">
                                <Sticker tone="oat">{storage.bn}</Sticker>
                            </span>
                        ) : null}
                        <figcaption className="absolute right-4 bottom-4 max-w-[15rem]">
                            <Sticker tone="paper" tilt="right" hand className="px-4 py-2.5 text-subheading leading-snug">
                                তাওয়ায় দুই মিনিট, নাস্তা তৈরি
                            </Sticker>
                        </figcaption>
                    </figure>

                    <div className="lg:col-span-5">
                        <HeroBuyBox product={product} cutoffText={cutoffText} />
                    </div>
                </div>
            </Container>
        </section>
    );
}
