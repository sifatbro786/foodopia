"use client";

import { useState } from "react";
import { buttonClasses } from "@/components/ui/Button";
import { ChatIcon, PlusIcon } from "@/components/ui/Icons";
import { addToCart, MAX_QTY_PER_LINE } from "@/lib/cart/store";
import { whatsappLink } from "@/lib/config/site";
import { formatNumberBn, formatTaka, formatWeightBn, storageLabel } from "@/lib/format";

// Spec + buy card next to the hero photo. Prices here are display only; the order
// total is always computed on the server at checkout.
export default function HeroBuyBox({ product, cutoffText }) {
    const packs = product.variants;
    const [variantId, setVariantId] = useState(() => (packs.find((v) => v.isDefault) || packs[0])?._id);
    const [qty, setQty] = useState(1);
    const [added, setAdded] = useState(false);

    const variant = packs.find((v) => v._id === variantId) || packs[0];
    const storage = storageLabel(product.storage);
    const lineTotal = variant?.price != null ? formatTaka(variant.price * qty) : null;

    const waMessage = `হ্যালো, আমি ${product.name.bn} (${variant?.label?.bn || ""}) ${formatNumberBn(qty)}টি প্যাক অর্ডার করতে চাই।`;

    function handleAdd() {
        addToCart({ productId: product._id, variantId: variant?._id, qty });
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1600);
    }

    return (
        <div className="flex h-full flex-col border border-ink/15 bg-paper p-5 md:p-6">
            <p className="text-caption tracking-wide text-ink-soft">
                {product.category?.name.bn}
                {storage ? ` · ${storage.bn}` : ""}
            </p>
            <h2 className="mt-1 font-display text-title leading-tight">{product.name.bn}</h2>
            <p className="text-ink-soft">{product.name.en}</p>
            {product.description?.bn ? <p className="mt-2 text-[0.9375rem]">{product.description.bn}</p> : null}

            {packs.length > 1 ? (
                <fieldset className="mt-4">
                    <legend className="mb-2 text-sm font-semibold">প্যাক বাছুন</legend>
                    <div className="flex flex-wrap gap-2">
                        {packs.map((p) => {
                            const active = p._id === variant?._id;
                            return (
                                <label
                                    key={p._id}
                                    className={`cursor-pointer rounded-[3px] border px-3.5 py-2 text-sm has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-maroon ${active ? "border-maroon bg-maroon-tint text-maroon" : "border-line-strong hover:border-ink"}`}
                                >
                                    <input
                                        type="radio"
                                        name="hero-pack"
                                        value={p._id}
                                        checked={active}
                                        onChange={() => setVariantId(p._id)}
                                        className="sr-only"
                                    />
                                    <span className="font-semibold">{p.label.bn}</span>
                                    <span className="ml-2">{formatTaka(p.price)}</span>
                                </label>
                            );
                        })}
                    </div>
                </fieldset>
            ) : null}

            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 border-y border-dashed border-line-strong/50 py-3 text-sm">
                {variant?.weightGrams ? (
                    <>
                        <dt className="text-ink-soft">ওজন</dt>
                        <dd>প্রায় {formatWeightBn(variant.weightGrams)}</dd>
                    </>
                ) : null}
                {product.shelfLifeDays ? (
                    <>
                        <dt className="text-ink-soft">মেয়াদ</dt>
                        <dd>
                            {storage?.bn} অবস্থায় {formatNumberBn(product.shelfLifeDays)} দিন
                        </dd>
                    </>
                ) : null}
                <dt className="text-ink-soft">ডেলিভারি</dt>
                <dd>{product.deliveryScope === "dhaka_only" ? "শুধু ঢাকা শহরে" : "সারা দেশে কুরিয়ার"}</dd>
                {product.inventoryMode === "made_to_order" ? (
                    <>
                        <dt className="text-ink-soft">তৈরি</dt>
                        <dd>অর্ডার পেয়ে বানানো হয়</dd>
                    </>
                ) : null}
            </dl>

            <div className="mt-4 flex items-center justify-between gap-4">
                <div className="flex items-center rounded-[3px] border border-line-strong" role="group" aria-label="পরিমাণ">
                    <button
                        type="button"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        disabled={qty <= 1}
                        className="h-11 w-11 text-lg disabled:opacity-40"
                        aria-label="একটি কমান"
                    >
                        −
                    </button>
                    <output className="w-10 text-center font-semibold" aria-live="polite">
                        {formatNumberBn(qty)}
                    </output>
                    <button
                        type="button"
                        onClick={() => setQty((q) => Math.min(MAX_QTY_PER_LINE, q + 1))}
                        disabled={qty >= MAX_QTY_PER_LINE}
                        className="h-11 w-11 text-lg disabled:opacity-40"
                        aria-label="একটি বাড়ান"
                    >
                        +
                    </button>
                </div>
                <p className="text-right leading-none">
                    <span className="block text-caption text-ink-soft">মোট</span>
                    <span className="font-display text-[1.75rem] text-maroon">{lineTotal}</span>
                </p>
            </div>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                <button type="button" onClick={handleAdd} className={buttonClasses({ variant: "primary", size: "lg" })}>
                    <PlusIcon size={18} />
                    <span aria-live="polite">{added ? "কার্টে যোগ হয়েছে" : "কার্টে যোগ করুন"}</span>
                </button>
                <a
                    href={whatsappLink(waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClasses({ variant: "secondary", size: "lg", className: "border-leaf text-leaf hover:bg-leaf" })}
                >
                    <ChatIcon size={18} />
                    WhatsApp-এ অর্ডার
                </a>
            </div>

            {cutoffText ? <p className="mt-4 font-hand text-[1.0625rem] text-maroon">{cutoffText}</p> : null}
        </div>
    );
}
