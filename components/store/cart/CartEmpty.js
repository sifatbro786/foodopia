import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { RotiIcon } from "@/components/ui/FoodIcons";

export default function CartEmpty({ onNavigate }) {
    return (
        <div className="flex flex-col items-center px-4 py-12 text-center">
            <span className="flex h-24 w-24 items-center justify-center rounded-full bg-wheat">
                <RotiIcon size={60} />
            </span>
            <p className="mt-4 font-display text-heading">কার্ট এখনো খালি</p>
            <p className="mt-1 text-ink-soft">রুটি, পাউরুটি বা কুকিজ থেকে পছন্দেরটা বেছে নিন।</p>
            <Link href="/shop" onClick={onNavigate} className={buttonClasses({ variant: "spinach", size: "md", className: "mt-5" })}>
                খাবার দেখুন
            </Link>
        </div>
    );
}
