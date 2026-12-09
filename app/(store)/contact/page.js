import Container from "@/components/ui/Container";
import PageHeader from "@/components/store/PageHeader";
import { buttonClasses } from "@/components/ui/Button";
import { ChatIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/ui/Icons";
import { SITE, telLink, whatsappLink } from "@/lib/config/site";

export const metadata = {
    alternates: { canonical: "/contact" },
    title: "যোগাযোগ",
    description: `${SITE.address.bn} · ${SITE.phone.display}`,
};

function Card({ Icon, title, children }) {
    return (
        <div className="flex gap-4 rounded-[22px] bg-white p-5 ring-1 ring-line md:p-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-spinach-tint text-spinach">
                <Icon size={22} />
            </span>
            <div className="min-w-0">
                <h2 className="font-display text-subheading">{title}</h2>
                <div className="mt-1 text-ink-soft">{children}</div>
            </div>
        </div>
    );
}

export default function ContactPage() {
    return (
        <>
            <PageHeader title="যোগাযোগ" intro={`অর্ডার, প্রশ্ন বা অভিযোগ ফোন বা WhatsApp-এ জানান। ${SITE.hours.bn}।`} crumbs={[{ href: "/", label: "হোম" }, { label: "যোগাযোগ" }]} />
            <Container className="py-8 md:py-12">
                <div className="grid gap-4 md:grid-cols-2">
                    <Card Icon={PhoneIcon} title="ফোন">
                        <a href={telLink()} className="num text-[1.25rem] text-ink hover:text-crimson">
                            {SITE.phone.display}
                        </a>
                        <p className="text-sm">{SITE.hours.bn}</p>
                    </Card>
                    <Card Icon={ChatIcon} title="WhatsApp ও Messenger">
                        <div className="mt-1 flex flex-wrap gap-2">
                            <a href={whatsappLink("হ্যালো Foodopia")} target="_blank" rel="noopener noreferrer" className={buttonClasses({ variant: "spinach", size: "sm" })}>
                                WhatsApp {SITE.whatsapp.display}
                            </a>
                            <a href={SITE.socials.messenger} target="_blank" rel="noopener noreferrer" className={buttonClasses({ variant: "secondary", size: "sm" })}>
                                Messenger
                            </a>
                        </div>
                    </Card>
                    <Card Icon={PinIcon} title="ঠিকানা">
                        <p>{SITE.address.bn}</p>
                        <a href={SITE.address.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block font-semibold text-spinach underline underline-offset-4">
                            Google Maps এ দেখুন
                        </a>
                        <p className="mt-1 text-sm">নিজে এসে নিতে চাইলে আগে ফোন করে আসবেন।</p>
                    </Card>
                    <Card Icon={MailIcon} title="ইমেইল">
                        <a href={`mailto:${SITE.email}`} className="break-all text-ink hover:text-crimson">
                            {SITE.email}
                        </a>
                        <p className="mt-1 text-sm">
                            Facebook:{" "}
                            <a href={SITE.socials.facebook} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                                inn.healthyfood
                            </a>
                        </p>
                    </Card>
                </div>
            </Container>
        </>
    );
}
