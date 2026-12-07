import NotFoundContent from "@/components/store/NotFoundContent";

// notFound() inside store pages renders inside the (store) layout; NotFoundContent's
// data-bare-page hides that layout's header, footer and cart bar (D42).
export default function StoreNotFound() {
    return <NotFoundContent />;
}
