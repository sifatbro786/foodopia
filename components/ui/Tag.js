// Small pill for factual chips: delivery scope, storage, stock state, confirmed diet tags.

const TONES = {
    neutral: "bg-wheat text-ink-soft",
    spinach: "bg-spinach-tint text-spinach",
    crimson: "bg-crimson-tint text-crimson",
    turmeric: "bg-turmeric-tint text-ink",
    white: "bg-white/90 text-ink shadow-sm",
};

export default function Tag({ tone = "neutral", className = "", children }) {
    return (
        <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-caption font-semibold ${TONES[tone] || TONES.neutral} ${className}`}
        >
            {children}
        </span>
    );
}
