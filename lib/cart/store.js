import { useSyncExternalStore } from "react";

// Client-side module: import it only from "use client" components.
// Guest cart in localStorage. Phase 0 only needs the item count for the header and
// the mobile bar; Phase 1B adds add/update/remove on top of this same key.
// Lines will reference variant _id (never the pack label) and carry no trusted price.

export const CART_KEY = "foodopia.cart.v1";
const EVENT = "foodopia:cart";

function readLines() {
    try {
        const raw = window.localStorage.getItem(CART_KEY);
        const parsed = raw ? JSON.parse(raw) : null;
        return Array.isArray(parsed?.lines) ? parsed.lines : [];
    } catch {
        // Private mode / quota / corrupt JSON: behave as an empty cart.
        return [];
    }
}

function countItems() {
    return readLines().reduce((sum, line) => sum + (Number(line.qty) > 0 ? Number(line.qty) : 0), 0);
}

function subscribe(onChange) {
    // "storage" fires for other tabs; EVENT is dispatched by this tab's writers (Phase 1B).
    window.addEventListener("storage", onChange);
    window.addEventListener(EVENT, onChange);
    return () => {
        window.removeEventListener("storage", onChange);
        window.removeEventListener(EVENT, onChange);
    };
}

// Server render and first hydration see 0, then the real count from localStorage.
export function useCartCount() {
    return useSyncExternalStore(subscribe, countItems, () => 0);
}

export function notifyCartChange() {
    window.dispatchEvent(new Event(EVENT));
}
