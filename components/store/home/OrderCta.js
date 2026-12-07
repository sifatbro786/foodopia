import Container from "@/components/ui/Container";
import { buttonClasses } from "@/components/ui/Button";
import { ChatIcon, PhoneIcon } from "@/components/ui/Icons";
import { FoodPattern, RotiIcon } from "@/components/ui/FoodIcons";
import { SITE, telLink, whatsappLink } from "@/lib/config/site";

// Closing call-out: many Foodopia buyers order by phone or WhatsApp.
export default function OrderCta() {
    return (
        <section aria-labelledby="home-cta" className="py-14 md:py-20">
            <Container>
                <div className="relative overflow-hidden rounded-[22px] bg-crimson text-white md:rounded-block">
                    <FoodPattern id="cta-pattern" className="text-white/[0.08]" />
                    <div className="relative grid gap-8 p-7 md:grid-cols-12 md:items-center md:p-12">
                        <div className="md:col-span-7">
                            <RotiIcon size={64} className="mb-3" />
                            <h2 id="home-cta" className="font-display text-[1.75rem] leading-tight md:text-title">
                                ফোনে বা WhatsApp-এ অর্ডার দিন
                            </h2>
                            <p className="mt-3 max-w-lg text-white/85">
                                কোন প্যাক নেবেন বুঝতে পারছেন না? আমাদের বলুন কতজন খাবেন, আমরা মিলিয়ে দেব।
                            </p>
                        </div>
                        <div className="flex flex-col gap-3 sm:flex-row md:col-span-5 md:flex-col md:items-end">
                            <a
                                href={whatsappLink("হ্যালো, আমি অর্ডার করতে চাই।")}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={buttonClasses({ variant: "accent", size: "lg", className: "w-full md:w-72" })}
                            >
                                <ChatIcon size={18} />
                                WhatsApp {SITE.whatsapp.display}
                            </a>
                            <a href={telLink()} className={buttonClasses({ variant: "light", size: "lg", className: "w-full md:w-72" })}>
                                <PhoneIcon size={18} />
                                কল করুন {SITE.phone.display}
                            </a>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
