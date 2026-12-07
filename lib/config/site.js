// Store identity. The ONLY place the brand name, phones, address and socials live.
// Components import SITE; nothing else hardcodes these values.
// Values marked "confirm" are listed in docs/CONTENT-NEEDED.md.

export const SITE = {
    name: "Foodopia",
    nameBn: "ফুডোপিয়া",
    // Shown under the logo and in metadata. Factual, no health claims.
    tagline: {
        bn: "মিরপুরের রান্নাঘরে ঘরে তৈরি রুটি, পাউরুটি, কুকিজ আর কাবাব",
        en: "Homemade breads, flatbreads, cookies and kebabs from a Mirpur kitchen",
    },
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

    // Facebook page number. The "Diet Food Wraps" ad shows 01355-236629; confirm which is primary.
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

    address: {
        bn: "কালশী রোড, মিরপুর, ঢাকা ১২১৬",
        en: "Kalshi Road, Mirpur, Dhaka 1216",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Kalshi+Road+Mirpur+Dhaka+1216",
    },

    socials: {
        facebook: "https://www.facebook.com/inn.healthyfood",
        messenger: "https://m.me/inn.healthyfood",
    },

    // From the Facebook page intro. Charges, days and cutoff are still unknown.
    delivery: {
        short: {
            bn: "ঢাকা শহরে হোম ডেলিভারি, সারা দেশে কুরিয়ার",
            en: "Home delivery in Dhaka city, courier across Bangladesh",
        },
    },

    logo: {
        src: "/images/brand/logo-badge.png",
        width: 494,
        height: 424,
        alt: "Foodopia",
    },
};

export function whatsappLink(message) {
    const base = `https://wa.me/${SITE.whatsapp.number}`;
    return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function telLink() {
    return `tel:${SITE.phone.e164}`;
}
