import Link from "next/link";

// One button for links and actions. Pass `href` to render a Link.
// Variants:
//   primary   crimson, the money path (Add to cart, Checkout)
//   accent    turmeric with ink text, the main call on dark green blocks
//   spinach   green, WhatsApp / phone ordering
//   secondary ink outline, neutral actions on light backgrounds
//   light     white outline, secondary action on dark blocks
//   ghost     text link look with a button hit area

const BASE =
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50";

const VARIANTS = {
    primary: "bg-crimson text-white hover:bg-crimson-deep",
    accent: "bg-turmeric text-ink hover:bg-turmeric-deep",
    spinach: "bg-spinach text-white hover:bg-spinach-deep",
    secondary: "border border-ink/80 text-ink hover:bg-ink hover:text-cream",
    light: "border border-white/60 text-white hover:bg-white hover:text-spinach-deep",
    ghost: "text-spinach underline-offset-4 hover:underline",
};

const SIZES = {
    // 36 px visual, 44 px touch area (tap utility).
    sm: "tap h-9 px-4 text-sm",
    md: "h-11 px-5 text-[0.9375rem]",
    lg: "h-12 px-7 text-base",
};

export function buttonClasses({ variant = "primary", size = "md", className = "" } = {}) {
    return `${BASE} ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`;
}

export default function Button({ href, variant, size, className, children, type = "button", ...rest }) {
    const classes = buttonClasses({ variant, size, className });
    if (href) {
        return (
            <Link href={href} className={classes} {...rest}>
                {children}
            </Link>
        );
    }
    return (
        <button type={type} className={classes} {...rest}>
            {children}
        </button>
    );
}
