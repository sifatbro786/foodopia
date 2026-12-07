import Container from "@/components/ui/Container";
import Breadcrumbs from "@/components/store/Breadcrumbs";
import CartPageView from "@/components/store/cart/CartPageView";

export const metadata = {
    title: "কার্ট",
    robots: { index: false, follow: false },
};

export default function CartPage() {
    return (
        <Container className="py-6 md:py-8" data-hide-cart-bar="">
            <Breadcrumbs items={[{ href: "/", label: "হোম" }, { label: "কার্ট" }]} />
            <h1 className="mt-3 mb-6 font-display text-[2rem] leading-tight md:text-title">আপনার কার্ট</h1>
            <CartPageView />
        </Container>
    );
}
