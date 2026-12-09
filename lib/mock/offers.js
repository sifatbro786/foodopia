// Mock Offer documents for Facebook ad landing pages (/offer/[slug]).
// Phase 6: editable in admin. No invented discounts: an offer only shows a struck price
// when a real compareAtPrice exists on the product variant.
// Only lib/data/* may import this file.

export const offers = [
    {
        _id: "6750e0000000000000000001",
        slug: "spinach-roti",
        productSlug: "spinach-flatbread",
        headline: { bn: "সকালের নাস্তায় পালংশাকের রুটি, তাওয়ায় দুই মিনিট" },
        sub: { bn: "হাতে বেলা, হালকা সেঁকে ফ্রোজেন করা। বাসায় শুধু গরম তাওয়ায় সেঁকে নিন।" },
        points: [
            { bn: "পালংশাক বেটে আটার সাথে মেখে বানানো, রং সবজি থেকেই" },
            { bn: "ফ্রিজারে 3 মাস পর্যন্ত রাখা যায়" },
            { bn: "তেল ছাড়াই গরম তাওয়ায় সেঁকে খাওয়া যায়" },
            { bn: "রাত 8টার মধ্যে অর্ডারে পরদিন ঢাকায় ডেলিভারি" },
        ],
        isActive: true,
    },
    {
        _id: "6750e0000000000000000002",
        slug: "oat-cookies",
        productSlug: "oat-cookies",
        headline: { bn: "চায়ের সাথে ঘরে বেক করা ওটস কুকিজ" },
        sub: { bn: "ওটস আর আটায় বানানো মচমচে কুকিজ। কুরিয়ারে সারা দেশে পাঠাই।" },
        points: [
            { bn: "ওটস, আটা, মাখন আর মধু দিয়ে বেক করা" },
            { bn: "এয়ারটাইট বয়ামে 15 দিন, ফ্রিজে 30 দিন ভালো থাকে" },
            { bn: "200 গ্রামের প্যাকে 7টি কুকিজ" },
            { bn: "ঢাকার বাইরে কুরিয়ারে 2 থেকে 4 দিনে" },
        ],
        isActive: true,
    },
];
