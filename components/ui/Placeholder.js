// Visible marker for content the client has not supplied yet. It is meant to be seen
// in reviews, so the client knows what to send. Every use maps to docs/CONTENT-NEEDED.md.

export default function Placeholder({ className = "", children }) {
    return (
        <span
            className={`inline-block rounded-[2px] border border-dashed border-maroon/50 bg-maroon-tint px-1.5 py-0.5 font-body text-caption font-medium text-maroon ${className}`}
        >
            [PLACEHOLDER: {children}]
        </span>
    );
}
