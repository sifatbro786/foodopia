import { fail, ok } from "@/lib/api/response";
import { parseCartInput } from "@/lib/cart/resolve";
import { previewCheckout } from "@/lib/checkout/preview";
import { validateCheckout } from "@/lib/checkout/rules";
import { getDeliveryInfo } from "@/lib/data/delivery";

// POST /api/checkout/preview
//   { lines: [{ variantId, qty }], zoneSlug, payment?, customer? }
// Without `customer`: totals for the chosen zone (summary panel).
// With `customer`: also validates the form with the shared rules. Phase 1C stops here
// (no order is saved); Phase 3/4 turns the valid case into order creation.
// Phase 3: Mongo TTL rate limit, Origin check, idempotency key.

const MAX_BODY_BYTES = 24 * 1024;

export async function POST(request) {
    if (Number(request.headers.get("content-length") || 0) > MAX_BODY_BYTES) {
        return fail("PAYLOAD_TOO_LARGE", "Request is too large", { status: 413 });
    }

    let body;
    try {
        body = await request.json();
    } catch {
        return fail("INVALID_JSON", "Body must be JSON");
    }

    const parsed = parseCartInput(body);
    if (parsed.error) {
        return fail("VALIDATION_ERROR", "Invalid cart", { status: 422, fields: { [parsed.error.field]: parsed.error.message } });
    }
    if (!parsed.lines.length) return fail("EMPTY_CART", "Cart is empty", { status: 422 });

    const zoneSlug = typeof body.zoneSlug === "string" ? body.zoneSlug : "";
    // On submit the validated customer.payment wins, so the totals match the method being checked.
    const payment = body.customer && typeof body.customer === "object" ? body.customer.payment : body.payment;
    const summary = await previewCheckout({ lines: parsed.lines, zoneSlug, payment: typeof payment === "string" ? payment : "cod" });

    if (body.customer && typeof body.customer === "object") {
        const { zones } = await getDeliveryInfo();
        const zone = zones.find((z) => z.slug === zoneSlug);
        const { values, errors } = validateCheckout({ ...body.customer, zoneSlug }, { zone, zoneSlugs: zones.map((z) => z.slug) });
        if (Object.keys(errors).length) {
            return fail("VALIDATION_ERROR", "Please fix the highlighted fields", { status: 422, fields: errors });
        }
        if (!summary.canOrder) {
            return fail("CART_NOT_ORDERABLE", "Some items cannot be delivered to this area", { status: 409 });
        }
        // Phase 4: create the order here (idempotent) and return its number + guest token.
        return ok({ ...summary, customer: { name: values.name, phone: values.phone, area: values.area, payment: values.payment, deliveryDate: values.deliveryDate, deliveryTime: values.deliveryTime, wallet: values.wallet, senderPhone: values.senderPhone, trxId: values.trxId } });
    }

    return ok(summary);
}
