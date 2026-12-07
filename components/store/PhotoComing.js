// Shown where a product has no real photo yet. Honest empty state instead of a stock
// photo that would look like someone else's product (DECISIONS D8).
export default function PhotoComing({ name, className = "" }) {
    return (
        <div className={`gingham-soft flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center ${className}`}>
            <span className="stitch rounded-[2px] bg-paper px-4 py-2 font-hand text-subheading text-maroon">
                ছবি আসছে
            </span>
            {name ? <span className="text-caption text-ink-soft">{name}</span> : null}
        </div>
    );
}
