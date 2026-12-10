"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/ui/Icons";
import { SITE } from "@/lib/config/site";

// Copies digits only (01915167044): the bKash / Nagad apps reject a pasted dash.
async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        // Older in-app browsers (Facebook / Messenger webviews) without the async clipboard API.
        const el = document.createElement("textarea");
        el.value = text;
        el.setAttribute("readonly", "");
        el.style.position = "fixed";
        el.style.opacity = "0";
        document.body.appendChild(el);
        el.select();
        let ok = false;
        try {
            ok = document.execCommand("copy");
        } catch {
            ok = false;
        }
        el.remove();
        return ok;
    }
}

// The bKash / Nagad numbers as big, separate lines with a copy button each, so a buyer can
// read them off the screen or paste them straight into the app.
export default function WalletNumbers({ className = "" }) {
    const [copied, setCopied] = useState("");
    const timer = useRef(null);

    useEffect(() => () => clearTimeout(timer.current), []);

    async function onCopy(number) {
        const ok = await copyText(number);
        if (!ok) return;
        setCopied(number);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(""), 2000);
    }

    return (
        <div className={`rounded-2xl bg-cream p-3.5 ring-1 ring-line ${className}`}>
            <p className="text-sm text-ink-soft">বিকাশ বা নগদ, পার্সোনাল নম্বর (Send Money)</p>
            <ul className="mt-2 grid gap-2">
                {SITE.wallets.map((w) => {
                    const done = copied === w.number;
                    return (
                        <li key={w.number} className="flex items-center justify-between gap-3 rounded-xl bg-white px-3.5 py-2 ring-1 ring-line">
                            <span className="num select-all text-xl font-semibold tracking-wider text-ink">{w.display}</span>
                            <button
                                type="button"
                                onClick={() => onCopy(w.number)}
                                aria-label={`${w.display} নম্বর কপি করুন`}
                                className="tap inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold text-spinach ring-1 ring-spinach hover:bg-spinach-tint"
                            >
                                {done ? <CheckIcon size={18} /> : <CopyIcon size={18} />}
                                {done ? "কপি হয়েছে" : "কপি"}
                            </button>
                        </li>
                    );
                })}
            </ul>
            <p className="sr-only" aria-live="polite">{copied ? "নম্বর কপি হয়েছে" : ""}</p>
        </div>
    );
}
