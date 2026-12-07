import Container from "@/components/ui/Container";

// Fallback for pages whose content awaits route params inside <Suspense>
// (cacheComponents: keeps the shell instant on client navigation).
export default function PageSkeleton({ variant = "product" }) {
    return (
        <Container className="py-6 md:py-8" aria-hidden="true">
            <div className="h-4 w-48 animate-pulse rounded bg-wheat" />
            {variant === "product" ? (
                <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:gap-12">
                    <div className="aspect-square animate-pulse rounded-[22px] bg-wheat lg:col-span-7" />
                    <div className="space-y-4 lg:col-span-5">
                        <div className="h-10 w-3/4 animate-pulse rounded bg-wheat" />
                        <div className="h-4 w-1/3 animate-pulse rounded bg-wheat" />
                        <div className="h-48 animate-pulse rounded-[22px] bg-wheat" />
                    </div>
                </div>
            ) : (
                <>
                    <div className="mt-4 h-32 animate-pulse rounded-[22px] bg-wheat" />
                    <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                        {Array.from({ length: 4 }, (_, i) => (
                            <div key={i} className="aspect-[3/4] animate-pulse rounded-2xl bg-wheat" />
                        ))}
                    </div>
                </>
            )}
        </Container>
    );
}
