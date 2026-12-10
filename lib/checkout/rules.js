// Checkout validation rules. Pure (no server-only imports): the checkout form uses them for
// instant feedback and POST /api/checkout/preview runs the same rules on the server.
// zod replaces the hand-written checks in Phase 3; the rules stay the same.

export const PAYMENT_METHODS = ["cod", "bkash", "nagad"];
// Wallets a Send Money can come from. With bKash / Nagad as the payment method the wallet is the
// method itself; with cash on delivery outside Dhaka the buyer still sends the advance and says which.
export const WALLETS = [
    { value: "bkash", bn: "বিকাশ" },
    { value: "nagad", bn: "নগদ" },
];
const WALLET_VALUES = WALLETS.map((w) => w.value);
// Dhaka city is delivered by the shop's own people at a time that suits the buyer (client
// 2026-12-10). A rough slot is enough for the rider to plan; the exact time is fixed on the call.
export const DELIVERY_TIMES = [
    { value: "any", bn: "যেকোনো সময়" },
    { value: "morning", bn: "সকালে" },
    { value: "noon", bn: "দুপুরে" },
    { value: "afternoon", bn: "বিকেলে" },
    { value: "evening", bn: "সন্ধ্যায়" },
];
const DELIVERY_TIME_VALUES = DELIVERY_TIMES.map((t) => t.value);
const BD_MOBILE = /^01[3-9]\d{8}$/;
const TRX_ID = /^[A-Za-z0-9]{8,12}$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

// "+880 1348-319618", "8801348319618", "01348 319618" -> "01348319618". Returns "" if invalid.
export function normalizeBdPhone(input) {
    let digits = String(input || "").replace(/[\s\-().]/g, "");
    if (digits.startsWith("+")) digits = digits.slice(1);
    if (digits.startsWith("880")) digits = digits.slice(2);
    else if (digits.startsWith("88")) digits = digits.slice(2);
    return BD_MOBILE.test(digits) ? digits : "";
}

// An online payment or an advance delivery charge needs a bKash / Nagad transaction id.
export function needsTrxId(payment, zone) {
    return payment !== "cod" || Boolean(zone?.advanceDeliveryCharge);
}

// Cash on delivery + advance delivery charge: the method does not say which wallet got the money.
export function needsWalletChoice(payment, zone) {
    return payment === "cod" && Boolean(zone?.advanceDeliveryCharge);
}

function text(v, max) {
    return String(v ?? "").trim().slice(0, max);
}

// Returns { values, errors }. errors is {} when valid. Messages are Bangla, shown under fields.
export function validateCheckout(input, { zone, zoneSlugs }) {
    const values = {
        name: text(input.name, 60),
        phone: normalizeBdPhone(input.phone),
        zoneSlug: text(input.zoneSlug, 40),
        area: text(input.area, 80),
        address: text(input.address, 300),
        note: text(input.note, 300),
        deliveryDate: text(input.deliveryDate, 10),
        deliveryTime: text(input.deliveryTime, 10) || "any",
        payment: text(input.payment, 10),
        trxId: text(input.trxId, 12).toUpperCase(),
        // The sender is often a relative's or a shop's wallet, not the order phone, and the owner
        // matches payments by sender + amount in the wallet SMS, where a mistyped TrxID still shows.
        senderPhone: normalizeBdPhone(input.senderPhone),
        wallet: text(input.wallet, 10),
    };
    const errors = {};

    if (values.name.length < 2) errors.name = "আপনার নাম লিখুন";
    if (!values.phone) errors.phone = "11 সংখ্যার সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)";
    if (!zoneSlugs.includes(values.zoneSlug)) errors.zoneSlug = "ডেলিভারি এলাকা বাছুন";
    if (values.area.length < 2) errors.area = "থানা বা এলাকার নাম লিখুন";
    if (values.address.length < 10) errors.address = "বাসা, রোড আর এলাকা মিলিয়ে পুরো ঠিকানা লিখুন";
    if (zone?.slug === "dhaka-city" && !ISO_DATE.test(values.deliveryDate)) errors.deliveryDate = "ডেলিভারির দিন বাছুন";
    if (zone?.slug === "dhaka-city" && !DELIVERY_TIME_VALUES.includes(values.deliveryTime)) {
        errors.deliveryTime = "ডেলিভারির সময় বাছুন";
    }
    if (zone?.slug !== "dhaka-city") values.deliveryTime = "";
    if (!PAYMENT_METHODS.includes(values.payment)) errors.payment = "পেমেন্টের উপায় বাছুন";
    if (needsTrxId(values.payment, zone)) {
        if (needsWalletChoice(values.payment, zone)) {
            if (!WALLET_VALUES.includes(values.wallet)) errors.wallet = "বিকাশে না নগদে পাঠিয়েছেন, বাছুন";
        } else {
            values.wallet = values.payment;
        }
        if (!values.senderPhone) errors.senderPhone = "যে নম্বর থেকে টাকা পাঠিয়েছেন সেটা দিন (01XXXXXXXXX)";
        if (!TRX_ID.test(values.trxId)) errors.trxId = "বিকাশ বা নগদের Transaction ID দিন (8 থেকে 12 অক্ষর)";
    } else {
        // Hidden fields can still hold typed values after the buyer switches back to cash.
        values.trxId = "";
        values.senderPhone = "";
        values.wallet = "";
    }
    return { values, errors };
}
