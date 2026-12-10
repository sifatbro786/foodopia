// Mock DeliveryZone documents + delivery Setting (DECISIONS D12).
// ESTIMATES from Dhaka courier rate cards (same city / suburb / rest of Bangladesh up to 1 kg)
// and common home-kitchen practice. Confirm with the client (docs/CONTENT-NEEDED.md).
// Only lib/data/* may import this file.

export const deliveryZones = [
    {
        _id: "6750d0000000000000000001",
        slug: "dhaka-city",
        name: { bn: "ঢাকা শহর", en: "Dhaka city" },
        areasNote: { bn: "ঢাকা মেট্রোপলিটন এলাকা", en: "Dhaka Metropolitan area" },
        // Client 2026-12-10: delivered by the shop's own people (keeps the food in shape), not a courier.
        deliveredBy: "own",
        // CLIENT CONFIRMED 2026-12-08: 100 up to 1 kg, then 15 per extra kg; the +15 applies to every zone (D44).
        charge: 100,
        weightPricing: { baseGrams: 1000, perExtraKg: 15 },
        etaText: { bn: "অর্ডারের পরদিন", en: "Next day" },
        allowsPerishables: true, // dhaka_only products can go here
        codAllowed: true,
        sortOrder: 1,
        isActive: true,
    },
    {
        _id: "6750d0000000000000000002",
        slug: "dhaka-suburb",
        name: { bn: "ঢাকার আশপাশ", en: "Dhaka suburbs" },
        areasNote: {
            bn: "সাভার, কেরানীগঞ্জ, টঙ্গী, গাজীপুর, নারায়ণগঞ্জ",
            en: "Savar, Keraniganj, Tongi, Gazipur, Narayanganj",
        },
        charge: 150, // client 2026-12-08: 150 up to 1 kg
        weightPricing: { baseGrams: 1000, perExtraKg: 15 }, // client: +15 per extra kg everywhere
        etaText: { bn: "1 থেকে 2 দিন", en: "1 to 2 days" },
        allowsPerishables: false,
        codAllowed: true,
        sortOrder: 2,
        isActive: true,
    },
    {
        _id: "6750d0000000000000000003",
        slug: "outside-dhaka",
        name: { bn: "ঢাকার বাইরে (এস এ পরিবহন)", en: "Outside Dhaka (SA Paribahan)" },
        areasNote: { bn: "এস এ পরিবহনে সারা দেশে", en: "All districts by SA Paribahan" },
        // CLIENT CONFIRMED 2026-12-07: SA Paribahan, ৳250 is their current minimum rate.
        courier: { bn: "এস এ পরিবহন", en: "SA Paribahan" },
        charge: 250,
        weightPricing: { baseGrams: 1000, perExtraKg: 15 }, // client 2026-12-08: +15 per extra kg everywhere
        etaText: { bn: "2 থেকে 4 দিন", en: "2 to 4 days" },
        allowsPerishables: false,
        // CLIENT CONFIRMED 2026-12-10: the full delivery charge in advance by bKash / Nagad,
        // the rest of the bill on delivery.
        codAllowed: true,
        advanceDeliveryCharge: true,
        sortOrder: 3,
        isActive: true,
    },
];

export const deliverySettings = {
    cutoffTime: "21:00", // client 2026-12-09: orders by 9 PM go out the next day
    // Client 2026-12-10: no fixed window, delivered when it suits the buyer (picked at checkout).
    deliveryWindow: { bn: "আপনার সুবিধামতো সময়ে", en: "At a time that suits you" },
    deliveryDays: { bn: "প্রতিদিন, শুক্রবারসহ", en: "Every day, Friday included" },
    pickup: {
        enabled: true, // client 2026-12-09: pickup from Kalshi is fine
        text: { bn: "মিরপুর কালশী রোড থেকে নিজে এসে নিতে পারেন, ফোন করে আসবেন।", en: "Self pickup from Kalshi Road, Mirpur. Please call first." },
    },
};
