import Container from "@/components/ui/Container";
import FaqList from "@/components/store/FaqList";
import PageHeader from "@/components/store/PageHeader";
import { buttonClasses } from "@/components/ui/Button";
import { ChatIcon } from "@/components/ui/Icons";
import { whatsappLink } from "@/lib/config/site";
import { buildFaq } from "@/lib/content/faq";
import { getDeliveryInfo } from "@/lib/data/delivery";

export const metadata = {
    alternates: { canonical: "/faq" },
    title: "সাধারণ প্রশ্ন",
    description: "ফ্রোজেন রুটি রাখা ও গরম করা, ডেলিভারি, পেমেন্ট আর রিটার্ন নিয়ে প্রশ্নের উত্তর।",
};

export default async function FaqPage() {
    const delivery = await getDeliveryInfo();
    const items = buildFaq(delivery);

    return (
        <>
            <PageHeader title="সাধারণ প্রশ্ন" intro="রাখা, গরম করা, ডেলিভারি আর পেমেন্ট নিয়ে যা সবাই জানতে চান।" crumbs={[{ href: "/", label: "হোম" }, { label: "সাধারণ প্রশ্ন" }]} />
            <Container className="py-8 md:py-12">
                <div className="mx-auto max-w-3xl">
                    <FaqList items={items} />
                    <div className="mt-8 rounded-[22px] bg-wheat p-6 text-center">
                        <p className="font-display text-heading">উত্তর পাননি?</p>
                        <a
                            href={whatsappLink("হ্যালো, একটা প্রশ্ন ছিল।")}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={buttonClasses({ variant: "spinach", size: "md", className: "mt-4" })}
                        >
                            <ChatIcon size={18} />
                            WhatsApp-এ জিজ্ঞেস করুন
                        </a>
                    </div>
                </div>
            </Container>
        </>
    );
}
