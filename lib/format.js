// Display helpers. Display only: totals are always computed on the server.

const takaFormatter = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
});

// English digits on purpose (DECISIONS D31): Bangla 1 / 0 / 9 are easy to confuse at small sizes.
const bnNumber = new Intl.NumberFormat("en-US");

// Prices show English digits (৳120, ৳1,080). Returns null for unknown prices so the caller
// can render a <Placeholder> instead of a fake "৳0".
export function formatTaka(amount) {
    if (amount === null || amount === undefined || Number.isNaN(Number(amount))) {
        return null;
    }
    return `৳${takaFormatter.format(Number(amount))}`;
}

// Price of one piece in a pack: 250 / 7 -> "৳35.7", 150 / 5 -> "৳30". Null for single items.
// One decimal on purpose: the client's menu quotes per-piece prices like ৳37.5.
export function formatPerPiece(price, pcs) {
    if (typeof price !== "number" || !pcs || pcs < 2) return null;
    const each = Math.round((price / pcs) * 10) / 10;
    return `৳${bnNumber.format(each)}`;
}

export function formatNumberBn(value) {
    if (value === null || value === undefined) return null;
    return bnNumber.format(Number(value));
}

const STORAGE_LABELS = {
    frozen: { bn: "ফ্রোজেন", en: "Frozen" },
    chilled: { bn: "ফ্রিজে রাখুন", en: "Chilled" },
    ambient: { bn: "সাধারণ তাপমাত্রা", en: "Room temp" },
};

export function storageLabel(storage) {
    return STORAGE_LABELS[storage] || null;
}

// 600 -> "600 গ্রাম", 1200 -> "1.2 কেজি"
export function formatWeightBn(grams) {
    if (!grams) return null;
    if (grams >= 1000) return `${bnNumber.format(grams / 1000)} কেজি`;
    return `${bnNumber.format(grams)} গ্রাম`;
}

// Shelf life: 90 -> "3 মাস", 15 -> "15 দিন". Whole months only from 60 days, so 30 stays "30 দিন".
export function formatShelfLifeBn(days) {
    if (!days) return null;
    if (days >= 60 && days % 30 === 0) return `${bnNumber.format(days / 30)} মাস`;
    return `${bnNumber.format(days)} দিন`;
}

// "20:00" -> "রাত 8টা", "10:30" -> "সকাল 10টা 30 মিনিট". Pure string work, no Date
// (Date in Server Components breaks prerender under cacheComponents).
export function formatClockBn(hhmm) {
    const [h, m] = String(hhmm).split(":").map(Number);
    if (Number.isNaN(h)) return null;
    const part = h < 5 ? "রাত" : h < 12 ? "সকাল" : h < 16 ? "দুপুর" : h < 18 ? "বিকেল" : h < 19 ? "সন্ধ্যা" : "রাত";
    const h12 = h % 12 === 0 ? 12 : h % 12;
    const mins = m ? ` ${bnNumber.format(m)} মিনিট` : "";
    return `${part} ${bnNumber.format(h12)}টা${mins}`;
}
