"use client";

import Link from "next/link";
import { BagIcon } from "@/components/ui/Icons";
import { useCartCount } from "@/lib/cart/store";
import { formatNumberBn } from "@/lib/format";

export default function CartButton() {
    const count = useCartCount();
    const label = count > 0 ? `কার্ট, ${formatNumberBn(count)}টি আইটেম` : "কার্ট, খালি";

    return (
        <Link
            href="/cart"
            aria-label={label}
            className="relative inline-flex h-11 items-center gap-2 rounded-[3px] border border-ink px-3 text-ink hover:bg-ink hover:text-paper"
        >
            <BagIcon size={20} />
            <span className="hidden text-sm font-semibold sm:inline">কার্ট</span>
            <span
                aria-hidden="true"
                className={`inline-flex min-w-6 items-center justify-center rounded-full px-1.5 text-xs leading-6 font-bold ${count > 0 ? "bg-maroon text-paper" : "bg-paper-deep text-ink-soft"}`}
            >
                {formatNumberBn(count)}
            </span>
        </Link>
    );
}
