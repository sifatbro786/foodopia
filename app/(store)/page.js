import Link from "next/link";
import Container from "@/components/ui/Container";

// Temporary. The real homepage is Phase 1A, after the styleguide is approved.
export default function HomePage() {
    return (
        <Container className="py-20">
            <p className="font-hand text-heading text-maroon">শিগগিরই</p>
            <h1 className="mt-2 max-w-xl font-display text-title">
                দোকান সাজানো চলছে
            </h1>
            <p className="mt-4 max-w-xl text-ink-soft">
                হোমপেজ পরের ধাপে আসবে। ডিজাইন দেখতে{" "}
                <Link href="/styleguide" className="text-leaf underline underline-offset-4">
                    স্টাইলগাইড
                </Link>{" "}
                খুলুন।
            </p>
        </Container>
    );
}
