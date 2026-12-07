import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { formatNumberBn, formatTaka } from "@/lib/format";

// Subtotal only. Delivery depends on the address, so it is calculated at checkout
// (a guessed Dhaka / outside toggle here would be a second, wrong pricing model).
export default function CartSummary({ data, onNavigate, busy = false }) {
    return (
        <div className={busy ? "opacity-70 transition-opacity" : ""}>
            <dl className="space-y-2 text-[0.9375rem]">
                <div className="flex justify-between">
                    <dt className="text-ink-soft">মোট আইটেম</dt>
                    <dd className="num">{formatNumberBn(data.itemCount)}টি</dd>
                </div>
                <div className="flex justify-between">
                    <dt className="text-ink-soft">ডেলিভারি চার্জ</dt>
                    <dd className="text-ink-soft">চেকআউটে হিসাব হবে</dd>
                </div>
                <div className="flex items-baseline justify-between border-t border-line pt-3">
                    <dt className="font-semibold">সাবটোটাল</dt>
                    <dd className="num text-[1.5rem] text-crimson">{formatTaka(data.subtotal)}</dd>
                </div>
            </dl>
            {data.hasDhakaOnly ? (
                <p className="mt-3 rounded-xl bg-turmeric-tint px-3.5 py-2.5 text-sm">
                    কার্টে ফ্রোজেন বা তাজা খাবার আছে। এগুলো শুধু ঢাকা শহরে ডেলিভারি হয়।
                </p>
            ) : null}
            <Link href="/checkout" onClick={onNavigate} className={buttonClasses({ variant: "primary", size: "lg", className: "mt-4 w-full" })}>
                চেকআউট করুন
                <ArrowRightIcon size={18} />
            </Link>
        </div>
    );
}
