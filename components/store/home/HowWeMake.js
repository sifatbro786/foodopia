import Image from "next/image";
import Container from "@/components/ui/Container";
import { FlourIcon, RollingPinIcon, SnowflakeIcon } from "@/components/ui/FoodIcons";

// The client's own photos only (docs/ASSETS.md "real").
const STEPS = [
    {
        Icon: FlourIcon,
        title: "আটা আর সবজি",
        text: "বিটরুট আর পালংশাক বেটে আটার সাথে মাখি। রুটির রং আর স্বাদ সবজি থেকেই আসে।",
    },
    {
        Icon: RollingPinIcon,
        title: "হাতে বেলা, হালকা সেঁকা",
        text: "অর্ডার আসার পর প্রতিটা রুটি হাতে বেলে তাওয়ায় হালকা সেঁকে নিই।",
    },
    {
        Icon: SnowflakeIcon,
        title: "ঠান্ডা করে ফ্রোজেন",
        text: "ঠান্ডা হলে প্যাক করে ফ্রিজারে রাখি। বাসায় গরম তাওয়ায় দুই মিনিটেই তৈরি।",
    },
];

export default function HowWeMake() {
    return (
        <section aria-labelledby="home-how" className="pt-14 md:pt-20">
            <Container>
                <div className="grid overflow-hidden rounded-[22px] bg-wheat md:rounded-block lg:grid-cols-2">
                    <div className="relative grid min-h-[300px] grid-cols-3 grid-rows-2 gap-2 p-2 lg:min-h-[520px] lg:p-3">
                        <div className="relative col-span-2 row-span-2 overflow-hidden rounded-2xl">
                            <Image src="/images/products/bread-mixed-sliced.jpg" alt="কয়েক রকম কাটা পাউরুটি" fill sizes="(min-width: 1024px) 400px, 66vw" className="object-cover" />
                        </div>
                        <div className="relative overflow-hidden rounded-2xl">
                            <Image src="/images/products/roti-red-stack.jpg" alt="বিটরুটের রুটি" fill sizes="(min-width: 1024px) 200px, 33vw" className="object-cover" />
                        </div>
                        <div className="relative overflow-hidden rounded-2xl">
                            <Image src="/images/products/oat-cookies-01.jpg" alt="ওটস কুকিজ" fill sizes="(min-width: 1024px) 200px, 33vw" className="object-cover" />
                        </div>
                    </div>

                    <div className="p-6 md:p-10 lg:p-12">
                        <p className="text-sm font-semibold text-spinach">আমাদের রান্নাঘর</p>
                        <h2 id="home-how" className="font-display text-[1.75rem] leading-tight md:text-title">
                            কারখানা নয়, মিরপুরের একটা রান্নাঘর
                        </h2>
                        <p className="mt-3 text-ink-soft">প্রতিদিনের অর্ডার মিলিয়ে অল্প অল্প করে বানাই। প্যাকেটে উপকরণ আর বানানোর তারিখ লেখা থাকে।</p>

                        <ol className="mt-8 space-y-6">
                            {STEPS.map(({ Icon, title, text }, i) => (
                                <li key={title} className="flex gap-4">
                                    <span className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white shadow-[0_6px_16px_-10px_rgb(28_36_29/0.35)]">
                                        <Icon size={44} />
                                        <span className="absolute -top-2 -left-2 flex h-6 w-6 items-center justify-center rounded-full bg-crimson text-xs font-bold text-white">
                                            {["১", "২", "৩"][i]}
                                        </span>
                                    </span>
                                    <span>
                                        <span className="block font-display text-subheading">{title}</span>
                                        <span className="block text-[0.9375rem] text-ink-soft">{text}</span>
                                    </span>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </Container>
        </section>
    );
}
