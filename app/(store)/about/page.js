import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/store/PageHeader";
import FounderProfiles from "@/components/store/about/FounderProfiles";
import { buttonClasses } from "@/components/ui/Button";
import { CookieIcon, FlourIcon, RotiIcon } from "@/components/ui/FoodIcons";
import { SITE } from "@/lib/config/site";

export const metadata = {
    alternates: { canonical: "/about" },
    title: "আমাদের কথা",
    description: SITE.tagline.bn,
};

// Copy is an estimate in the shop owner's voice (DECISIONS D12); the client replaces it
// with their own story (docs/CONTENT-NEEDED.md). No invented years, counts or awards.
const POINTS = [
    { Icon: FlourIcon, title: "সবজি আর আটা, এটুকুই", text: "রুটির রং আসে বিটরুট আর পালংশাক থেকে। প্রতিটা খাবারের পাতায় উপকরণ লেখা থাকে।" },
    { Icon: RotiIcon, title: "অর্ডার পেয়ে বানাই", text: "আগে থেকে বানিয়ে জমিয়ে রাখি না। অর্ডার মিলিয়ে অল্প অল্প করে বানাই।" },
    { Icon: CookieIcon, title: "রোজকার খাবার", text: "সকালের নাস্তা, বাচ্চার টিফিন আর অফিসের ব্যাগের জন্য সহজ খাবার।" },
];

export default function AboutPage() {
    return (
        <>
            <PageHeader title="আমাদের কথা" intro="মিরপুরের একটা রান্নাঘর থেকে শুরু।" crumbs={[{ href: "/", label: "হোম" }, { label: "আমাদের কথা" }]} />
            <Container className="py-8 md:py-12">
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] lg:col-span-6">
                        <Image src="/images/products/bread-mixed-sliced.jpg" alt="আমাদের রান্নাঘরের কয়েক রকম পাউরুটি" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
                    </div>
                    <div className="lg:col-span-6">
                        <h2 className="font-display text-[1.75rem] leading-tight md:text-title">ঘরের রুটি, একটু অন্যরকম</h2>
                        <p className="mt-4 text-[1.0625rem] text-ink-soft">
                            {SITE.name} শুরু হয়েছে কালশী রোডের একটা রান্নাঘরে। রোজ সকালে রুটি বানানোর ঝামেলা কমাতে আমরা হাতে বেলা রুটি হালকা সেঁকে ফ্রোজেন করে দিই, বাসায় শুধু তাওয়ায় গরম করলেই হয়।
                        </p>
                        <p className="mt-3 text-[1.0625rem] text-ink-soft">
                            সাধারণ আটার পাশাপাশি বিটরুট, পালংশাক, ওটস আর লাল আটার রুটি বানাই। সাথে পাউরুটি, চিকেন মোমো, ওটস কুকিজ, কাবাব আর মিষ্টি।
                        </p>
                        <Link href="/shop" className={buttonClasses({ variant: "primary", size: "lg", className: "mt-6" })}>
                            খাবার দেখুন
                        </Link>
                    </div>
                </div>

                <FounderProfiles />

                <ul className="mt-14 grid gap-4 md:grid-cols-3 md:mt-20">
                    {POINTS.map(({ Icon, title, text }) => (
                        <li key={title} className="flex gap-4 rounded-[22px] bg-wheat p-5 md:p-6">
                            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white">
                                <Icon size={40} />
                            </span>
                            <span>
                                <span className="block font-display text-subheading">{title}</span>
                                <span className="mt-1 block text-[0.9375rem] text-ink-soft">{text}</span>
                            </span>
                        </li>
                    ))}
                </ul>
                <p className="mt-6 text-caption text-ink-soft">{SITE.healthNote.bn}</p>
            </Container>
        </>
    );
}
