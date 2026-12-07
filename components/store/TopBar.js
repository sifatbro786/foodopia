import Container from "@/components/ui/Container";
import { ChatIcon, TruckIcon } from "@/components/ui/Icons";
import { SITE, whatsappLink } from "@/lib/config/site";

export default function TopBar() {
    return (
        <div className="bg-ink text-[0.8125rem] text-paper">
            <Container className="flex items-center justify-between gap-4 py-2">
                <p className="flex min-w-0 items-center gap-2">
                    <TruckIcon size={16} className="shrink-0 text-oat" />
                    <span className="truncate">{SITE.delivery.short.bn}</span>
                </p>
                <div className="hidden shrink-0 items-center gap-5 md:flex">
                    <a
                        href={whatsappLink()}
                        className="flex items-center gap-1.5 hover:text-oat"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <ChatIcon size={15} />
                        WhatsApp {SITE.whatsapp.display}
                    </a>
                    <a
                        href={SITE.socials.messenger}
                        className="hover:text-oat"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Messenger
                    </a>
                </div>
            </Container>
        </div>
    );
}
