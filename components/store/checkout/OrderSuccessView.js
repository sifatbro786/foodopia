"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { ChatIcon } from "@/components/ui/Icons";
import { CheckIcon } from "@/components/ui/FoodIcons";
import { SITE, whatsappLink } from "@/lib/config/site";
import { formatTaka } from "@/lib/format";

const KEY = "foodopia.lastOrder";
const noopSubscribe = () => () => {};

// Raw string snapshot (stable for useSyncExternalStore); parsed below.
function readRaw() {
    try {
        return window.sessionStorage.getItem(KEY);
    } catch {
        return null;
    }
}

const PAYMENT_LABEL = Object.fromEntries(SITE.payments.map((p) => [p.id, p.bn]));

export default function OrderSuccessView() {
    const raw = useSyncExternalStore(noopSubscribe, readRaw, () => undefined);
    if (raw === undefined) return <p className="py-16 text-center text-ink-soft">…</p>;

    let order = null;
    try {
        order = raw ? JSON.parse(raw) : null;
    } catch {
        order = null;
    }

    if (!order) {
        return (
            <div className="rounded-[22px] bg-white p-8 text-center ring-1 ring-line">
                <p className="font-display text-heading">কোনো সাম্প্রতিক অর্ডার পাওয়া যায়নি</p>
                <p className="mt-2 text-ink-soft">অর্ডারের খোঁজ নিতে ফোন বা WhatsApp করুন।</p>
                <Link href="/track" className={buttonClasses({ variant: "spinach", size: "md", className: "mt-5" })}>
                    অর্ডার ট্র্যাক
                </Link>
            </div>
        );
    }

    const wa = whatsappLink(`হ্যালো, আমার অর্ডার নম্বর ${order.orderNo}।`);

    return (
        <div className="mx-auto max-w-2xl">
            <div className="rounded-[22px] bg-spinach p-7 text-center text-white md:p-10">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/15">
                    <CheckIcon size={40} className="text-turmeric" />
                </span>
                <h1 className="mt-4 font-display text-[2rem] leading-tight md:text-title">ধন্যবাদ, {order.customer?.name}!</h1>
                <p className="mt-2 text-cream/85">আপনার অর্ডার পেয়েছি। শিগগিরই {order.customer?.phone} নম্বরে ফোন করে নিশ্চিত করব।</p>
                <p className="mt-5 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm">
                    অর্ডার নম্বর: <span className="num ml-1.5 text-turmeric">{order.orderNo}</span>
                </p>
            </div>

            <p className="mt-4 rounded-xl bg-turmeric-tint px-4 py-3 text-sm">
                প্রিভিউ সাইট: অর্ডার এখনো সার্ভারে সংরক্ষণ হয় না। আসল অর্ডার চালু হলে এই লেখাটি থাকবে না।
            </p>

            <div className="mt-4 rounded-[22px] bg-white p-5 ring-1 ring-line md:p-6">
                <h2 className="font-display text-heading">অর্ডারের হিসাব</h2>
                <ul className="mt-3 divide-y divide-line text-sm">
                    {order.lines
                        ?.filter((l) => l.available)
                        .map((l) => (
                            <li key={l.variantId} className="flex justify-between gap-3 py-2.5">
                                <span>
                                    {l.name.bn} <span className="text-ink-soft">({l.packLabel?.bn} × {l.qty})</span>
                                </span>
                                <span className="num">{formatTaka(l.lineTotal)}</span>
                            </li>
                        ))}
                </ul>
                <dl className="mt-3 space-y-1.5 border-t border-line pt-3 text-[0.9375rem]">
                    <div className="flex justify-between">
                        <dt className="text-ink-soft">ডেলিভারি ({order.zone?.name.bn})</dt>
                        <dd className="num">{formatTaka(order.deliveryCharge)}</dd>
                    </div>
                    <div className="flex justify-between">
                        <dt className="text-ink-soft">পেমেন্ট</dt>
                        <dd>{PAYMENT_LABEL[order.customer?.payment]}</dd>
                    </div>
                    <div className="flex items-baseline justify-between border-t border-line pt-2">
                        <dt className="font-semibold">মোট</dt>
                        <dd className="num text-[1.5rem] text-crimson">{formatTaka(order.total)}</dd>
                    </div>
                </dl>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClasses({ variant: "spinach", size: "lg", className: "flex-1" })}>
                    <ChatIcon size={18} />
                    WhatsApp-এ জানান
                </a>
                <Link href="/shop" className={buttonClasses({ variant: "secondary", size: "lg", className: "flex-1" })}>
                    আরো খাবার দেখুন
                </Link>
            </div>
        </div>
    );
}
