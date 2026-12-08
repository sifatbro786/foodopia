import { formatTaka } from "@/lib/format";

// Delivery charge rules (D44). Pure: the server uses deliveryChargeFor() for totals; the
// storefront uses chargeLabel() / chargeRuleBn() only to describe the rule.
//
// A zone with `weightPricing` charges `charge` up to baseGrams, then perExtraKg for every started
// kilogram above it (courier convention: 1.2 kg over a 1 kg base = 1 extra kg).
//   Dhaka city: 100 up to 1 kg, +15 per kg after  ->  1 kg = 100, 1.2 kg = 115, 2.4 kg = 130.
// Zones without it charge `charge` flat.

export function deliveryChargeFor(zone, weightGrams) {
    if (!zone) return null;
    const rule = zone.weightPricing;
    if (!rule) return zone.charge;
    const grams = Number.isFinite(weightGrams) && weightGrams > 0 ? weightGrams : 0;
    const extraKg = Math.ceil(Math.max(0, grams - rule.baseGrams) / 1000);
    return zone.charge + extraKg * rule.perExtraKg;
}

// Short label for a select option or a price cell: "৳100 থেকে" for weight-priced zones.
export function chargeLabel(zone) {
    return zone.weightPricing ? `${formatTaka(zone.charge)} থেকে` : formatTaka(zone.charge);
}

// One line describing the rule, or null for flat zones.
export function chargeRuleBn(zone) {
    const rule = zone.weightPricing;
    if (!rule) return null;
    return `${rule.baseGrams / 1000} কেজি পর্যন্ত ${formatTaka(zone.charge)}, এরপর প্রতি কেজিতে ${formatTaka(rule.perExtraKg)} করে যোগ হয়`;
}
