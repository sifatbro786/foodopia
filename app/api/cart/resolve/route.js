import { fail, ok } from "@/lib/api/response";
import { parseCartInput, resolveCartLines } from "@/lib/cart/resolve";

// POST /api/cart/resolve  { lines: [{ variantId, qty }] }
// Prices a guest cart from catalogue data. Display only (drawer, /cart); checkout recomputes.
// Phase 3: Mongo TTL rate limit + Origin check on this route.

const MAX_BODY_BYTES = 16 * 1024;

export async function POST(request) {
    const length = Number(request.headers.get("content-length") || 0);
    if (length > MAX_BODY_BYTES) return fail("PAYLOAD_TOO_LARGE", "Cart is too large", { status: 413 });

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

    const data = await resolveCartLines(parsed.lines);
    return ok(data);
}
