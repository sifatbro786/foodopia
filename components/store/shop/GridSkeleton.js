// Fallback while /shop reads its search params. Same grid as the real results.
export default function GridSkeleton({ count = 8 }) {
    return (
        <div aria-hidden="true" className="mt-6">
            <div className="h-12 max-w-xl animate-pulse rounded-full bg-wheat" />
            <div className="mt-5 flex gap-2">
                {Array.from({ length: 5 }, (_, i) => (
                    <div key={i} className="h-9 w-24 animate-pulse rounded-full bg-wheat" />
                ))}
            </div>
            <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: count }, (_, i) => (
                    <li key={i} className="rounded-2xl bg-white p-3 ring-1 ring-line">
                        <div className="aspect-square animate-pulse rounded-xl bg-wheat" />
                        <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-wheat" />
                        <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-wheat" />
                    </li>
                ))}
            </ul>
        </div>
    );
}
