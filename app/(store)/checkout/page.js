import Container from "@/components/ui/Container";
import Breadcrumbs from "@/components/store/Breadcrumbs";
import CheckoutView from "@/components/store/checkout/CheckoutView";
import { getDeliveryInfo } from "@/lib/data/delivery";

export const metadata = {
    title: "চেকআউট",
    robots: { index: false, follow: false },
};

export default async function CheckoutPage() {
    // Cached read: zones and cutoff are part of the static shell.
    const { zones, settings } = await getDeliveryInfo();
    const zoneOptions = zones.map((z) => ({
        slug: z.slug,
        name: z.name,
        areasNote: z.areasNote,
        etaText: z.etaText,
        charge: z.charge,
        weightPricing: z.weightPricing || null,
        advanceDeliveryCharge: Boolean(z.advanceDeliveryCharge),
    }));

    return (
        // data-hide-cart-bar: the mobile cart bar would cover the order button (globals.css, D39).
        <Container className="py-6 md:py-8" data-hide-cart-bar="">
            <Breadcrumbs items={[{ href: "/", label: "হোম" }, { href: "/cart", label: "কার্ট" }, { label: "চেকআউট" }]} />
            <h1 className="mt-3 mb-6 font-display text-[2rem] leading-tight md:text-title">চেকআউট</h1>
            <CheckoutView zones={zoneOptions} cutoffTime={settings.cutoffTime} />
        </Container>
    );
}
