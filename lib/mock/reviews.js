// Mock Review documents. Only lib/data/* may import this file.
//
// SAMPLES (Sifat, 2026-12-08): the client has real reviews (Facebook) and will add them with
// photos later. Until then these placeholders show the layout. Every one has `isSample: true`;
// getReviews() drops samples when SITE_INDEXABLE=true, so they can never reach the live site
// (DECISIONS D46). No ratings on samples: an invented star score is a fake rating.
// Copy talks about taste, packing and delivery only, never about health effects.
//
// Shape = the Phase 3 Review model: product is a Product _id (or null for a shop review),
// rating 1 to 5 or null, images are plain URL strings (admin upload in Phase 6).

const CREATED = "2026-12-08T00:00:00.000Z";

function review({ n, product = null, customerName, area, body, rating = null, images = [], isFeatured = false }) {
    const seq = String(n).padStart(2, "0");
    return {
        _id: `6750e00000000000000000${seq}`,
        product,
        customerName,
        area,
        rating,
        body,
        images,
        source: null, // "facebook" | "whatsapp" | "site" for real reviews
        isSample: true,
        isApproved: true,
        isFeatured,
        sortOrder: n,
        createdAt: CREATED,
    };
}

// Product _ids from lib/mock/products.js (sequence number = position in that file).
const P = {
    beetrootFlatbread: "6750a0000000000000000002",
    spinachFlatbread: "6750a0000000000000000004",
    redRiceFlatbread: "6750a0000000000000000011",
    oatCookies: "6750a0000000000000000012",
    eggKebab: "6750a0000000000000000014",
};

export const reviews = [
    review({
        n: 1,
        product: P.spinachFlatbread,
        customerName: "নাসরিন আক্তার",
        area: "মিরপুর 10",
        body: "সকালে মেয়ের টিফিনের জন্য পালংশাকের রুটি নিই। ফ্রিজ থেকে বের করে তাওয়ায় দিলেই হয়ে যায়, রুটিও নরম থাকে। সবুজ রং দেখে প্রথমে খেতে চায়নি, এখন নিজেই চায়।",
        isFeatured: true,
    }),
    review({
        n: 2,
        product: P.oatCookies,
        customerName: "তানভীর হাসান",
        area: "উত্তরা",
        body: "অফিসে চায়ের সাথে ওটস কুকিজ খাই। বেশি মিষ্টি না, মচমচে। দ্বিতীয়বার 500 গ্রামের প্যাকেট নিলাম।",
    }),
    review({
        n: 3,
        product: P.beetrootFlatbread,
        customerName: "ফারহানা ইসলাম",
        area: "মোহাম্মদপুর",
        body: "বিটরুটের রুটির রংটা দেখার মতো। প্যাকেটে 10টাই ছিল, একটাও ভাঙা না। অর্ডারের পরদিন সকালে হাতে পেয়েছি।",
    }),
    review({
        n: 4,
        product: P.eggKebab,
        customerName: "রাশেদুল করিম",
        area: "পল্লবী",
        body: "ডিমের কাবাব এয়ার ফ্রায়ারে দিয়েছিলাম, বাইরে মচমচে, ভেতরে নরম। ঝাল বেশি না, বাচ্চারাও খেয়েছে।",
    }),
    review({
        n: 5,
        product: P.redRiceFlatbread,
        customerName: "সুমাইয়া রহমান",
        area: "ধানমন্ডি",
        body: "আম্মার জন্য লাল চালের রুটি নিয়েছিলাম। কী দিয়ে বানানো সব প্যাকেটে লেখা ছিল, তাই ডাক্তারের দেওয়া তালিকার সাথে মিলিয়ে নিতে পেরেছি।",
    }),
    review({
        n: 6,
        customerName: "শাহনাজ পারভীন",
        area: "কালশী",
        body: "WhatsApp-এ অর্ডার দিলাম, কবে বানাবে আর কখন পৌঁছাবে সব জানিয়ে দিল। খেতে একদম বাসার রুটির মতো।",
    }),
];
