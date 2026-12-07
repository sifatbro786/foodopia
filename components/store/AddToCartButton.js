"use client";

import { useState } from "react";
import { PlusIcon } from "@/components/ui/Icons";
import { buttonClasses } from "@/components/ui/Button";
import { addToCart } from "@/lib/cart/store";

// Adds one pack to the guest cart and confirms in place for a moment.
// The confirmation is also announced to screen readers via the live region.
export default function AddToCartButton({ productId, variantId, qty = 1, label = "কার্টে যোগ", productName, size = "sm", className = "" }) {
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
            aria-label={productName ? `${productName} কার্টে যোগ করুন` : undefined}
            className={buttonClasses({ variant: "primary", size, className })}
        >
            <PlusIcon size={16} />
            <span aria-live="polite">{added ? "যোগ হয়েছে" : label}</span>
        </button>
    );
}
