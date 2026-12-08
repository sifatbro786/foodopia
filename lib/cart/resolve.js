import "server-only";
import { getVariantsByIds } from "@/lib/data/products";

// Turns client cart lines ({ variantId, qty }) into priced lines from catalogue data.
// The client never supplies a price. Phase 3 checkout reuses this, so preview and order
// totals come from the same function.

export const MAX_LINES = 50;
export const MAX_QTY = 20;
const OBJECT_ID = /^[a-f0-9]{24}$/;

// Validates and normalises the raw request body. Returns { lines } or { error }.
// zod replaces this in Phase 3; the rules stay the same.
export function parseCartInput(body) {
    const raw = body?.lines;
    if (!Array.isArray(raw)) return { error: { field: "lines", message: "lines must be an array" } };
    if (raw.length > MAX_LINES) return { error: { field: "lines", message: `at most ${MAX_LINES} lines` } };

    // Merge duplicates by variant id so a tampered cart cannot exceed MAX_QTY per pack.
    const merged = new Map();
    for (const line of raw) {
        const variantId = typeof line?.variantId === "string" ? line.variantId : "";
        const qty = Number(line?.qty);
        if (!OBJECT_ID.test(variantId) || !Number.isInteger(qty) || qty < 1) continue;
        merged.set(variantId, Math.min(MAX_QTY, (merged.get(variantId) || 0) + qty));
    }
    return { lines: [...merged].map(([variantId, qty]) => ({ variantId, qty })) };
}

export async function resolveCartLines(lines) {
    const found = await getVariantsByIds(lines.map((l) => l.variantId));

    const resolved = lines.map(({ variantId, qty }) => {
        const hit = found[variantId];
        if (!hit || typeof hit.variant.price !== "number") {
            return { variantId, qty, available: false };
        }
        const { product, variant } = hit;
        return {
            variantId,
            productId: product._id,
            slug: product.slug,
            name: product.name,
            packLabel: variant.label,
            image: product.images[0] || null,
            categoryIcon: product.category?.icon || null,
            storage: product.storage,
            deliveryScope: product.deliveryScope,
            unitPrice: variant.price,
            // Pack weight drives the delivery charge (D44). Missing weight counts as 0 so a
            // data gap never blocks an order; admin requires weight from Phase 5.
            unitWeightGrams: Number.isFinite(variant.weightGrams) ? variant.weightGrams : 0,
            qty,
            lineTotal: variant.price * qty,
            available: true,
        };
    });

    const available = resolved.filter((l) => l.available);
    return {
        lines: resolved,
        itemCount: available.reduce((n, l) => n + l.qty, 0),
        subtotal: available.reduce((n, l) => n + l.lineTotal, 0),
        weightGrams: available.reduce((n, l) => n + l.unitWeightGrams * l.qty, 0),
        hasDhakaOnly: available.some((l) => l.deliveryScope === "dhaka_only"),
    };
}
