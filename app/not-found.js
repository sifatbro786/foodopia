import StoreLayout from "@/app/(store)/layout";
import NotFoundContent from "@/components/store/NotFoundContent";

export const metadata = {
    title: "পাতা পাওয়া যায়নি",
    robots: { index: false, follow: true },
};

// Unmatched URLs render in the root layout only (no route group around them), so this wraps
// the store layout itself to keep the header, fonts and footer on every 404.
export default function NotFound() {
    return (
        <StoreLayout>
            <NotFoundContent />
        </StoreLayout>
    );
}
