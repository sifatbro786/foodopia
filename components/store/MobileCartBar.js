"use client";

import Link from "next/link";
import { BagIcon, ChatIcon } from "@/components/ui/Icons";
import { buttonClasses } from "@/components/ui/Button";
import { openCart, useCartCount } from "@/lib/cart/store";
import { SITE, whatsappLink } from "@/lib/config/site";
import { formatNumberBn } from "@/lib/format";

// Fixed bottom bar on small screens. Item count only: the cart total depends on
// server prices and is shown on /cart and at checkout, never guessed here.
export default function MobileCartBar() {
    const count = useCartCount();

    return (
        <div className="site-chrome mobile-cart-bar fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-16px_rgb(28_36_29/0.35)] backdrop-blur md:hidden">
            <div className="flex items-center gap-2 px-3 py-2.5">
                <a
                    href={whatsappLink(`হ্যালো ${SITE.name}, আমি অর্ডার করতে চাই।`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClasses({ variant: "spinach", size: "md", className: "flex-1" })}
                >
                    <ChatIcon size={18} />
                    WhatsApp-এ অর্ডার
                </a>
                <Link
                    href="/cart"
                    onClick={(e) => {
                        e.preventDefault();
                        openCart();
                    }}
                    className={buttonClasses({ variant: "primary", size: "md", className: "flex-1" })}
                    aria-label={count > 0 ? `কার্ট দেখুন, ${formatNumberBn(count)}টি আইটেম` : "কার্ট দেখুন, খালি"}
                >
                    <BagIcon size={18} />
                    কার্ট
                    <span aria-hidden="true" className="rounded-full bg-turmeric px-2 text-xs leading-5 font-bold text-ink">
                        {formatNumberBn(count)}
                    </span>
                </Link>
            </div>
        </div>
    );
}
