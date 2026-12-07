// Flat, square tag for factual chips: delivery scope, stock state, confirmed diet tags.

const TONES = {
    neutral: "border-line-strong text-ink-soft bg-transparent",
    leaf: "border-leaf/40 bg-leaf-tint text-leaf",
    maroon: "border-maroon/30 bg-maroon-tint text-maroon",
};

export default function Tag({ tone = "neutral", className = "", children }) {
    return (
        <span
            className={`inline-flex items-center gap-1 rounded-tag border px-2 py-0.5 text-caption font-medium ${TONES[tone] || TONES.neutral} ${className}`}
        >
            {children}
        </span>
    );
}
