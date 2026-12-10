// Store identity. The ONLY place the brand name, phones, address and socials live.
// Components import SITE; nothing else hardcodes these values.
// Values marked "confirm" are listed in docs/CONTENT-NEEDED.md.

// Absolute base for metadataBase, canonical URLs, sitemap and share cards. Server-only use:
// the VERCEL_* system variables are not inlined into client bundles.
function siteUrl() {
    if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
    const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
    return host ? `https://${host}` : "http://localhost:3000";
}

export const SITE = {
    name: "Foodopia",
    nameBn: "ফুডোপিয়া",
    // Shown under the logo and in metadata. Factual, no health claims.
    tagline: {
        bn: "মিরপুরের রান্নাঘরে ঘরে তৈরি রুটি, পাউরুটি, কুকিজ আর কাবাব",
        en: "Homemade breads, flatbreads, cookies and kebabs from a Mirpur kitchen",
    },
    url: siteUrl(),

    // Primary = the Facebook page number (Sifat: "the first one listed is primary").
    // An older ad shows 01355-236629; not used anywhere.
    phone: {
        display: "01348-319618",
        e164: "+8801348319618",
    },
    whatsapp: {
        display: "01348-319618",
        // wa.me wants digits only with country code, no plus.
        number: "8801348319618",
    },
    email: "foodopia.an@gmail.com",
    // Client 2026-12-09: phone and WhatsApp orders are taken round the clock.
    hours: { bn: "প্রতিদিন 24 ঘণ্টা অর্ডার নেওয়া হয়", en: "Orders taken 24 hours, every day" },

    address: {
        bn: "কালশী রোড, মিরপুর, ঢাকা 1216",
        en: "Kalshi Road, Mirpur, Dhaka 1216",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Kalshi+Road+Mirpur+Dhaka+1216",
    },

    // Footer shows an icon for each. An empty URL still shows the icon, but not as a link
    // (Sifat fills Instagram / YouTube when the client sends them).
    socials: {
        facebook: "https://www.facebook.com/inn.healthyfood",
        messenger: "https://m.me/inn.healthyfood",
        instagram: "",
        youtube: "",
    },

    // The owners' own line (founder bios, 2026-12-08). English only, as they wrote it.
    motto: { en: "Where Taste Meets Health" },

    // From the Facebook page intro. Charges, days and cutoff are still unknown.
    delivery: {
        short: {
            bn: "ঢাকা শহরে হোম ডেলিভারি, সারা দেশে কুরিয়ার",
            en: "Home delivery in Dhaka city, courier across Bangladesh",
        },
    },

    // Client 2026-12-10: both numbers have bKash AND Nagad, both PERSONAL accounts, no trade
    // licence. So online payment is "Send Money + TrxID", checked by hand; no gateway (D51).
    // Order as the client listed them.
    wallets: [
        { display: "01915-167044", number: "01915167044" },
        { display: "01348-319618", number: "01348319618" },
    ],
    payments: [
        { id: "cod", bn: "ক্যাশ অন ডেলিভারি", en: "Cash on delivery" },
        { id: "bkash", bn: "বিকাশ", en: "bKash" },
        { id: "nagad", bn: "নগদ", en: "Nagad" },
    ],

    // Standard food-site disclaimer. No treat / cure / control claims anywhere on the site.
    healthNote: {
        bn: "আমাদের খাবার কোনো রোগের ওষুধ বা চিকিৎসা নয়। ডায়াবেটিস, উচ্চ রক্তচাপ বা অন্য কোনো অসুখ থাকলে কী খাবেন, তা আপনার ডাক্তার বা পুষ্টিবিদের পরামর্শে ঠিক করুন।",
        en: "Our food is not a medicine or treatment. If you have diabetes, high blood pressure or another condition, follow your doctor's or dietitian's advice on what to eat.",
    },

    logo: {
        src: "/images/brand/logo-badge.png",
        width: 494,
        height: 424,
        alt: "Foodopia",
    },
};

// Logo width for a given display height, keeping the file's aspect ratio.
export function logoWidth(height) {
    return Math.round((height * SITE.logo.width) / SITE.logo.height);
}

export function whatsappLink(message) {
    const base = `https://wa.me/${SITE.whatsapp.number}`;
    return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

// "01915-167044 বা 01348-319618" for payment instructions.
export function walletNumbersBn() {
    return SITE.wallets.map((w) => w.display).join(" বা ");
}

export function telLink() {
    return `tel:${SITE.phone.e164}`;
}
