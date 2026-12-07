"use client";

import CartEmpty from "@/components/store/cart/CartEmpty";
import CartLineList from "@/components/store/cart/CartLineList";
import CartSummary from "@/components/store/cart/CartSummary";
import { useResolvedCart } from "@/lib/cart/store";
import { SITE } from "@/lib/config/site";

export default function CartPageView() {
    const cart = useResolvedCart();
    const data = cart.data;

    if (cart.status === "idle") {
        return (
            <div className="rounded-[22px] bg-white ring-1 ring-line">
                <CartEmpty />
            </div>
        );
    }

    return (
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="rounded-[22px] bg-white px-5 ring-1 ring-line md:px-6 lg:col-span-8">
                {cart.status === "loading" ? <p className="py-10 text-center text-ink-soft">দাম মিলিয়ে দেখা হচ্ছে…</p> : null}
                {cart.status === "error" ? <p className="py-10 text-center text-crimson">দাম আনতে সমস্যা হচ্ছে। একটু পরে আবার চেষ্টা করুন।</p> : null}
                {data ? <CartLineList lines={data.lines} /> : null}
            </div>
            <aside aria-label="অর্ডারের হিসাব" className="rounded-[22px] bg-white p-5 ring-1 ring-line md:p-6 lg:sticky lg:top-6 lg:col-span-4">
                <h2 className="mb-4 font-display text-heading">হিসাব</h2>
                {data && data.itemCount > 0 ? <CartSummary data={data} busy={cart.status === "refreshing"} /> : <p className="text-ink-soft">…</p>}
                <p className="mt-4 text-caption text-ink-soft">{SITE.healthNote.bn}</p>
            </aside>
        </div>
    );
}
