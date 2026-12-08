import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { SITE } from "@/lib/config/site";
import { FOUNDERS } from "@/lib/content/founders";

// Home: the two owners. Intro on the left, two equal cards with the second one dropped lower on
// desktop, so the row is not a flat three-column grid and neither owner reads as "first".
// Full bios live on /about#founders.
export default function Founders() {
    return (
        <section aria-labelledby="home-founders" className="pt-14 md:pt-20">
            <Container>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
                    <div className="sm:col-span-2 lg:col-span-4 lg:pt-4">
                        <p className="text-sm font-semibold text-spinach">যাঁদের হাতে {SITE.name}</p>
                        <h2 id="home-founders" className="mt-1 font-display text-[1.75rem] leading-tight md:text-title">
                            একজন শেফ, একজন চিকিৎসক
                        </h2>
                        <p className="mt-4 max-w-md text-ink-soft">
                            আইমান রান্না শিখেছেন পেশাদার রান্নাঘরে, নুমানা প্রতিদিন রোগী দেখেন। দুজনেই মনে করেন, খাবার স্বাদেরও হবে, শরীরের কথাও ভাববে।
                        </p>
                        <p className="mt-5 font-display text-[1.375rem] leading-snug text-crimson">{SITE.motto.en}</p>
                        <Link href="/about#founders" className="tap mt-6 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-spinach ring-1 ring-line hover:ring-spinach">
                            দুজনের পুরো কথা পড়ুন
                            <ArrowRightIcon size={16} />
                        </Link>
                    </div>

                    {FOUNDERS.map((f, i) => (
                        <article key={f.slug} className={`overflow-hidden rounded-[22px] bg-white ring-1 ring-line lg:col-span-4 ${i === 1 ? "lg:mt-16" : ""}`}>
                            <div className="relative aspect-[4/3] bg-wheat sm:aspect-[4/5]">
                                <Image
                                    src={f.photo.src}
                                    alt={f.photo.alt}
                                    fill
                                    sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
                                    className="object-cover object-[center_25%]"
                                />
                                <span className="absolute bottom-3 left-3 rounded-full bg-cream px-3 py-1 text-sm font-semibold text-spinach">{f.role.bn}</span>
                            </div>
                            <div className="p-5 md:p-6">
                                <h3 className="font-display text-heading">
                                    {f.name.bn} <span className="font-body text-caption font-normal text-ink-soft">{f.name.en}</span>
                                </h3>
                                <p className="mt-1 text-sm text-ink-soft">{f.credit}</p>
                                <blockquote className="mt-4 text-[0.9375rem]">“{f.quote}”</blockquote>
                                <p className="mt-4 border-t border-dashed border-line-strong/50 pt-3">
                                    <span className="block text-caption font-semibold text-ink-soft">{f.pledge.label}</span>
                                    <span className="block font-hand text-[1.3125rem] leading-snug text-crimson">{f.pledge.text}</span>
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    );
}
