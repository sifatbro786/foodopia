import { SITE, walletNumbersBn } from "@/lib/config/site";
import { chargeRuleBn } from "@/lib/checkout/delivery";
import { formatClockBn, formatTaka } from "@/lib/format";

// FAQ answers built from the same delivery data the rest of the site shows, so numbers
// never disagree. `home: true` items appear on the homepage teaser; /faq shows all.
// Estimates (DECISIONS D12) until the client confirms.
export function buildFaq({ zones, settings }) {
    const city = zones.find((z) => z.slug === "dhaka-city");
    const outside = zones.find((z) => z.slug === "outside-dhaka");
    const payments = SITE.payments.map((p) => p.bn).join(", ");
    const cutoff = formatClockBn(settings.cutoffTime);

    return [
        {
            home: true,
            q: "ফ্রোজেন রুটি কীভাবে রাখব আর গরম করব?",
            a: "ফ্রিজারে রাখুন, 3 মাস পর্যন্ত ভালো থাকে। বরফ গলানোর দরকার নেই, সরাসরি গরম তাওয়ায় দুই পাশে 30 থেকে 40 সেকেন্ড সেঁকুন। তেল লাগে না।",
        },
        {
            home: true,
            q: "পাউরুটি কতদিন ভালো থাকে?",
            a: "ঘরের তাপমাত্রায় 2 দিন, ফ্রিজে 5 দিন। বেশি দিন রাখতে চাইলে স্লাইস করে ফ্রিজারে রাখুন, টোস্ট করে খান।",
        },
        {
            home: true,
            q: "অর্ডার কবে পৌঁছাবে?",
            a: `${cutoff}র মধ্যে অর্ডার করলে পরদিন ${settings.deliveryWindow.bn} ঢাকা শহরে আমরা নিজেরাই পৌঁছে দিই।${city ? ` ঢাকা শহরে চার্জ ${chargeRuleBn(city) || formatTaka(city.charge)}।` : ""}`,
        },
        {
            home: true,
            q: "ঢাকার বাইরে কি পাঠান?",
            a: `কুকিজ আর মধু ও বাদাম ${outside?.courier ? `${outside.courier.bn}ে` : "কুরিয়ারে"} সারা দেশে যায়${outside ? `, চার্জ ${formatTaka(outside.charge)}, ${outside.etaText.bn} লাগে` : ""}। ফ্রোজেন আর তাজা খাবার শুধু ঢাকা শহরে।`,
        },
        {
            home: true,
            q: "কীভাবে টাকা দেব?",
            a: `${payments}। বিকাশ বা নগদে দিলে ${walletNumbersBn()} নম্বরে Send Money করে Transaction ID চেকআউটে লিখবেন। ঢাকার বাইরের অর্ডারে পুরো ডেলিভারি চার্জ আগে পাঠাতে হয়, বাকি টাকা পণ্য হাতে পেয়ে।`,
        },
        {
            home: true,
            q: "খাবারে কী কী থাকে?",
            a: "প্রতিটা খাবারের পাতায় উপকরণ লেখা থাকে, কোনটায় গম, ডিম, দুধ, সয়া বা বাদাম আছে তাও। অ্যালার্জি থাকলে অর্ডারের আগে ফোনে জিজ্ঞেস করুন।",
        },
        {
            q: "অর্ডার বদলাতে বা বাতিল করতে চাই।",
            a: "রান্না শুরুর আগে ফোন বা WhatsApp করলে বদলানো বা বাতিল করা যায়। সাধারণত ডেলিভারির আগের দিন সন্ধ্যায় রান্না শুরু হয়।",
        },
        {
            q: "নিজে এসে নিতে পারব?",
            a: settings.pickup?.enabled ? settings.pickup.text.bn : "এখন শুধু হোম ডেলিভারি দিই।",
        },
        {
            q: "খাবারে সমস্যা থাকলে কী করব?",
            a: "ভুল বা নষ্ট খাবার পেলে পার্সেল হাতে পাওয়ার সাথে সাথেই আমাদের WhatsApp নম্বরে ভিডিও কল করে দেখান। আমরা বদলে দেব বা টাকা ফেরত দেব। বিস্তারিত রিটার্ন নীতিতে আছে।",
        },
        {
            q: "ডায়াবেটিস বা প্রেশার থাকলে কি এগুলো খাওয়া যাবে?",
            a: SITE.healthNote.bn,
        },
    ];
}
