"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import CartEmpty from "@/components/store/cart/CartEmpty";
import CartLineList from "@/components/store/cart/CartLineList";
import CartSummary from "@/components/store/cart/CartSummary";
import { onCartOpen, useResolvedCart } from "@/lib/cart/store";
import { formatNumberBn } from "@/lib/format";

// Slide-in cart. Native <dialog> + showModal() gives focus trapping, Esc to close and an
// inert background without extra code. Opens whenever something is added (addToCart).
export default function CartDrawer() {
    const ref = useRef(null);
    const cart = useResolvedCart();

    useEffect(
        () =>
            onCartOpen(() => {
                const el = ref.current;
                if (el && !el.open) el.showModal();
            }),
        [],
    );

    function close() {
        ref.current?.close();
    }

    // Click on the backdrop (the dialog element itself, outside the panel) closes it.
    function handleClick(e) {
        if (e.target === ref.current) close();
    }

    const data = cart.data;
    const count = data?.itemCount || 0;

    return (
        <dialog
            ref={ref}
            onClick={handleClick}
            aria-labelledby="cart-drawer-title"
            className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-md bg-transparent p-0 backdrop:bg-ink/40 open:flex"
        >
            <div className="flex h-full w-full flex-col bg-cream shadow-2xl">
                <div className="flex items-center justify-between border-b border-line px-5 py-4">
                    <h2 id="cart-drawer-title" className="font-display text-heading">
                        আপনার কার্ট{" "}
                        {count ? <span className="num text-base text-ink-soft">({formatNumberBn(count)})</span> : null}
                    </h2>
                    <button
                        type="button"
                        onClick={close}
                        aria-label="কার্ট বন্ধ করুন"
                        className="flex h-11 w-11 items-center justify-center rounded-full text-2xl leading-none hover:bg-wheat"
                    >
                        ×
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto px-5">
                    {cart.status === "idle" ? <CartEmpty onNavigate={close} /> : null}
                    {cart.status === "loading" ? <p className="py-10 text-center text-ink-soft">দাম মিলিয়ে দেখা হচ্ছে…</p> : null}
                    {cart.status === "error" ? (
                        <p className="py-10 text-center text-crimson">দাম আনতে সমস্যা হচ্ছে। একটু পরে আবার চেষ্টা করুন।</p>
                    ) : null}
                    {data && cart.status !== "idle" ? <CartLineList lines={data.lines} onNavigate={close} compact /> : null}
                </div>

                {data && cart.status !== "idle" && data.itemCount > 0 ? (
                    <div className="border-t border-line bg-white px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                        <CartSummary data={data} onNavigate={close} busy={cart.status === "refreshing"} />
                        <Link href="/cart" onClick={close} className="mt-3 block text-center text-sm font-semibold text-spinach underline-offset-4 hover:underline">
                            পুরো কার্ট দেখুন
                        </Link>
                    </div>
                ) : null}
            </div>
        </dialog>
    );
}
