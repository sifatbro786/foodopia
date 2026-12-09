import { useEffect, useState, useSyncExternalStore } from "react";

// Client-side module: import it only from "use client" components.
// Guest cart in localStorage. Lines hold ids and quantity only, never a price:
// prices come from POST /api/cart/resolve (useResolvedCart), the same data checkout uses.

// v2: menu prices (D48) re-used variant ids for new packs, so old carts are dropped, not re-read.
export const CART_KEY = "foodopia.cart.v2";
const CHANGE_EVENT = "foodopia:cart";
const OPEN_EVENT = "foodopia:cart-open";
export const MAX_QTY_PER_LINE = 20;
const EMPTY = [];

// useSyncExternalStore needs a stable snapshot: re-parse only when the raw string changes.
let lastRaw = null;
let lastLines = EMPTY;

function readLines() {
    let raw = null;
    try {
        raw = window.localStorage.getItem(CART_KEY);
    } catch {
        // Private mode / blocked storage: behave as an empty cart.
    }
    if (raw === lastRaw) return lastLines;
    lastRaw = raw;
    try {
        const parsed = raw ? JSON.parse(raw) : null;
        lastLines = Array.isArray(parsed?.lines) ? parsed.lines.filter((l) => l?.variantId && Number(l.qty) > 0) : EMPTY;
    } catch {
        lastLines = EMPTY; // corrupt JSON
    }
    return lastLines;
}

function writeLines(lines) {
    try {
        window.localStorage.setItem(CART_KEY, JSON.stringify({ lines }));
    } catch {
        // Storage full or blocked: the change is lost quietly rather than crashing the page.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange) {
    // "storage" fires for other tabs; CHANGE_EVENT for this tab's writes.
    window.addEventListener("storage", onChange);
    window.addEventListener(CHANGE_EVENT, onChange);
    return () => {
        window.removeEventListener("storage", onChange);
        window.removeEventListener(CHANGE_EVENT, onChange);
    };
}

export function useCartLines() {
    return useSyncExternalStore(subscribe, readLines, () => EMPTY);
}

// Server render and first hydration see 0, then the real count from localStorage.
export function useCartCount() {
    const lines = useCartLines();
    return lines.reduce((sum, l) => sum + Number(l.qty), 0);
}

function clampQty(qty) {
    return Math.max(1, Math.min(MAX_QTY_PER_LINE, Math.floor(Number(qty)) || 1));
}

// A line is keyed by variant id (pack), never by the pack label.
export function addToCart({ productId, variantId, qty = 1, open = true }) {
    if (!productId || !variantId) return;
    const lines = readLines().map((l) => ({ ...l }));
    const existing = lines.find((l) => l.variantId === variantId);
    if (existing) existing.qty = Math.min(MAX_QTY_PER_LINE, Number(existing.qty) + clampQty(qty));
    else lines.push({ productId, variantId, qty: clampQty(qty) });
    writeLines(lines);
    if (open) openCart();
}

export function setLineQty(variantId, qty) {
    writeLines(readLines().map((l) => (l.variantId === variantId ? { ...l, qty: clampQty(qty) } : l)));
}

export function removeLine(variantId) {
    writeLines(readLines().filter((l) => l.variantId !== variantId));
}

export function clearCart() {
    writeLines([]);
}

export function openCart() {
    window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onCartOpen(handler) {
    window.addEventListener(OPEN_EVENT, handler);
    return () => window.removeEventListener(OPEN_EVENT, handler);
}

// Prices the current lines on the server. Returns { status, data, error }.
// status: "idle" (empty cart) | "loading" | "ready" | "error".
export function useResolvedCart() {
    const lines = useCartLines();
    const key = lines.map((l) => `${l.variantId}:${l.qty}`).join(",");
    const [state, setState] = useState({ key: "", status: "idle", data: null, error: null });

    useEffect(() => {
        if (!key) return undefined;
        const controller = new AbortController();
        fetch("/api/cart/resolve", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ lines: lines.map(({ variantId, qty }) => ({ variantId, qty })) }),
            signal: controller.signal,
        })
            .then((r) => r.json())
            .then((json) => {
                if (json.ok) setState({ key, status: "ready", data: json.data, error: null });
                else setState({ key, status: "error", data: null, error: json.error?.message || "error" });
            })
            .catch((err) => {
                if (err.name !== "AbortError") setState({ key, status: "error", data: null, error: "network" });
            });
        return () => controller.abort();
        // `lines` is derived from `key`; depending on key alone avoids refetching on identity changes.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [key]);

    if (!key) return { status: "idle", data: null, error: null };
    // Keep showing the last priced cart while a quantity change is being re-priced.
    if (state.key !== key) return { status: state.data ? "refreshing" : "loading", data: state.data, error: null };
    return state;
}
