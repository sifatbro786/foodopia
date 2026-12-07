"use client";

import { useState } from "react";
import { TextField } from "@/components/ui/Field";
import { buttonClasses } from "@/components/ui/Button";
import { ChatIcon } from "@/components/ui/Icons";
import { normalizeBdPhone } from "@/lib/checkout/rules";
import { telLink, whatsappLink } from "@/lib/config/site";

// Order number + phone (an order number alone is guessable; Phase 4 also uses a guest token).
// Phase 1C: orders are not stored yet, so a valid form hands the buyer to WhatsApp / phone.
export default function TrackForm() {
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(null);

    function onSubmit(e) {
        e.preventDefault();
        const form = Object.fromEntries(new FormData(e.currentTarget));
        const orderNo = String(form.orderNo || "").trim().toUpperCase();
        const phone = normalizeBdPhone(form.phone);
        const next = {};
        if (!/^FDP-\d{6}-\d{4}$/.test(orderNo)) next.orderNo = "অর্ডার নম্বর এভাবে লিখুন: FDP-261207-1234";
        if (!phone) next.phone = "11 সংখ্যার সঠিক মোবাইল নম্বর দিন";
        setErrors(next);
        if (!Object.keys(next).length) setSubmitted({ orderNo, phone });
    }

    return (
        <div className="mx-auto max-w-xl rounded-[22px] bg-white p-5 ring-1 ring-line md:p-7">
            <form noValidate onSubmit={onSubmit} className="space-y-4">
                <TextField id="tr-orderNo" name="orderNo" label="অর্ডার নম্বর" placeholder="FDP-261207-1234" required autoComplete="off" error={errors.orderNo} />
                <TextField id="tr-phone" name="phone" label="অর্ডারের মোবাইল নম্বর" prefix="+88" inputMode="numeric" placeholder="01XXXXXXXXX" required autoComplete="tel-national" error={errors.phone} />
                <button type="submit" className={buttonClasses({ variant: "primary", size: "lg", className: "w-full" })}>
                    অর্ডার খুঁজুন
                </button>
            </form>

            {submitted ? (
                <div role="status" className="mt-5 rounded-2xl bg-turmeric-tint p-4 text-sm">
                    <p>অনলাইনে অর্ডার ট্র্যাকিং শিগগিরই চালু হবে। এখন অর্ডারের খবর জানতে ফোন বা WhatsApp করুন, অর্ডার নম্বর বলবেন।</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                        <a href={whatsappLink(`হ্যালো, আমার অর্ডার ${submitted.orderNo} এর খবর জানতে চাই।`)} target="_blank" rel="noopener noreferrer" className={buttonClasses({ variant: "spinach", size: "sm" })}>
                            <ChatIcon size={16} />
                            WhatsApp
                        </a>
                        <a href={telLink()} className={buttonClasses({ variant: "secondary", size: "sm" })}>
                            কল করুন
                        </a>
                    </div>
                </div>
            ) : null}
        </div>
    );
}
