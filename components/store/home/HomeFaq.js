import Container from "@/components/ui/Container";
import { SITE, telLink } from "@/lib/config/site";
import { formatClockBn, formatTaka } from "@/lib/format";

// Native <details>: works without JS and with the keyboard.
// Answers read the same delivery data as DeliveryBand, so numbers never disagree.
export default function HomeFaq({ zones, settings }) {
    const city = zones.find((z) => z.slug === "dhaka-city");
    const outside = zones.find((z) => z.slug === "outside-dhaka");
    const payments = SITE.payments.map((p) => p.bn).join(", ");

    const items = [
        {
            q: "ফ্রোজেন রুটি কীভাবে রাখব আর গরম করব?",
            a: "ফ্রিজারে রাখুন, 30 দিন পর্যন্ত ভালো থাকে। বরফ গলানোর দরকার নেই, সরাসরি গরম তাওয়ায় দুই পাশে 30 থেকে 40 সেকেন্ড সেঁকুন। তেল লাগে না।",
        },
        {
            q: "পাউরুটি কতদিন ভালো থাকে?",
            a: "ঘরের তাপমাত্রায় 2 দিন, ফ্রিজে 5 দিন। বেশি দিন রাখতে চাইলে স্লাইস করে ফ্রিজারে রাখুন, টোস্ট করে খান।",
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
            a: "প্রতিটা খাবারের পাতায় উপকরণ লেখা থাকে, কোনটায় গম, ডিম, দুধ, সয়া বা বাদাম আছে তাও। অ্যালার্জি থাকলে অর্ডারের আগে ফোনে জিজ্ঞেস করুন।",
        },
    ];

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
                </div>
                <div className="space-y-3 lg:col-span-8">
                    {items.map((item) => (
                        <details key={item.q} className="group rounded-2xl bg-white px-5 ring-1 ring-line open:ring-spinach/40">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                                {item.q}
                                <span
                                    aria-hidden="true"
                                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-spinach-tint text-lg leading-none text-spinach transition-transform group-open:rotate-45"
                                >
                                    +
                                </span>
                            </summary>
                            <p className="pb-5 text-ink-soft">{item.a}</p>
                        </details>
                    ))}
                </div>
            </Container>
        </section>
    );
}
