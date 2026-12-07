import Link from "next/link";
import Container from "@/components/ui/Container";
import { SITE } from "@/lib/config/site";
import { formatClockBn, formatTaka } from "@/lib/format";

// Short FAQ teaser. Native <details> so it works without JS and is keyboard friendly.
// Answers read the same delivery data the notebook uses, so numbers never disagree.
export default function HomeFaq({ zones, settings }) {
    const city = zones.find((z) => z.slug === "dhaka-city");
    const outside = zones.find((z) => z.slug === "outside-dhaka");
    const payments = SITE.payments.map((p) => p.bn).join(", ");

    const items = [
        {
            q: "ফ্রোজেন রুটি কীভাবে রাখব আর গরম করব?",
            a: "ফ্রিজারে রাখুন, ৩০ দিন পর্যন্ত ভালো থাকে। খাওয়ার সময় বরফ গলানোর দরকার নেই, সরাসরি গরম তাওয়ায় দুই পাশে ৩০ থেকে ৪০ সেকেন্ড সেঁকুন।",
        },
        {
            q: "পাউরুটি কতদিন ভালো থাকে?",
            a: "ঘরের তাপমাত্রায় ২ দিন, ফ্রিজে ৫ দিন। বেশি দিন রাখতে চাইলে স্লাইস করে ফ্রিজারে রাখুন, টোস্ট করে খান।",
        },
        {
            q: "অর্ডার কবে পৌঁছাবে?",
            a: `${formatClockBn(settings.cutoffTime)}র মধ্যে অর্ডার করলে পরদিন ${settings.deliveryWindow.bn} এর মধ্যে ঢাকা শহরে পৌঁছে দিই।${city ? ` ঢাকা শহরে চার্জ ${formatTaka(city.charge)}।` : ""}`,
        },
        {
            q: "ঢাকার বাইরে কি পাঠান?",
            a: `কুকিজ আর মধু ও বাদাম কুরিয়ারে সারা দেশে যায়${outside ? `, চার্জ ${formatTaka(outside.charge)}, ${outside.etaText.bn} লাগে` : ""}। ফ্রোজেন আর তাজা খাবার শুধু ঢাকা শহরে।`,
        },
        {
            q: "কীভাবে টাকা দেব?",
            a: `${payments}। ঢাকার বাইরের অর্ডারে ডেলিভারি চার্জ আগে পাঠাতে হয়।`,
        },
        {
            q: "খাবারে কী কী থাকে?",
            a: "প্রতিটা খাবারের পাতায় উপকরণ আর কোন খাবারে গম, ডিম, দুধ, সয়া বা বাদাম আছে তা লেখা থাকে। অ্যালার্জি থাকলে অর্ডারের আগে ফোনে জিজ্ঞেস করুন।",
        },
    ];

    return (
        <section aria-labelledby="home-faq" className="border-t border-line py-12 md:py-16">
            <Container className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                    <p className="font-hand text-subheading text-leaf">যা সবাই জিজ্ঞেস করেন</p>
                    <h2 id="home-faq" className="font-display text-heading md:text-title">
                        সাধারণ প্রশ্ন
                    </h2>
                    <p className="mt-3 text-sm text-ink-soft">
                        উত্তর না পেলে{" "}
                        <a href={`tel:${SITE.phone.e164}`} className="font-semibold text-leaf underline underline-offset-4">
                            {SITE.phone.display}
                        </a>{" "}
                        নম্বরে ফোন করুন।
                    </p>
                </div>
                <div className="lg:col-span-8">
                    {items.map((item) => (
                        <details key={item.q} className="group border-b border-dashed border-line-strong/60 py-1">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3.5 font-semibold [&::-webkit-details-marker]:hidden">
                                {item.q}
                                <span aria-hidden="true" className="font-display text-heading leading-none text-maroon transition-transform group-open:rotate-45">
                                    +
                                </span>
                            </summary>
                            <p className="pb-4 text-ink-soft">{item.a}</p>
                        </details>
                    ))}
                    <Link href="/faq" className="mt-5 inline-block font-semibold text-leaf underline-offset-4 hover:underline">
                        সব প্রশ্ন দেখুন
                    </Link>
                </div>
            </Container>
        </section>
    );
}
