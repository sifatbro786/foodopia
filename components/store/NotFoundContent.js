import Link from "next/link";
import Container from "@/components/ui/Container";
import { buttonClasses } from "@/components/ui/Button";
import { RotiIcon } from "@/components/ui/FoodIcons";

export default function NotFoundContent() {
    return (
        <Container className="py-14 md:py-20">
            <div className="mx-auto flex max-w-xl flex-col items-center text-center">
                <span className="flex h-28 w-28 items-center justify-center rounded-full bg-wheat">
                    <RotiIcon size={72} />
                </span>
                <p className="num mt-6 text-sm tracking-widest text-ink-soft">404</p>
                <h1 className="mt-1 font-display text-[2rem] leading-tight md:text-title">এই পাতাটা খুঁজে পাইনি</h1>
                <p className="mt-2 text-ink-soft">লিংকটা হয়তো বদলে গেছে। নিচে থেকে খাবার দেখুন বা হোমে ফিরে যান।</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Link href="/shop" className={buttonClasses({ variant: "primary", size: "lg" })}>
                        সব খাবার
                    </Link>
                    <Link href="/" className={buttonClasses({ variant: "secondary", size: "lg" })}>
                        হোমে ফিরুন
                    </Link>
                </div>
            </div>
        </Container>
    );
}
