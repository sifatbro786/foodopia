import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { ChatIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/ui/Icons";
import { FoodPattern } from "@/components/ui/FoodIcons";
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
    return <h2 className="mb-4 font-display text-subheading text-white">{children}</h2>;
}

export default function SiteFooter() {
    return (
        <footer className="site-chrome relative overflow-hidden bg-spinach-deep text-cream/85">
            <FoodPattern id="footer-pattern" className="text-white/[0.04]" />
            <Container className="relative grid gap-10 py-14 md:grid-cols-12">
                <div className="md:col-span-4">
                    <div className="flex items-center gap-3">
                        {/* Logo PNG has a white box: sit it on a cream disc so it reads on dark green. */}
                        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-cream p-1.5">
                            <Image src={SITE.logo.src} width={SITE.logo.width} height={SITE.logo.height} alt={SITE.logo.alt} sizes="72px" className="h-auto w-full" />
                        </span>
                        <p className="font-display text-[1.75rem] text-white">{SITE.name}</p>
                    </div>
                    <p className="mt-4 max-w-sm">{SITE.tagline.bn}</p>
                    <p className="mt-4 flex items-start gap-2 text-sm">
                        <PinIcon size={18} className="mt-0.5 shrink-0 text-turmeric" />
                        <span>
                            {SITE.address.bn}
                            <br />
                            <a href={SITE.address.mapUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-turmeric underline underline-offset-4">
                                ম্যাপে দেখুন
                            </a>
                        </span>
                    </p>
                </div>

                <div className="md:col-span-3">
                    <FooterHeading>যোগাযোগ</FooterHeading>
                    <ul className="space-y-0.5 text-sm">
                        <li>
                            <a href={telLink()} className="flex min-h-11 items-center gap-2 hover:text-turmeric">
                                <PhoneIcon size={17} />
                                {SITE.phone.display}
                            </a>
                        </li>
                        <li>
                            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 hover:text-turmeric">
                                <ChatIcon size={17} />
                                WhatsApp {SITE.whatsapp.display}
                            </a>
                        </li>
                        <li>
                            <a href={`mailto:${SITE.email}`} className="flex min-h-11 items-center gap-2 hover:text-turmeric">
                                <MailIcon size={17} />
                                {SITE.email}
                            </a>
                        </li>
                        <li className="flex gap-2 pt-2">
                            <a href={SITE.socials.facebook} target="_blank" rel="noopener noreferrer" className="tap rounded-full bg-white/10 px-3.5 py-1.5 font-semibold text-white hover:bg-white/20">
                                Facebook
                            </a>
                            <a href={SITE.socials.messenger} target="_blank" rel="noopener noreferrer" className="tap rounded-full bg-white/10 px-3.5 py-1.5 font-semibold text-white hover:bg-white/20">
                                Messenger
                            </a>
                        </li>
                    </ul>
                </div>

                <nav aria-label="কেনাকাটা" className="md:col-span-2">
                    <FooterHeading>কেনাকাটা</FooterHeading>
                    <ul className="space-y-0.5 text-sm">
                        {SHOP_LINKS.map((l) => (
                            <li key={l.href}>
                                <Link href={l.href} className="inline-flex min-h-11 items-center hover:text-turmeric">
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="md:col-span-3">
                    <nav aria-label="নীতিমালা">
                        <FooterHeading>নীতিমালা</FooterHeading>
                        <ul className="space-y-0.5 text-sm">
                            {POLICY_LINKS.map((l) => (
                                <li key={l.href}>
                                    <Link href={l.href} className="inline-flex min-h-11 items-center hover:text-turmeric">
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <p className="mt-6 mb-2 text-sm font-semibold text-white">পেমেন্ট</p>
                    <ul className="flex flex-wrap gap-2">
                        {SITE.payments.map((p) => (
                            <li key={p.id} className="rounded-full bg-white/10 px-3 py-1 text-sm">
                                {p.bn}
                            </li>
                        ))}
                    </ul>
                </div>
            </Container>

            <div className="relative border-t border-white/10">
                <Container className="flex flex-col gap-3 py-5 text-caption text-cream/70 md:flex-row md:items-start md:justify-between md:gap-10">
                    <p className="shrink-0">© {SITE.name}। সব অধিকার সংরক্ষিত।</p>
                    <p className="max-w-2xl md:text-right">{SITE.healthNote.bn}</p>
                </Container>
            </div>
        </footer>
    );
}
