import "server-only";
import { resolveCartLines } from "@/lib/cart/resolve";
import { getDeliveryInfo } from "@/lib/data/delivery";
import { deliveryChargeFor } from "@/lib/checkout/delivery";
import { PAYMENT_METHODS } from "@/lib/checkout/rules";

// Checkout totals, computed on the server only. Phase 3 order creation calls this same
// function so the preview the buyer saw and the stored order can never disagree.
// `payment` decides what is sent now: bKash / Nagad pay the whole total up front; cash on delivery
// pays nothing now, except outside Dhaka where the delivery charge goes in advance.
export async function previewCheckout({ lines, zoneSlug, payment = "cod" }) {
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
    const method = PAYMENT_METHODS.includes(payment) ? payment : "cod";
    let payNow = 0;
    if (zone && method !== "cod") payNow = total;
    else if (zone?.advanceDeliveryCharge) payNow = deliveryCharge;
    const payOnDelivery = zone ? total - payNow : null;

    return {
        ...cart,
        zone: zone ? { slug: zone.slug, name: zone.name, etaText: zone.etaText, advanceDeliveryCharge: Boolean(zone.advanceDeliveryCharge) } : null,
        deliveryCharge,
        shipWeightGrams: shipWeight,
        total,
        payment: method,
        payNow,
        payOnDelivery,
        blocked,
        canOrder: Boolean(zone) && cart.itemCount > 0 && blocked.length === 0 && cart.lines.every((l) => l.available),
    };
}
