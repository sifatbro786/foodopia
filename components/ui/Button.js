import Link from "next/link";

// One button for links and actions. Pass `href` to render a Link.
// Variants:
//   primary   maroon, for Add to cart / Checkout (the money path)
//   secondary ink outline, for neutral actions
//   leaf      for WhatsApp / phone ordering
//   ghost     text link look with button hit area

const BASE =
    "inline-flex items-center justify-center gap-2 rounded-[3px] font-semibold whitespace-nowrap transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50";

const VARIANTS = {
    primary: "border border-maroon bg-maroon text-paper hover:border-maroon-deep hover:bg-maroon-deep",
    secondary: "border border-ink bg-transparent text-ink hover:bg-ink hover:text-paper",
    leaf: "border border-leaf bg-leaf text-paper hover:border-leaf-deep hover:bg-leaf-deep",
    ghost: "border border-transparent bg-transparent text-leaf underline-offset-4 hover:underline",
};

const SIZES = {
    sm: "h-9 px-3.5 text-sm",
    md: "h-11 px-5 text-[0.9375rem]",
    lg: "h-12 px-6 text-base",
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
