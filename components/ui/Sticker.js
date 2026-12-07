// Sticker label: a small tilted tag with the logo's dashed stitch. For product facts
// like storage type, or a hand-written note. Not for discounts or invented claims.

const TONES = {
    oat: "bg-oat text-ink",
    maroon: "bg-maroon text-paper",
    leaf: "bg-leaf text-paper",
    paper: "bg-paper text-ink border border-line",
};

const TILTS = {
    left: "-rotate-3",
    right: "rotate-2",
    none: "",
};

export default function Sticker({ tone = "oat", tilt = "left", hand = false, className = "", children }) {
    return (
        <span
            className={`stitch inline-flex items-center rounded-[2px] px-3 py-1.5 text-caption font-semibold leading-none shadow-[1px_1px_0_rgb(34_28_24/0.18)] ${TONES[tone] || TONES.oat} ${TILTS[tilt] || ""} ${hand ? "font-hand text-[0.9375rem] font-normal" : ""} ${className}`}
        >
            {children}
        </span>
    );
}
