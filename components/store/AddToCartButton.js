"use client";

import { useState } from "react";
import { PlusIcon } from "@/components/ui/Icons";
import { addToCart } from "@/lib/cart/store";

// Add button for cards (round + on phones, pill with label from sm). Adds one default pack and confirms in place for a moment;
// the confirmation is announced through the live region.
export default function AddToCartButton({ productId, variantId, qty = 1, productName }) {
    const [added, setAdded] = useState(false);

    function handleClick() {
        addToCart({ productId, variantId, qty });
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1600);
    }

    return (
        <button
            type="button"
            onClick={handleClick}
            disabled={!variantId}
            aria-label={productName ? `${productName} কার্টে যোগ করুন` : "কার্টে যোগ করুন"}
            className={`tap inline-flex h-10 w-10 shrink-0 items-center justify-center gap-1.5 rounded-full text-sm font-semibold transition-colors disabled:opacity-50 sm:w-auto sm:px-3.5 ${added ? "bg-spinach text-white" : "bg-crimson text-white hover:bg-crimson-deep"}`}
        >
            <PlusIcon size={18} />
            {/* Icon-only on phones (two-column grid is narrow); label from sm up. */}
            <span aria-live="polite" className="hidden sm:inline">
                {added ? "যোগ হয়েছে" : "যোগ করুন"}
            </span>
        </button>
    );
}
