import { CategoryIcon } from "@/components/ui/FoodIcons";

// Shown where a product has no real photo yet: the category icon on a soft tint.
// Honest empty state instead of a stock photo of someone else's food (DECISIONS D8).
export default function PhotoComing({ icon, name, compact = false, className = "" }) {
    return (
        <div className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-wheat p-3 text-center ${className}`}>
            <CategoryIcon name={icon} size={compact ? 44 : 72} />
            <span className="text-caption font-semibold text-ink-soft">ছবি শিগগিরই</span>
            {name && !compact ? <span className="text-caption text-ink-soft/80">{name}</span> : null}
        </div>
    );
}
