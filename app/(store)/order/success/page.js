import Container from "@/components/ui/Container";
import OrderSuccessView from "@/components/store/checkout/OrderSuccessView";

export const metadata = {
    title: "অর্ডার পেয়েছি",
    robots: { index: false, follow: false },
};

export default function OrderSuccessPage() {
    return (
        <Container className="py-8 md:py-12">
            <OrderSuccessView />
        </Container>
    );
}
