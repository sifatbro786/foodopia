"use client";

import { useState } from "react";
import QtyStepper from "@/components/ui/QtyStepper";
import { buttonClasses } from "@/components/ui/Button";
import { ChatIcon, PlusIcon } from "@/components/ui/Icons";
import { addToCart, MAX_QTY_PER_LINE } from "@/lib/cart/store";
import { whatsappLink } from "@/lib/config/site";
import { formatNumberBn, formatPerPiece, formatTaka, formatWeightBn } from "@/lib/format";

// Pack selector + quantity + add to cart. Prices are display only; the server prices the
// cart (/api/cart/resolve) and the order (Phase 3).
export default function BuyBox({ product }) {
    const packs = product.variants;
    const [variantId, setVariantId] = useState(() => (packs.find((v) => v.isDefault) || packs[0])?._id);
    const [qty, setQty] = useState(1);

    const variant = packs.find((v) => v._id === variantId) || packs[0];
    const total = typeof variant?.price === "number" ? formatTaka(variant.price * qty) : null;
    // Variants that differ by an option (flour, momo wrapper) show the option as the tile title
    // and the pack as a caption; plain packs show the pack as the title.
    const legend = product.optionName ? `${product.optionName.bn} বাছুন` : "প্যাক বাছুন";
    const waMessage = `হ্যালো, আমি ${product.name.bn} (${variant?.label?.bn || ""}) ${formatNumberBn(qty)}টি প্যাক অর্ডার করতে চাই।`;

    return (
        <div className="rounded-[22px] bg-white p-5 ring-1 ring-line md:p-6">
            {packs.length > 1 ? (
                <fieldset>
                    <legend className="mb-2.5 text-sm font-semibold">{legend}</legend>
                    <div className={`grid grid-cols-2 gap-2.5 ${packs.length === 3 ? "sm:grid-cols-3" : ""}`}>
                        {packs.map((p) => {
                            const on = p._id === variant?._id;
                            const each = formatPerPiece(p.price, p.pcs);
                            return (
                                <label
                                    key={p._id}
                                    className={`flex cursor-pointer flex-col rounded-2xl px-4 py-3 ring-2 transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-spinach ${on ? "bg-spinach-tint ring-spinach" : "bg-cream ring-line hover:ring-line-strong"}`}
                                >
                                    <input
                                        type="radio"
                                        name={`pack-${product._id}`}
                                        value={p._id}
                                        checked={on}
                                        onChange={() => setVariantId(p._id)}
                                        className="sr-only"
                                    />
                                    <span className="font-semibold leading-snug">{(p.option || p.pack || p.label)?.bn}</span>
                                    <span className="num text-crimson">{formatTaka(p.price)}</span>
                                    <span className="text-caption text-ink-soft">
                                        {p.option ? p.pack?.bn : p.weightGrams ? `প্রায় ${formatWeightBn(p.weightGrams)}` : null}
                                        {each ? <span className="block">প্রতি পিস {each}</span> : null}
                                    </span>
                                </label>
                            );
                        })}
                    </div>
                </fieldset>
            ) : (
                <p className="text-sm text-ink-soft">
                    প্যাক: <span className="font-semibold text-ink">{variant?.label?.bn}</span>
                    {variant?.weightGrams ? ` · প্রায় ${formatWeightBn(variant.weightGrams)}` : ""}
                    {formatPerPiece(variant?.price, variant?.pcs) ? ` · প্রতি পিস ${formatPerPiece(variant.price, variant.pcs)}` : ""}
                </p>
            )}

            <div className="mt-5 flex items-center justify-between gap-4">
                <QtyStepper value={qty} onChange={setQty} max={MAX_QTY_PER_LINE} />
                <p className="text-right leading-none">
                    <span className="block text-caption text-ink-soft">মোট</span>
                    <span className="num text-[1.875rem] text-crimson">{total}</span>
                </p>
            </div>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                <button
                    type="button"
                    onClick={() => addToCart({ productId: product._id, variantId: variant?._id, qty })}
                    disabled={!variant?._id}
                    className={buttonClasses({ variant: "primary", size: "lg" })}
                >
                    <PlusIcon size={18} />
                    কার্টে যোগ করুন
                </button>
                <a
                    href={whatsappLink(waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClasses({ variant: "spinach", size: "lg" })}
                >
                    <ChatIcon size={18} />
                    WhatsApp-এ অর্ডার
                </a>
            </div>
        </div>
    );
}
