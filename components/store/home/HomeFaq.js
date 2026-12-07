import Link from "next/link";
import Container from "@/components/ui/Container";
import FaqList from "@/components/store/FaqList";
import { SITE, telLink } from "@/lib/config/site";
import { buildFaq } from "@/lib/content/faq";

// Homepage FAQ teaser: the `home` items from lib/content/faq (same source as /faq).
export default function HomeFaq({ zones, settings }) {
    const items = buildFaq({ zones, settings }).filter((i) => i.home);

    return (
        <section aria-labelledby="home-faq" className="pt-14 md:pt-20">
            <Container className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                    <p className="text-sm font-semibold text-spinach">প্রশ্ন ও উত্তর</p>
                    <h2 id="home-faq" className="font-display text-[1.75rem] leading-tight md:text-title">
                        যা সবাই জানতে চান
                    </h2>
                    <p className="mt-3 text-ink-soft">
                        উত্তর না পেলে ফোন করুন:{" "}
                        <a href={telLink()} className="font-semibold text-crimson underline underline-offset-4">
                            {SITE.phone.display}
                        </a>
                    </p>
                    <Link href="/faq" className="tap mt-4 inline-block font-semibold text-spinach underline-offset-4 hover:underline">
                        সব প্রশ্ন দেখুন
                    </Link>
                </div>
                <div className="lg:col-span-8">
                    <FaqList items={items} />
                </div>
            </Container>
        </section>
    );
}
