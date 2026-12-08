import "server-only";
import { resolveCartLines } from "@/lib/cart/resolve";
import { getDeliveryInfo } from "@/lib/data/delivery";
import { deliveryChargeFor } from "@/lib/checkout/delivery";

// Checkout totals, computed on the server only. Phase 3 order creation calls this same
// function so the preview the buyer saw and the stored order can never disagree.
export async function previewCheckout({ lines, zoneSlug }) {
    const [cart, delivery] = await Promise.all([resolveCartLines(lines), getDeliveryInfo()]);
    const zone = delivery.zones.find((z) => z.slug === zoneSlug) || null;

    // Perishables cannot travel by courier: block them for zones that do not allow them.
    const blocked = zone
        ? cart.lines.filter((l) => l.available && l.deliveryScope === "dhaka_only" && !zone.allowsPerishables).map((l) => l.variantId)
        : [];

    // Weight of the items that will actually ship (blocked lines are removed before ordering).
    const blockedSet = new Set(blocked);
    const shipWeight = cart.lines.filter((l) => l.available && !blockedSet.has(l.variantId)).reduce((n, l) => n + l.unitWeightGrams * l.qty, 0);
    const deliveryCharge = deliveryChargeFor(zone, shipWeight);
    const total = zone ? cart.subtotal + deliveryCharge : null;
    // Outside Dhaka: the delivery charge is paid in advance by bKash / Nagad.
    const payNow = zone?.advanceDeliveryCharge ? deliveryCharge : 0;

    return {
        ...cart,
        zone: zone ? { slug: zone.slug, name: zone.name, etaText: zone.etaText, advanceDeliveryCharge: Boolean(zone.advanceDeliveryCharge) } : null,
        deliveryCharge,
        shipWeightGrams: shipWeight,
        total,
        payNow,
        blocked,
        canOrder: Boolean(zone) && cart.itemCount > 0 && blocked.length === 0 && cart.lines.every((l) => l.available),
    };
}
