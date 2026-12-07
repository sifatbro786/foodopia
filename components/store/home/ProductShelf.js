"use client";

import { useState } from "react";
import ProductCard from "@/components/store/ProductCard";
import { formatNumberBn } from "@/lib/format";

// All products with category filter pills (client state only; /shop gets URL filters in 1B).
export default function ProductShelf({ products, categories }) {
    const [active, setActive] = useState("all");
    const visible = active === "all" ? products : products.filter((p) => p.category?.slug === active);

    const tabs = [
        { slug: "all", label: "সব", count: products.length },
        ...categories.map((c) => ({
            slug: c.slug,
            label: c.name.bn,
            count: products.filter((p) => p.category?.slug === c.slug).length,
        })),
    ];

    return (
        <>
            <div className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 py-1.5" role="group" aria-label="ধরন দিয়ে বাছুন">
                {tabs.map((t) => {
                    const on = t.slug === active;
                    return (
                        <button
                            key={t.slug}
                            type="button"
                            aria-pressed={on}
                            onClick={() => setActive(t.slug)}
                            className={`tap shrink-0 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${on ? "bg-spinach text-white" : "bg-white text-ink ring-1 ring-line hover:ring-spinach"}`}
                        >
                            {t.label}
                            <span className={`ml-1.5 ${on ? "text-white/75" : "text-ink-soft"}`}>{formatNumberBn(t.count)}</span>
                        </button>
                    );
                })}
            </div>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
                {visible.map((p) => (
                    <li key={p._id}>
                        <ProductCard product={p} />
                    </li>
                ))}
            </ul>
        </>
    );
}
