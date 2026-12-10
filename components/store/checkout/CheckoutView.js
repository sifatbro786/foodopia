"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SelectField, TextAreaField, TextField } from "@/components/ui/Field";
import { buttonClasses } from "@/components/ui/Button";
import { CategoryIcon } from "@/components/ui/FoodIcons";
import CartEmpty from "@/components/store/cart/CartEmpty";
import { clearCart, useCartLines } from "@/lib/cart/store";
import { deliveryDateOptions, dhakaDayKey } from "@/lib/checkout/dates";
import { DELIVERY_TIMES, WALLETS, needsTrxId, needsWalletChoice, validateCheckout } from "@/lib/checkout/rules";
import { SITE } from "@/lib/config/site";
import WalletNumbers from "@/components/store/checkout/WalletNumbers";
import { chargeLabel, chargeRuleBn } from "@/lib/checkout/delivery";
import { formatTaka, formatWeightBn } from "@/lib/format";
import { imageSource } from "@/lib/images";

// Preview-only order number (FDP-YYMMDD-XXXX, Dhaka date). Module scope on purpose: the React
// Compiler purity rule forbids random values inside a component. Phase 3 makes it on the server.
function previewOrderNo() {
    const [date] = dhakaDayKey().split("|");
    const suffix = 1000 + (crypto.getRandomValues(new Uint16Array(1))[0] % 9000);
    return `FDP-${date.slice(2).replaceAll("-", "")}-${suffix}`;
}

const PAYMENT_HELP = {
    cod: "পণ্য হাতে পেয়ে টাকা দেবেন।",
    bkash: "নিচের যেকোনো একটি নম্বরে বিকাশ থেকে Send Money করে Transaction ID লিখুন।",
    nagad: "নিচের যেকোনো একটি নম্বরে নগদ থেকে Send Money করে Transaction ID লিখুন।",
};

const noopSubscribe = () => () => {};

function usePreview(lines, zoneSlug, payment) {
    const key = `${zoneSlug}#${payment}#${lines.map((l) => `${l.variantId}:${l.qty}`).join(",")}`;
    const [state, setState] = useState({ key: "", data: null, error: null });

    useEffect(() => {
        if (!lines.length) return undefined;
        const controller = new AbortController();
        fetch("/api/checkout/preview", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ lines: lines.map(({ variantId, qty }) => ({ variantId, qty })), zoneSlug, payment }),
            signal: controller.signal,
        })
            .then((r) => r.json())
            .then((json) => setState({ key, data: json.ok ? json.data : null, error: json.ok ? null : json.error?.message }))
            .catch((err) => {
                if (err.name !== "AbortError") setState({ key, data: null, error: "network" });
            });
        return () => controller.abort();
        // `key` captures lines + zone + payment; depending on it alone avoids refetching on identity changes.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [key]);

    return { data: state.data, error: state.error, stale: state.key !== key };
}

