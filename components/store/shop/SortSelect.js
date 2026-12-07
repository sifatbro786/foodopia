"use client";

import { useRouter } from "next/navigation";

// Sort dropdown for /shop. Options carry their full href (built on the server from the
// current filters), so changing the value is a plain navigation; no client URL parsing.
// A native <select> keeps keyboard and screen reader behaviour for free.
export default function SortSelect({ options, value }) {
    const router = useRouter();

    return (
        <label className="relative inline-flex items-center gap-2 text-sm">
            <span className="text-ink-soft">সাজান</span>
            <span className="relative">
                <select
                    value={value}
                    onChange={(e) => {
                        const opt = options.find((o) => o.value === e.target.value);
                        if (opt) router.push(opt.href, { scroll: false });
                    }}
                    className="h-10 cursor-pointer appearance-none rounded-full bg-white pr-10 pl-4 font-semibold text-ink ring-1 ring-line hover:ring-spinach focus:outline-2 focus:outline-offset-1 focus:outline-spinach"
                >
                    {options.map((o) => (
                        <option key={o.value} value={o.value}>
                            {o.label}
                        </option>
                    ))}
                </select>
                <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-spinach"
                >
                    <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </span>
        </label>
    );
}
