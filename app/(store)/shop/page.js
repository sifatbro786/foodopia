import { Suspense } from "react";
import Container from "@/components/ui/Container";
import Breadcrumbs from "@/components/store/Breadcrumbs";
import GridSkeleton from "@/components/store/shop/GridSkeleton";
import ShopResults from "@/components/store/shop/ShopResults";

export const metadata = {
    alternates: { canonical: "/shop" },
    title: "সব খাবার",
    description: "বিটরুট, পালংশাক, ওটস আর লাল আটার রুটি ও পাউরুটি, চিকেন মোমো, কুকিজ, কাবাব, মিষ্টি আর মধু ও বাদাম।",
};

// Not async: the heading is part of the static shell; filters stream in behind Suspense
// because searchParams is request-time data under cacheComponents.
export default function ShopPage({ searchParams }) {
    return (
        <Container className="py-6 md:py-8">
            <Breadcrumbs items={[{ href: "/", label: "হোম" }, { label: "সব খাবার" }]} />
            <h1 className="mt-3 font-display text-[2rem] leading-tight md:text-title">সব খাবার</h1>
            <p className="mt-1 text-ink-soft">ধরন বা রাখার ধরন বেছে নিন, অথবা নাম লিখে খুঁজুন।</p>
            <Suspense fallback={<GridSkeleton />}>
                <ShopResults searchParams={searchParams} />
            </Suspense>
        </Container>
    );
}
