"use client";

import Image from "next/image";
import Link from "next/link";
import QtyStepper from "@/components/ui/QtyStepper";
import { CategoryIcon } from "@/components/ui/FoodIcons";
import { removeLine, setLineQty, MAX_QTY_PER_LINE } from "@/lib/cart/store";
import { formatTaka, storageLabel } from "@/lib/format";
import { imageSource } from "@/lib/images";

// Priced cart lines (from useResolvedCart). Shared by the drawer and /cart.
export default function CartLineList({ lines, onNavigate, compact = false }) {
    return (
        <ul className="divide-y divide-line">
            {lines.map((line) =>
                line.available ? (
                    <li key={line.variantId} className="flex gap-3 py-4">
                        <Link
                            href={`/product/${line.slug}`}
                            onClick={onNavigate}
                            className={`relative shrink-0 overflow-hidden rounded-xl bg-wheat ${compact ? "h-20 w-20" : "h-24 w-24 sm:h-28 sm:w-28"}`}
                        >
                            {line.image ? (
                                <Image {...imageSource(line.image, { width: 240 })} alt="" fill sizes="112px" className="object-cover" />
                            ) : (
                                <span className="flex h-full items-center justify-center">
                                    <CategoryIcon name={line.categoryIcon} size={40} />
                                </span>
                            )}
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col">
                            <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                    <Link href={`/product/${line.slug}`} onClick={onNavigate} className="font-display text-[1.0625rem] leading-snug hover:text-crimson">
                                        {line.name.bn}
                                    </Link>
                                    <p className="text-caption text-ink-soft">
                                        {line.packLabel?.bn}
                                        {line.storage ? ` · ${storageLabel(line.storage)?.bn}` : ""}
                                    </p>
                                </div>
                                <p className="num shrink-0 text-crimson">{formatTaka(line.lineTotal)}</p>
                            </div>
                            <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                                <QtyStepper
                                    size="sm"
                                    value={line.qty}
                                    max={MAX_QTY_PER_LINE}
                                    onChange={(q) => setLineQty(line.variantId, q)}
                                    label={`${line.name.bn} এর পরিমাণ`}
                                />
                                <button
                                    type="button"
                                    onClick={() => removeLine(line.variantId)}
                                    className="tap text-sm font-semibold text-ink-soft underline-offset-4 hover:text-crimson hover:underline"
                                >
                                    বাদ দিন
                                </button>
                            </div>
                        </div>
                    </li>
                ) : (
                    <li key={line.variantId} className="flex items-center justify-between gap-3 py-4 text-sm">
                        <span className="text-ink-soft">এই খাবারটি এখন পাওয়া যাচ্ছে না।</span>
                        <button type="button" onClick={() => removeLine(line.variantId)} className="tap font-semibold text-crimson">
                            বাদ দিন
                        </button>
                    </li>
                ),
            )}
        </ul>
    );
}
