import "server-only";
import { cacheTag } from "next/cache";
import { deliverySettings, deliveryZones } from "@/lib/mock/delivery";

// READ contract for delivery info shown on the storefront (DeliveryZone + Setting).
// Display only: the real charge for an order is computed on the server at checkout (Phase 3).

export async function getDeliveryInfo() {
    "use cache";
    cacheTag("delivery");
    return {
        zones: deliveryZones.filter((z) => z.isActive).sort((a, b) => a.sortOrder - b.sortOrder),
        settings: deliverySettings,
    };
}
