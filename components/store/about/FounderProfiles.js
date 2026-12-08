import Image from "next/image";
import { CheckIcon } from "@/components/ui/FoodIcons";
import { SITE } from "@/lib/config/site";
import { FOUNDERS } from "@/lib/content/founders";

// About page: full bios of the two owners, photo and text side by side, sides swapped for the
// second person. The photo sticks while the bio scrolls on desktop.
export default function FounderProfiles() {
    return (
        <section id="founders" aria-labelledby="about-founders" className="scroll-mt-6 pt-14 md:pt-20">
            <p className="text-sm font-semibold text-spinach">যাঁদের হাতে {SITE.name}</p>
            <h2 id="about-founders" className="mt-1 font-display text-[1.75rem] leading-tight md:text-title">
                একজন শেফ, একজন চিকিৎসক
            </h2>

            <div className="mt-8 space-y-14 md:space-y-20">
                {FOUNDERS.map((f, i) => (
                    <article key={f.slug} aria-labelledby={`founder-${f.slug}`} className="grid gap-6 lg:grid-cols-12 lg:gap-12">
                        <div className={`lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
                            <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-wheat lg:sticky lg:top-6">
                                <Image src={f.photo.src} alt={f.photo.alt} fill sizes="(min-width: 1024px) 480px, (min-width: 640px) 80vw, 100vw" className="object-cover object-[center_25%]" />
                                <span className="absolute bottom-4 left-4 rounded-full bg-cream px-3.5 py-1.5 text-sm font-semibold text-spinach">{f.role.bn}</span>
                            </div>
                        </div>

                        <div className="lg:col-span-7 lg:pt-2">
                            <h3 id={`founder-${f.slug}`} className="font-display text-[2rem] leading-tight md:text-title">
                                {f.name.bn} <span className="font-body text-base font-normal text-ink-soft">{f.name.en}</span>
                            </h3>

                            <ul className="mt-4 space-y-2 text-[0.9375rem]">
                                {f.training.map((t) => (
                                    <li key={t} className="flex gap-2.5">
                                        <CheckIcon tick="#FFFFFF" className="mt-1 shrink-0 text-spinach" />
                                        {t}
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-6 space-y-3 text-[1.0625rem] text-ink-soft">
                                {f.bio.map((p) => (
                                    <p key={p.slice(0, 24)}>{p}</p>
                                ))}
                            </div>

                            <p className="mt-6 text-sm font-semibold">{f.focusLabel}</p>
                            <ul className="mt-2 flex flex-wrap gap-2">
                                {f.focus.map((t) => (
                                    <li key={t} className="rounded-full bg-spinach-tint px-3 py-1 text-sm text-spinach">
                                        {t}
                                    </li>
                                ))}
                            </ul>

                            <p className="mt-8 border-l-4 border-crimson pl-4">
                                <span className="block text-caption font-semibold text-ink-soft">{f.pledge.label}</span>
                                <span className="block font-hand text-[1.625rem] leading-snug text-crimson md:text-[1.875rem]">{f.pledge.text}</span>
                            </p>
                        </div>
                    </article>
                ))}
            </div>

            <p className="mt-14 border-t border-line pt-6 font-display text-[1.5rem] leading-snug text-crimson md:text-heading">
                {SITE.name}: {SITE.motto.en}
            </p>
        </section>
    );
}
