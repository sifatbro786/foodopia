"use client";

import { formatNumberBn } from "@/lib/format";

// Quantity control. Controlled: parent owns the value.
export default function QtyStepper({ value, onChange, min = 1, max = 20, size = "md", label = "পরিমাণ", className = "" }) {
    // sm keeps the compact look in the drawer; `tap` still gives a 44 px touch area.
    const box = size === "sm" ? "tap h-9 w-9 text-base" : "h-11 w-11 text-lg";
    return (
        <div role="group" aria-label={label} className={`inline-flex items-center rounded-full bg-white ring-1 ring-line-strong/60 ${className}`}>
            <button
                type="button"
                onClick={() => onChange(Math.max(min, value - 1))}
                disabled={value <= min}
                aria-label="একটি কমান"
                className={`${box} rounded-full font-semibold text-ink hover:bg-wheat disabled:opacity-35`}
            >
                −
            </button>
            <output aria-live="polite" className={`num min-w-8 text-center ${size === "sm" ? "text-sm" : "text-base"}`}>
                {formatNumberBn(value)}
            </output>
            <button
                type="button"
                onClick={() => onChange(Math.min(max, value + 1))}
                disabled={value >= max}
                aria-label="একটি বাড়ান"
                className={`${box} rounded-full font-semibold text-ink hover:bg-wheat disabled:opacity-35`}
            >
                +
            </button>
        </div>
    );
}
