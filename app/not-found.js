import NotFoundContent from "@/components/store/NotFoundContent";
import { storeFontVariables } from "@/lib/fonts/store";

export const metadata = {
    title: "পাতা পাওয়া যায়নি",
    robots: { index: false, follow: true },
};

// Unmatched URLs (root layout only) and notFound() in (landing). The page is bare (D42): it brings
// its own logo row, so it no longer wraps the store layout. The font wrapper is needed because
// font variables live on the store / landing wrapper, not :root (CLAUDE.md trap 2).
export default function NotFound() {
    return (
        <div className={`${storeFontVariables} flex min-h-full flex-1 flex-col font-body text-ink`}>
            <NotFoundContent />
        </div>
    );
}
