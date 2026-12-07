"use client";

import Link from "next/link";
import { BagIcon } from "@/components/ui/Icons";
import { openCart, useCartCount } from "@/lib/cart/store";
import { formatNumberBn } from "@/lib/format";

export default function CartButton() {
    const count = useCartCount();
    const label = count > 0 ? `কার্ট, ${formatNumberBn(count)}টি আইটেম` : "কার্ট, খালি";

    return (
        <Link
            href="/cart"
            onClick={(e) => {
                // Modified clicks (new tab etc.) keep the normal link behaviour.
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                e.preventDefault();
                openCart();
            }}
            aria-label={label}
            className="relative inline-flex h-11 items-center gap-2 rounded-full bg-crimson pr-2 pl-4 text-white hover:bg-crimson-deep"
        >
            <BagIcon size={19} />
            <span className="hidden text-sm font-semibold sm:inline">কার্ট</span>
            <span aria-hidden="true" className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-turmeric px-1.5 text-xs font-bold text-ink">
                {formatNumberBn(count)}
            </span>
        </Link>
    );
}
