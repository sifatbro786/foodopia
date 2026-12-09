import Link from "next/link";
import Container from "@/components/ui/Container";
import { CategoryIcon } from "@/components/ui/FoodIcons";
import { formatNumberBn } from "@/lib/format";

// Icon cards per category. Tint per category so the row reads as a set, not six clones.
const TINTS = ["bg-turmeric-tint", "bg-wheat", "bg-spinach-tint", "bg-crimson-tint", "bg-crimson-tint", "bg-turmeric-tint"];

export default function CategoryRow({ categories, counts }) {
    return (
        <section aria-labelledby="home-categories" className="pt-10 md:pt-14">
            <Container>
                <h2 id="home-categories" className="sr-only">
                    ধরন অনুযায়ী কিনুন
                </h2>
                <ul className="grid grid-cols-3 gap-2.5 sm:gap-4 lg:grid-cols-7">
                    {categories.map((c, i) => (
                        <li key={c._id}>
                            <Link
                                href={`/category/${c.slug}`}
                                className="group flex h-full flex-col items-center gap-2 rounded-2xl bg-white px-2 py-4 text-center ring-1 ring-line transition hover:-translate-y-0.5 hover:ring-spinach sm:py-5"
                            >
                                <span className={`flex h-16 w-16 items-center justify-center rounded-full sm:h-20 sm:w-20 ${TINTS[i % TINTS.length]}`}>
                                    <CategoryIcon name={c.icon} size={44} className="transition-transform duration-300 group-hover:scale-110 sm:hidden" />
                                    <CategoryIcon name={c.icon} size={54} className="hidden transition-transform duration-300 group-hover:scale-110 sm:block" />
                                </span>
                                <span className="font-display text-[1.0625rem] leading-tight sm:text-subheading">{c.name.bn}</span>
                                <span className="text-caption text-ink-soft">{formatNumberBn(counts[c._id] || 0)}টি আইটেম</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </Container>
        </section>
    );
}
