import { useSyncExternalStore } from "react";

// Client-side module: import it only from "use client" components.
// Guest cart in localStorage. Lines hold ids and quantity only, never a price:
// prices are read fresh from the server at cart / checkout time (Phase 1B / 3).
// Phase 1B adds update/remove and the drawer on top of this same key.

export const CART_KEY = "foodopia.cart.v1";
const EVENT = "foodopia:cart";
export const MAX_QTY_PER_LINE = 20;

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

function writeLines(lines) {
    try {
        window.localStorage.setItem(CART_KEY, JSON.stringify({ lines }));
    } catch {
        // Storage full or blocked: the add fails quietly rather than crashing the page.
    }
    notifyCartChange();
}

function countItems() {
    return readLines().reduce((sum, line) => sum + (Number(line.qty) > 0 ? Number(line.qty) : 0), 0);
}

function subscribe(onChange) {
    // "storage" fires for other tabs; EVENT is dispatched by this tab's writers.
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

// A line is keyed by variant id (pack), never by the pack label.
export function addToCart({ productId, variantId, qty = 1 }) {
    if (!productId || !variantId) return;
    const add = Math.max(1, Math.min(MAX_QTY_PER_LINE, Math.floor(Number(qty)) || 1));
    const lines = readLines();
    const existing = lines.find((l) => l.variantId === variantId);
    if (existing) {
        existing.qty = Math.min(MAX_QTY_PER_LINE, (Number(existing.qty) || 0) + add);
    } else {
        lines.push({ productId, variantId, qty: add });
    }
    writeLines(lines);
}
