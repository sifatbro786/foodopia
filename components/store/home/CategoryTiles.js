import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import PhotoComing from "@/components/store/PhotoComing";
import SectionHeading from "@/components/store/SectionHeading";
import { formatNumberBn } from "@/lib/format";
import { imageSource } from "@/lib/images";

export default function CategoryTiles({ categories, counts }) {
    return (
        <section aria-labelledby="home-categories" className="py-12 md:py-16">
            <Container>
                <SectionHeading id="home-categories" note="কী খুঁজছেন?" title="ধরন অনুযায়ী কিনুন" href="/shop" linkLabel="সব খাবার" />
                <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
                    {categories.map((c) => (
                        <li key={c._id}>
                            <Link href={`/category/${c.slug}`} className="group block">
                                <div className="relative aspect-square overflow-hidden border border-line bg-paper-deep">
                                    {c.image ? (
                                        <Image
                                            {...imageSource(c.image, { width: 600 })}
                                            alt=""
                                            fill
                                            sizes="(min-width: 1024px) 180px, (min-width: 640px) 30vw, 45vw"
                                            className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                                        />
                                    ) : (
                                        <PhotoComing />
                                    )}
                                </div>
                                <div className="mt-2.5 flex items-baseline justify-between gap-2">
                                    <span className="font-display text-subheading group-hover:text-maroon">{c.name.bn}</span>
                                    <span className="text-caption text-ink-soft">{formatNumberBn(counts[c._id] || 0)}টি</span>
                                </div>
                                <span className="text-caption text-ink-soft">{c.name.en}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </Container>
        </section>
    );
}
