// Display helpers. Display only: totals are always computed on the server.

const takaFormatter = new Intl.NumberFormat("bn-BD", {
    maximumFractionDigits: 0,
});

const bnNumber = new Intl.NumberFormat("bn-BD");

// Prices show Bangla digits (৳১২০). Returns null for unknown prices so the caller
// can render a <Placeholder> instead of a fake "৳০".
export function formatTaka(amount) {
    if (amount === null || amount === undefined || Number.isNaN(Number(amount))) {
        return null;
    }
    return `৳${takaFormatter.format(Number(amount))}`;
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
