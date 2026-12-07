import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Tag from "@/components/ui/Tag";
import { ChatIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/ui/Icons";
import { SITE, telLink, whatsappLink } from "@/lib/config/site";

// Policy and info routes are built in Phase 1C; links 404 until then.
const SHOP_LINKS = [
    { href: "/shop", label: "সব খাবার" },
    { href: "/track", label: "অর্ডার ট্র্যাক করুন" },
    { href: "/about", label: "আমাদের কথা" },
    { href: "/faq", label: "সাধারণ প্রশ্ন" },
    { href: "/contact", label: "যোগাযোগ" },
];

const POLICY_LINKS = [
    { href: "/policies/delivery", label: "ডেলিভারি নীতি" },
    { href: "/policies/returns", label: "রিটার্ন ও রিফান্ড" },
    { href: "/policies/privacy", label: "গোপনীয়তা নীতি" },
    { href: "/policies/terms", label: "শর্তাবলি" },
];

function FooterHeading({ children }) {
    return <h2 className="mb-4 font-display text-subheading text-ink">{children}</h2>;
}

export default function SiteFooter() {
    return (
        <footer className="border-t border-line bg-paper-deep">
            <div className="gingham h-3 border-b border-line" aria-hidden="true" />

            <Container className="grid gap-10 py-12 md:grid-cols-12">
                <div className="md:col-span-4">
                    <div className="flex items-center gap-3">
                        <Image
                            src={SITE.logo.src}
                            width={SITE.logo.width}
                            height={SITE.logo.height}
                            alt={SITE.logo.alt}
                            className="h-16 w-auto"
                        />
                        <p className="font-display text-heading text-maroon">{SITE.name}</p>
                    </div>
                    <p className="mt-4 max-w-sm text-ink-soft">{SITE.tagline.bn}</p>
                    <p className="mt-4 flex items-start gap-2 text-sm">
                        <PinIcon size={18} className="mt-0.5 shrink-0 text-maroon" />
                        <span>
                            {SITE.address.bn}
                            <br />
                            <a
                                href={SITE.address.mapUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-leaf underline underline-offset-4"
                            >
                                ম্যাপে দেখুন
                            </a>
                        </span>
                    </p>
                </div>

                <div className="md:col-span-3">
                    <FooterHeading>যোগাযোগ</FooterHeading>
                    <ul className="space-y-2.5 text-sm">
                        <li>
                            <a href={telLink()} className="flex items-center gap-2 hover:text-maroon">
                                <PhoneIcon size={17} className="text-ink-soft" />
                                {SITE.phone.display}
                            </a>
                        </li>
                        <li>
                            <a
                                href={whatsappLink()}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 hover:text-maroon"
                            >
                                <ChatIcon size={17} className="text-ink-soft" />
                                WhatsApp {SITE.whatsapp.display}
                            </a>
                        </li>
                        <li>
                            <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 hover:text-maroon">
                                <MailIcon size={17} className="text-ink-soft" />
                                {SITE.email}
                            </a>
                        </li>
                        <li className="flex gap-4 pt-1">
                            <a href={SITE.socials.facebook} target="_blank" rel="noopener noreferrer" className="font-semibold text-leaf hover:underline">
                                Facebook
                            </a>
                            <a href={SITE.socials.messenger} target="_blank" rel="noopener noreferrer" className="font-semibold text-leaf hover:underline">
                                Messenger
                            </a>
                        </li>
                    </ul>
                </div>

                <nav aria-label="কেনাকাটা" className="md:col-span-2">
                    <FooterHeading>কেনাকাটা</FooterHeading>
                    <ul className="space-y-2.5 text-sm">
                        {SHOP_LINKS.map((l) => (
                            <li key={l.href}>
                                <Link href={l.href} className="hover:text-maroon">
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="md:col-span-3">
                    <nav aria-label="নীতিমালা">
                        <FooterHeading>নীতিমালা</FooterHeading>
                        <ul className="space-y-2.5 text-sm">
                            {POLICY_LINKS.map((l) => (
                                <li key={l.href}>
                                    <Link href={l.href} className="hover:text-maroon">
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <p className="mt-6 mb-2 text-sm font-semibold">পেমেন্ট</p>
                    <ul className="flex flex-wrap gap-2">
                        {SITE.payments.map((p) => (
                            <li key={p.id}>
                                <Tag>{p.bn}</Tag>
                            </li>
                        ))}
                    </ul>
                </div>
            </Container>

            <div className="border-t border-line">
                <Container className="flex flex-col gap-3 py-5 text-caption text-ink-soft md:flex-row md:items-start md:justify-between md:gap-10">
                    <p className="shrink-0">© {SITE.name}। সব অধিকার সংরক্ষিত।</p>
                    <p className="max-w-2xl md:text-right">{SITE.healthNote.bn}</p>
                </Container>
            </div>
        </footer>
    );
}