export default function CheckoutView({ zones, cutoffTime }) {
    const router = useRouter();
    const lines = useCartLines();
    const [zoneSlug, setZoneSlug] = useState("");
    const [payment, setPayment] = useState("cod");
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [formError, setFormError] = useState("");

    // Date options need the current time: computed only in the browser (null on the server).
    const dayKey = useSyncExternalStore(noopSubscribe, () => dhakaDayKey(cutoffTime), () => null);
    const dateOptions = deliveryDateOptions(dayKey);

    const zone = zones.find((z) => z.slug === zoneSlug);
    const preview = usePreview(lines, zoneSlug, payment);
    const data = preview.data;
    const showTrx = needsTrxId(payment, zone);

    if (!lines.length) {
        return (
            <div className="rounded-[22px] bg-white ring-1 ring-line">
                <CartEmpty />
            </div>
        );
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setFormError("");
        const form = Object.fromEntries(new FormData(e.currentTarget));
        const customer = { ...form, payment };
        const check = validateCheckout({ ...customer, zoneSlug }, { zone, zoneSlugs: zones.map((z) => z.slug) });
        setErrors(check.errors);
        if (Object.keys(check.errors).length) {
            document.getElementById(`co-${Object.keys(check.errors)[0]}`)?.focus();
            return;
        }

        setSubmitting(true);
        try {
            const res = await fetch("/api/checkout/preview", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ lines: lines.map(({ variantId, qty }) => ({ variantId, qty })), zoneSlug, customer }),
            });
            const json = await res.json();
            if (!json.ok) {
                setErrors(json.error?.fields || {});
                setFormError(json.error?.code === "CART_NOT_ORDERABLE" ? "কিছু খাবার এই এলাকায় পাঠানো যায় না। সেগুলো বাদ দিন বা এলাকা বদলান।" : "কিছু তথ্য ঠিক নেই, লাল লেখা দেখে ঠিক করুন।");
                return;
            }
            // Phase 1C preview: no order is stored yet. Keep a copy for the success page only.
            const orderNo = previewOrderNo();
            try {
                window.sessionStorage.setItem("foodopia.lastOrder", JSON.stringify({ orderNo, ...json.data }));
            } catch {
                // sessionStorage blocked: the success page falls back to a generic message.
            }
            clearCart();
            router.push("/order/success");
        } catch {
            setFormError("ইন্টারনেট সংযোগে সমস্যা। আবার চেষ্টা করুন।");
        } finally {
            setSubmitting(false);
        }
    }

    const blocked = new Set(data?.blocked || []);

    return (
        <form noValidate onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="space-y-5 lg:col-span-7">
                <section className="rounded-[22px] bg-white p-5 ring-1 ring-line md:p-6" aria-labelledby="co-you">
                    <h2 id="co-you" className="mb-4 font-display text-heading">আপনার তথ্য</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <TextField id="co-name" name="name" label="নাম" required autoComplete="name" error={errors.name} />
                        <TextField
                            id="co-phone"
                            name="phone"
                            label="মোবাইল নম্বর"
                            prefix="+88"
                            inputMode="numeric"
                            placeholder="01XXXXXXXXX"
                            hint="এই নম্বরে ফোন করে অর্ডার নিশ্চিত করা হবে"
                            required
                            autoComplete="tel-national"
                            error={errors.phone}
                        />
                    </div>
                </section>

                <section className="rounded-[22px] bg-white p-5 ring-1 ring-line md:p-6" aria-labelledby="co-delivery">
                    <h2 id="co-delivery" className="mb-4 font-display text-heading">ডেলিভারি</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <SelectField
                            id="co-zoneSlug"
                            name="zoneSlug"
                            label="এলাকা"
                            required
                            value={zoneSlug}
                            onChange={(e) => setZoneSlug(e.target.value)}
                            error={errors.zoneSlug}
                            options={[{ value: "", label: "এলাকা বাছুন" }, ...zones.map((z) => ({ value: z.slug, label: `${z.name.bn} (${chargeLabel(z)})` }))]}
                        />
                        <TextField id="co-area" name="area" label="থানা / এলাকা" placeholder="যেমন: মিরপুর 10" required error={errors.area} />
                        <div className="sm:col-span-2">
                            <TextAreaField id="co-address" name="address" label="পুরো ঠিকানা" placeholder="বাসা, রোড, ব্লক, পরিচিত জায়গা" required error={errors.address} />
                        </div>
                    </div>
                    {zone ? <p className="mt-3 text-sm text-ink-soft">{zone.areasNote.bn} · {zone.etaText.bn}</p> : null}

                    {zone?.slug === "dhaka-city" ? (
                        <fieldset className="mt-5" aria-describedby={errors.deliveryDate ? "co-deliveryDate-error" : undefined}>
                            <legend className="mb-2 text-sm font-semibold">ডেলিভারির দিন</legend>
                            {dateOptions.length ? (
                                <div className="grid gap-2 sm:grid-cols-3">
                                    {dateOptions.map((o, i) => (
                                        <label key={o.value} className="flex cursor-pointer items-center gap-2.5 rounded-2xl bg-cream px-3.5 py-3 text-sm ring-1 ring-line has-[:checked]:bg-spinach-tint has-[:checked]:ring-2 has-[:checked]:ring-spinach">
                                            <input id={i === 0 ? "co-deliveryDate" : undefined} type="radio" name="deliveryDate" value={o.value} defaultChecked={i === 0} className="accent-spinach" />
                                            {o.label}
                                        </label>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-ink-soft">দিন বের করা হচ্ছে…</p>
                            )}
                            {errors.deliveryDate ? <p id="co-deliveryDate-error" className="mt-1.5 text-caption font-medium text-crimson">{errors.deliveryDate}</p> : null}
                        </fieldset>
                    ) : null}
                    {zone?.slug === "dhaka-city" ? (
                        <div className="mt-4 max-w-xs">
                            <SelectField
                                id="co-deliveryTime"
                                name="deliveryTime"
                                label="কখন দিলে সুবিধা"
                                hint="আমরা নিজেরাই পৌঁছে দিই, যাওয়ার আগে ফোন করে নেব"
                                defaultValue="any"
                                error={errors.deliveryTime}
                                options={DELIVERY_TIMES.map((t) => ({ value: t.value, label: t.bn }))}
                            />
                        </div>
                    ) : null}

                    <div className="mt-4">
                        <TextAreaField id="co-note" name="note" label="বিশেষ কিছু বলার থাকলে (ঐচ্ছিক)" rows={2} />
                    </div>
                </section>

                <section className="rounded-[22px] bg-white p-5 ring-1 ring-line md:p-6" aria-labelledby="co-pay">
                    <h2 id="co-pay" className="mb-4 font-display text-heading">পেমেন্ট</h2>
                    <div className="grid gap-2 sm:grid-cols-3" role="radiogroup" aria-labelledby="co-pay">
                        {SITE.payments.map((p) => (
                            <label key={p.id} className="flex cursor-pointer items-center gap-2.5 rounded-2xl bg-cream px-3.5 py-3 font-semibold ring-1 ring-line has-[:checked]:bg-spinach-tint has-[:checked]:ring-2 has-[:checked]:ring-spinach">
                                <input type="radio" name="paymentChoice" value={p.id} checked={payment === p.id} onChange={() => setPayment(p.id)} className="accent-spinach" />
                                {p.bn}
                            </label>
                        ))}
                    </div>
                    <p className="mt-3 text-sm text-ink-soft">{PAYMENT_HELP[payment]}</p>
                    {needsWalletChoice(payment, zone) ? (
                        <p className="mt-2 rounded-xl bg-turmeric-tint px-3.5 py-2.5 text-sm">
                            ঢাকার বাইরের অর্ডারে ডেলিভারি চার্জ <span className="num">{formatTaka(data?.payNow || zone.charge)}</span> আগে বিকাশ বা নগদে নিচের নম্বরে Send Money করতে হবে। বাকি টাকা পণ্য হাতে পেয়ে।
                        </p>
                    ) : null}
                    {showTrx ? <WalletNumbers className="mt-3 max-w-sm" /> : null}
                    {showTrx ? (
                        <div className="mt-4 grid max-w-xl gap-4 sm:grid-cols-2">
                            {needsWalletChoice(payment, zone) ? (
                                <fieldset className="sm:col-span-2" aria-describedby={errors.wallet ? "co-wallet-error" : undefined}>
                                    <legend className="mb-2 text-sm font-semibold">কোথায় পাঠিয়েছেন</legend>
                                    <div className="grid grid-cols-2 gap-2 sm:max-w-xs">
                                        {WALLETS.map((w, i) => (
                                            <label key={w.value} className="flex cursor-pointer items-center gap-2.5 rounded-2xl bg-cream px-3.5 py-3 text-sm font-semibold ring-1 ring-line has-[:checked]:bg-spinach-tint has-[:checked]:ring-2 has-[:checked]:ring-spinach">
                                                <input id={i === 0 ? "co-wallet" : undefined} type="radio" name="wallet" value={w.value} className="accent-spinach" />
                                                {w.bn}
                                            </label>
                                        ))}
                                    </div>
                                    {errors.wallet ? <p id="co-wallet-error" className="mt-1.5 text-caption font-medium text-crimson">{errors.wallet}</p> : null}
                                </fieldset>
                            ) : null}
                            <TextField
                                id="co-senderPhone"
                                name="senderPhone"
                                label="যে নম্বর থেকে পাঠিয়েছেন"
                                inputMode="numeric"
                                placeholder="01XXXXXXXXX"
                                hint="অন্য কারও নম্বর থেকে পাঠালে সেই নম্বর"
                                required
                                autoComplete="off"
                                error={errors.senderPhone}
                            />
                            <TextField id="co-trxId" name="trxId" label="Transaction ID" placeholder="যেমন: 9C7A1B2D3E" required autoComplete="off" error={errors.trxId} />
                        </div>
                    ) : null}
                </section>
            </div>

            <aside aria-label="অর্ডারের হিসাব" className="rounded-[22px] bg-white p-5 ring-1 ring-line md:p-6 lg:sticky lg:top-6 lg:col-span-5">
                <h2 className="mb-3 font-display text-heading">অর্ডারের হিসাব</h2>
                <ul className="divide-y divide-line">
                    {(data?.lines || []).map((l) =>
                        l.available ? (
                            <li key={l.variantId} className="flex items-center gap-3 py-3">
                                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-wheat">
                                    {l.image ? (
                                        <Image {...imageSource(l.image, { width: 160 })} alt="" fill sizes="56px" className="object-cover" />
                                    ) : (
                                        <span className="flex h-full items-center justify-center"><CategoryIcon name={l.categoryIcon} size={32} /></span>
                                    )}
                                </span>
                                <span className="min-w-0 flex-1 text-sm">
                                    <span className="block font-semibold">{l.name.bn}</span>
                                    <span className="text-ink-soft">{l.packLabel?.bn} × {l.qty}</span>
                                    {blocked.has(l.variantId) ? <span className="block font-semibold text-crimson">এই এলাকায় পাঠানো যায় না</span> : null}
                                </span>
                                <span className="num shrink-0 text-sm">{formatTaka(l.lineTotal)}</span>
                            </li>
                        ) : null,
                    )}
                </ul>
                {!data ? <p className="py-4 text-center text-sm text-ink-soft">হিসাব হচ্ছে…</p> : null}

                {data ? (
                    <dl className={`mt-3 space-y-2 border-t border-line pt-3 text-[0.9375rem] ${preview.stale ? "opacity-60" : ""}`}>
                        <div className="flex justify-between">
                            <dt className="text-ink-soft">সাবটোটাল</dt>
                            <dd className="num">{formatTaka(data.subtotal)}</dd>
                        </div>
                        <div className="flex justify-between">
                            <dt className="text-ink-soft">ডেলিভারি চার্জ</dt>
                            <dd className="num">{data.deliveryCharge === null ? <span className="font-normal text-ink-soft">এলাকা বাছুন</span> : formatTaka(data.deliveryCharge)}</dd>
                        </div>
                        {zone?.weightPricing && data.shipWeightGrams ? (
                            <p className="text-caption text-ink-soft">
                                মোট ওজন প্রায় <span className="num">{formatWeightBn(data.shipWeightGrams)}</span>। {chargeRuleBn(zone)}।
                            </p>
                        ) : null}
                        <div className="flex items-baseline justify-between border-t border-line pt-3">
                            <dt className="font-semibold">মোট</dt>
                            {/* Polite live region: screen reader users hear the new total after picking an area. */}
                            <dd aria-live="polite" className="num text-[1.625rem] text-crimson">{formatTaka(data.total ?? data.subtotal)}</dd>
                        </div>
                        {data.payNow ? (
                            <div className="flex justify-between text-sm">
                                <dt className="text-ink-soft">{data.payment === "cod" ? "এখন পাঠাতে হবে (ডেলিভারি চার্জ)" : "এখন পাঠাতে হবে (পুরো টাকা)"}</dt>
                                <dd className="num">{formatTaka(data.payNow)}</dd>
                            </div>
                        ) : null}
                        {data.payNow && data.payOnDelivery ? (
                            <div className="flex justify-between text-sm">
                                <dt className="text-ink-soft">পণ্য হাতে পেয়ে দেবেন</dt>
                                <dd className="num">{formatTaka(data.payOnDelivery)}</dd>
                            </div>
                        ) : null}
                    </dl>
                ) : null}

                {blocked.size ? (
                    <p role="status" className="mt-3 rounded-xl bg-crimson-tint px-3.5 py-2.5 text-sm text-crimson">
                        ফ্রোজেন বা তাজা খাবার শুধু ঢাকা শহরে যায়। এগুলো <Link href="/cart" className="font-semibold underline">কার্ট থেকে বাদ দিন</Link> বা এলাকা বদলান।
                    </p>
                ) : null}
                {formError ? (
                    <p role="alert" className="mt-3 rounded-xl bg-crimson-tint px-3.5 py-2.5 text-sm text-crimson">
                        {formError}
                    </p>
                ) : null}

                <button type="submit" disabled={submitting || blocked.size > 0} className={buttonClasses({ variant: "primary", size: "lg", className: "mt-4 w-full" })}>
                    {submitting ? "পাঠানো হচ্ছে…" : "অর্ডার নিশ্চিত করুন"}
                </button>
                <p className="mt-3 text-caption text-ink-soft">
                    অর্ডার করলে আপনি আমাদের <Link href="/policies/terms" className="underline">শর্তাবলি</Link> আর{" "}
                    <Link href="/policies/returns" className="underline">রিটার্ন নীতি</Link> মেনে নিচ্ছেন।
                </p>
            </aside>
        </form>
    );
}
