import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { CheckIcon } from "@/components/ui/FoodIcons";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { SITE, whatsappLink } from "@/lib/config/site";
import { imageSource } from "@/lib/images";

// "One table" section (D40). The client wants to say the food is mainly for people with diabetes,
// high blood pressure or another condition. That is a suitability claim (food labelling rules,
// Meta health policy), so the copy says what is true instead: many people eat from a list their
// doctor gave them, every product lists what it is made of, check it against that list; if it
// fits, the whole family eats the same roti. Labels on the right are real catalogue data, never
// nutrition values or diet tags (none are confirmed).
export default function SharedTable({ products }) {
    return (
        <section aria-labelledby="home-shared" className="pt-14 md:pt-20">
            <Container>
                <div className="grid gap-8 rounded-[22px] bg-spinach-tint p-6 md:rounded-block md:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
                    <div className="lg:col-span-7">
                        <p className="text-sm font-semibold text-spinach">পরিবারের সবার জন্য</p>
                        <h2 id="home-shared" className="mt-1 font-display text-[1.75rem] leading-tight md:text-title">
                            বাসার একজন খাবার মেপে খান? রুটি একটাই হোক
                        </h2>
                        <p className="mt-2 font-hand text-[1.5rem] leading-snug text-crimson md:text-[1.75rem]">বাসার সবাই খেতে পারেন</p>

                        <p className="mt-4 max-w-xl text-ink-soft">
                            ডায়াবেটিস, উচ্চ রক্তচাপ বা অন্য কোনো কারণে অনেকে ডাক্তার বা পুষ্টিবিদের দেওয়া খাবারের তালিকা মেনে চলেন।
                            আমাদের প্রতিটা খাবারে কী দিয়ে বানানো, সব লেখা থাকে। তালিকার সাথে মিলিয়ে নিন। মিলে গেলে বাসার সবাই একই রুটি
                            খান, আলাদা করে রাঁধতে হয় না।
                        </p>

                        <ul className="mt-6 space-y-3 text-[0.9375rem]">
                            <li className="flex gap-2.5">
                                <CheckIcon tick="#FFFFFF" className="mt-1 shrink-0 text-spinach" />
                                উপকরণের পুরো তালিকা প্রতিটা খাবারের পাতায়, প্যাকেটেও
                            </li>
                            <li className="flex gap-2.5">
                                <CheckIcon tick="#FFFFFF" className="mt-1 shrink-0 text-spinach" />
                                গম, দুধ, ডিম বা সয়া থাকলে আলাদা করে লেখা
                            </li>
                            <li className="flex gap-2.5">
                                <CheckIcon tick="#FFFFFF" className="mt-1 shrink-0 text-spinach" />
                                <span>
                                    কোনো উপকরণ নিয়ে প্রশ্ন থাকলে অর্ডারের আগে{" "}
                                    <a href={whatsappLink(`হ্যালো ${SITE.name}, একটা খাবারের উপকরণ নিয়ে জানতে চাই।`)} target="_blank" rel="noopener noreferrer" className="font-semibold text-spinach underline underline-offset-4">
                                        WhatsApp-এ জিজ্ঞেস করুন
                                    </a>
                                </span>
                            </li>
                        </ul>

                        <p className="mt-6 max-w-xl border-l-2 border-spinach/40 pl-3 text-caption text-ink-soft">{SITE.healthNote.bn}</p>
                    </div>

                    <ul className="grid content-start gap-3 lg:col-span-5" aria-label="উপকরণের উদাহরণ">
                        {products.map((p) => (
                            <li key={p._id} className="rounded-2xl bg-white p-4 shadow-[0_6px_16px_-12px_rgb(28_36_29/0.4)]">
                                <div className="flex items-center gap-3">
                                    {p.images[0] ? (
                                        <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-wheat">
                                            <Image {...imageSource(p.images[0], { width: 160 })} alt="" fill sizes="56px" className="object-cover" />
                                        </span>
                                    ) : null}
                                    <span className="min-w-0">
                                        <span className="block font-display text-[1.0625rem] leading-snug">{p.name.bn}</span>
                                        <span className="block text-caption text-ink-soft">{p.name.en}</span>
                                    </span>
                                </div>
                                <dl className="mt-3 space-y-1.5 border-t border-dashed border-line-strong/50 pt-3 text-sm">
                                    <div>
                                        <dt className="inline font-semibold">উপকরণ: </dt>
                                        <dd className="inline text-ink-soft">{p.ingredients.join(", ")}</dd>
                                    </div>
                                    {p.allergens.length ? (
                                        <div>
                                            <dt className="inline font-semibold">আলার্জি তথ্য: </dt>
                                            <dd className="inline text-ink-soft">{p.allergens.join(", ")}</dd>
                                        </div>
                                    ) : null}
                                </dl>
                                <Link href={`/product/${p.slug}`} className="tap mt-2 inline-flex items-center gap-1 text-sm font-semibold text-spinach underline-offset-4 hover:underline">
                                    পুরো তথ্য দেখুন
                                    <ArrowRightIcon size={15} />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </Container>
        </section>
    );
}
