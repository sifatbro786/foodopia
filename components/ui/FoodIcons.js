// Flat food icons for categories, steps and empty states, plus a tiled outline pattern
// for coloured backgrounds. Drawn for Foodopia, no icon library.
// Icons are decorative (aria-hidden): the text next to them carries the meaning.

function Icon({ size = 48, className = "", children }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 48 48"
            aria-hidden="true"
            focusable="false"
            className={`shrink-0 ${className}`}
        >
            {children}
        </svg>
    );
}

export function BreadIcon(props) {
    return (
        <Icon {...props}>
            <path d="M7 21c0-7 7-11 17-11s17 4 17 11c0 2.6-1.6 3.6-3 3.8V37a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3V24.8C8.6 24.6 7 23.6 7 21z" fill="#E3A04B" />
            <path d="M12.5 26h23v11a1.8 1.8 0 0 1-1.8 1.8H14.3a1.8 1.8 0 0 1-1.8-1.8z" fill="#F7D9A8" />
            <path d="M17 15l2.6 3.8M23 14l2.6 3.8M29 15l2.6 3.8" stroke="#B4681F" strokeWidth="2.2" strokeLinecap="round" />
        </Icon>
    );
}

export function RotiIcon(props) {
    return (
        <Icon {...props}>
            <ellipse cx="24" cy="34" rx="18" ry="6.5" fill="#C4844A" />
            <ellipse cx="24" cy="29" rx="18" ry="6.5" fill="#DDA466" />
            <ellipse cx="24" cy="24" rx="18" ry="6.5" fill="#F1CB8E" />
            <circle cx="17" cy="23" r="1.7" fill="#B8732F" />
            <circle cx="27" cy="25.5" r="1.3" fill="#B8732F" />
            <circle cx="31.5" cy="22" r="1.8" fill="#C98B4E" />
            <circle cx="22" cy="26" r="1" fill="#C98B4E" />
            <path d="M17 14c-1.8-2 1.8-3.2 0-6M24 14c-1.8-2 1.8-3.2 0-6M31 14c-1.8-2 1.8-3.2 0-6" stroke="#C9B89A" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </Icon>
    );
}

export function CookieIcon(props) {
    return (
        <Icon {...props}>
            <circle cx="24" cy="24" r="17" fill="#D99A56" />
            <circle cx="24" cy="24" r="16" fill="none" stroke="#BE7C3B" strokeWidth="2" />
            <circle cx="18" cy="18" r="2.4" fill="#5A3218" />
            <circle cx="29.5" cy="16.5" r="2" fill="#5A3218" />
            <circle cx="31" cy="28.5" r="2.6" fill="#5A3218" />
            <circle cx="20" cy="31" r="2.2" fill="#5A3218" />
            <ellipse cx="25" cy="24" rx="2.4" ry="1.3" fill="#F5DBAE" transform="rotate(-25 25 24)" />
            <ellipse cx="14" cy="26" rx="2" ry="1.1" fill="#F5DBAE" transform="rotate(30 14 26)" />
            <ellipse cx="35" cy="21" rx="2" ry="1.1" fill="#F5DBAE" transform="rotate(-40 35 21)" />
        </Icon>
    );
}

export function KebabIcon(props) {
    return (
        <Icon {...props}>
            <g transform="rotate(-40 24 24)">
                <path d="M2 24h44" stroke="#8B5A2B" strokeWidth="2.6" strokeLinecap="round" />
                <circle cx="44.5" cy="24" r="2" fill="#8B5A2B" />
                {[11, 22.5, 34].map((x) => (
                    <g key={x}>
                        <rect x={x - 5.5} y="18" width="11" height="12" rx="5" fill="#B5622A" />
                        <rect x={x - 3.5} y="19.5" width="7" height="4" rx="2" fill="#D0864A" />
                        <circle cx={x - 1.5} cy="27" r="1" fill="#4E8A3E" />
                        <circle cx={x + 2} cy="25.5" r="0.9" fill="#4E8A3E" />
                    </g>
                ))}
            </g>
        </Icon>
    );
}

export function SweetsIcon(props) {
    return (
        <Icon {...props}>
            <circle cx="17.5" cy="20" r="7.5" fill="#FFF3DA" />
            <circle cx="30.5" cy="20" r="7.5" fill="#F8E4BC" />
            <circle cx="15" cy="17.5" r="2" fill="#FFFFFF" />
            <circle cx="28" cy="17.5" r="2" fill="#FFFFFF" />
            <path d="M5 24h38c0 9.4-8.5 16-19 16S5 33.4 5 24z" fill="#A3172F" />
            <rect x="4" y="22" width="40" height="4" rx="2" fill="#7E0F22" />
            <path d="M11 31c3 3.2 8 5 13 5" stroke="#E8707F" strokeWidth="2" strokeLinecap="round" fill="none" />
            <rect x="17" y="39" width="14" height="3.5" rx="1.75" fill="#7E0F22" />
        </Icon>
    );
}

export function HoneyIcon(props) {
    return (
        <Icon {...props}>
            <rect x="14" y="6" width="20" height="6.5" rx="2" fill="#1E5631" />
            <rect x="15.5" y="12" width="17" height="4" fill="#F7EAD0" />
            <rect x="11" y="15" width="26" height="27" rx="7" fill="#F2B233" />
            <path d="M28.5 15c0 3 1.6 4 1.6 6.2a1.6 1.6 0 0 1-3.2 0c0-2.2 1.6-3.2 1.6-6.2z" fill="#D99A1B" />
            <rect x="14.5" y="19" width="3" height="15" rx="1.5" fill="#FFF3C4" opacity="0.75" />
            <rect x="18" y="25" width="14" height="10" rx="2" fill="#FFF9EE" />
            <ellipse cx="25" cy="30" rx="3.6" ry="2.2" fill="#B4681F" />
        </Icon>
    );
}

export function MomoIcon(props) {
    return (
        <Icon {...props}>
            <ellipse cx="24" cy="39" rx="20" ry="4" fill="#1E5631" />
            <path d="M6 33c0-9.4 8-18 18-18s18 8.6 18 18c0 2.8-2.2 4.6-5 4.6H11c-2.8 0-5-1.8-5-4.6z" fill="#F6E7C8" />
            <path d="M8.5 33.5c4.4 2.6 9.6 3.6 15.5 3.6s11.1-1 15.5-3.6" stroke="#E2CB9C" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M24 15v9M18.5 17.5c1.4 3 3.2 5 5.5 6.5M29.5 17.5c-1.4 3-3.2 5-5.5 6.5M14 22c2.6 1.8 6 2.6 10 2M34 22c-2.6 1.8-6 2.6-10 2" stroke="#D8BB86" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            <circle cx="24" cy="14.5" r="2.6" fill="#EAD3A2" />
            <path d="M16 10c-1.6-1.8 1.6-3 0-6M32 10c-1.6-1.8 1.6-3 0-6" stroke="#C9B89A" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </Icon>
    );
}

// Ingredient icons for the menu board (D49): the vegetable or grain each roti is made with.

export function BeetrootIcon(props) {
    return (
        <Icon {...props}>
            <path d="M22.5 20.5c-3.2-4.2-8-6.2-12.5-5.2 1.2 5.2 5.6 8.2 11 7.2z" fill="#3E7B3A" />
            <path d="M25.5 20.5c2-5.2 6-9.2 11.5-9.4-.4 5.2-4.2 9.4-10 10.4z" fill="#4E8A3E" />
            <path d="M24 20.5c-1.8-5.2-1.2-10.4 1.4-14.5 2.6 4.1 2.8 9.3.6 14.5z" fill="#5C9A48" />
            <path d="M24 22v-7M22.6 22l-6.2-4.4M25.4 22l6.4-6.6" stroke="#A3172F" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M24 21c7.6 0 12 5.1 12 11.4 0 6-5.2 10.2-12 10.2s-12-4.2-12-10.2C12 26.1 16.4 21 24 21z" fill="#A3172F" />
            <path d="M24 42.4c0 2.2-.6 3.6-1.8 4.6" stroke="#7E0F22" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            <path d="M17 29c1-2.6 3.2-4.4 6-5" stroke="#D9506A" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d="M16.5 35.5c4.2 1.8 10.8 1.8 15 0" stroke="#7E0F22" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" fill="none" />
        </Icon>
    );
}

// One leaf, drawn upright from (24, 42); the bunch rotates copies of it.
const SPINACH_LEAF = "M24 42C13.5 34 13 17 24 5c11 12 10.5 29 0 37z";

export function SpinachIcon(props) {
    return (
        <Icon {...props}>
            {[
                [-34, "#2F6B33"],
                [34, "#3E7B3A"],
                [0, "#1E5631"],
            ].map(([deg, fill]) => (
                <g key={deg} transform={`rotate(${deg} 24 42)`}>
                    <path d={SPINACH_LEAF} fill={fill} />
                    <path d="M24 40V11M24 30l-5-4M24 30l5-4M24 21l-4-3.5M24 21l4-3.5" stroke="#A9C98A" strokeWidth="1.2" strokeLinecap="round" fill="none" />
                </g>
            ))}
            <rect x="21.5" y="40" width="5" height="6" rx="2" fill="#E8D3A2" />
        </Icon>
    );
}

export function OatsIcon(props) {
    return (
        <Icon {...props}>
            <path d="M24 46c0-12-1.6-24 2-40" stroke="#B98A3E" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            {[
                [24.6, 14, 17.5, 15, -32],
                [25.2, 11, 31.5, 13, 34],
                [24.2, 22, 16.5, 24.5, -36],
                [24.6, 20, 32, 22.5, 36],
                [24, 30, 18, 33.5, -30],
                [24.2, 28.5, 30.5, 32, 30],
            ].map(([sx, sy, x, y, deg]) => (
                <g key={`${x}-${y}`}>
                    <path d={`M${sx} ${sy}L${x} ${y - 3}`} stroke="#C9A86A" strokeWidth="1.1" strokeLinecap="round" />
                    <ellipse cx={x} cy={y} rx="2.8" ry="4.6" fill="#EBD6A6" stroke="#C9A86A" strokeWidth="1" transform={`rotate(${deg} ${x} ${y})`} />
                </g>
            ))}
        </Icon>
    );
}

// Ear of wheat. `grain` / `dark` colour it: golden for classic atta, brown for red wheat.
function WheatEar({ grain, dark, ...props }) {
    const kernels = [12.5, 19.5, 26.5, 33.5];
    return (
        <Icon {...props}>
            <path d="M24 46V11" stroke={dark} strokeWidth="1.8" strokeLinecap="round" />
            <path d="M24 41c-4.6-.6-8-3.6-9-8.4 4.8.2 8.2 3.4 9 8.4z" fill="#6E8F45" />
            <ellipse cx="24" cy="7.5" rx="2.9" ry="4.6" fill={grain} stroke={dark} strokeWidth="1" />
            {kernels.map((y) => (
                <g key={y}>
                    <ellipse cx="19.8" cy={y} rx="3" ry="5" fill={grain} stroke={dark} strokeWidth="1" transform={`rotate(-34 19.8 ${y})`} />
                    <ellipse cx="28.2" cy={y} rx="3" ry="5" fill={grain} stroke={dark} strokeWidth="1" transform={`rotate(34 28.2 ${y})`} />
                </g>
            ))}
            <path d="M16.5 9.5 13 4M31.5 9.5 35 4M15 16.5l-4.5-4M33 16.5l4.5-4" stroke={dark} strokeWidth="1" strokeLinecap="round" opacity="0.7" />
        </Icon>
    );
}

export function WheatIcon(props) {
    return <WheatEar grain="#E9B45C" dark="#B07A2A" {...props} />;
}

export function RedWheatIcon(props) {
    return <WheatEar grain="#A8573A" dark="#6E3320" {...props} />;
}

export function FlourIcon(props) {
    return (
        <Icon {...props}>
            <path d="M14 13c3-3 17-3 20 0l3.2 23.5a5 5 0 0 1-5 5.5H15.8a5 5 0 0 1-5-5.5z" fill="#F7EAD0" />
            <path d="M14 13c3-3 17-3 20 0l3.2 23.5a5 5 0 0 1-5 5.5H15.8a5 5 0 0 1-5-5.5z" fill="none" stroke="#C9A86E" strokeWidth="1.6" />
            <path d="M15 14c3.5 2 14.5 2 18 0" stroke="#B4681F" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d="M24 39V23" stroke="#B4681F" strokeWidth="1.6" strokeLinecap="round" />
            {[
                [21.2, 26, -35],
                [26.8, 26, 35],
                [21.2, 31, -35],
                [26.8, 31, 35],
            ].map(([cx, cy, r]) => (
                <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx="2" ry="3.4" fill="#E3A04B" transform={`rotate(${r} ${cx} ${cy})`} />
            ))}
            <ellipse cx="24" cy="21.5" rx="1.8" ry="3" fill="#E3A04B" />
        </Icon>
    );
}

export function RollingPinIcon(props) {
    return (
        <Icon {...props}>
            <ellipse cx="24" cy="38" rx="15" ry="4.5" fill="#F1CB8E" />
            <g transform="rotate(-18 24 22)">
                <rect x="10" y="16.5" width="28" height="11" rx="5.5" fill="#E3A04B" />
                <rect x="13" y="18.5" width="13" height="2.5" rx="1.25" fill="#F7D9A8" />
                <rect x="3" y="19.5" width="8" height="5" rx="2.5" fill="#B4681F" />
                <rect x="37" y="19.5" width="8" height="5" rx="2.5" fill="#B4681F" />
            </g>
        </Icon>
    );
}

export function SnowflakeIcon(props) {
    return (
        <Icon {...props}>
            <circle cx="24" cy="24" r="20" fill="#E4F0E2" />
            <g stroke="#1E5631" strokeWidth="2.4" strokeLinecap="round" fill="none">
                <path d="M24 10v28M11.9 17l24.2 14M11.9 31l24.2-14" />
                <path d="M20.5 12.5L24 15.5l3.5-3M20.5 35.5L24 32.5l3.5 3M13 21.8l4.4-.9-1.4-4.3M35 26.2l-4.4.9 1.4 4.3M13 26.2l4.4.9-1.4 4.3M35 21.8l-4.4-.9 1.4-4.3" />
            </g>
        </Icon>
    );
}

export function ScooterIcon(props) {
    return (
        <Icon {...props}>
            <rect x="6" y="15" width="15" height="12" rx="2.5" fill="#F2B233" />
            <path d="M6 20h15" stroke="#A3172F" strokeWidth="2" />
            <path d="M10 31h13l4-9h7l4 9h1.5c0 2.8-2 4-4 4H13.5c-2.2 0-3.8-1.6-3.5-4z" fill="#1E5631" />
            <path d="M34 22l-2.5-8h-4.5" stroke="#1C241D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx="14" cy="36" r="5" fill="#1C241D" />
            <circle cx="14" cy="36" r="1.8" fill="#FFF9EE" />
            <circle cx="36" cy="36" r="5" fill="#1C241D" />
            <circle cx="36" cy="36" r="1.8" fill="#FFF9EE" />
        </Icon>
    );
}

// `tick`: ink on turmeric circles, white on green ones (white on spinach 8.6:1).
export function CheckIcon({ size = 18, className = "", tick = "#1C241D" }) {
    return (
        <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true" focusable="false" className={`shrink-0 ${className}`}>
            <circle cx="10" cy="10" r="10" fill="currentColor" />
            <path d="M6 10.3l2.6 2.5L14 7.5" stroke={tick} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
    );
}

// Category slug -> icon, used by the category row, header strip and empty photo tiles.
export const CATEGORY_ICONS = {
    bread: BreadIcon,
    roti: RotiIcon,
    cookie: CookieIcon,
    kebab: KebabIcon,
    sweets: SweetsIcon,
    honey: HoneyIcon,
    momo: MomoIcon,
    // Ingredients (menu board); also available to the admin icon picker later.
    beetroot: BeetrootIcon,
    spinach: SpinachIcon,
    oats: OatsIcon,
    wheat: WheatIcon,
    "red-wheat": RedWheatIcon,
};

export function CategoryIcon({ name, ...props }) {
    const Cmp = CATEGORY_ICONS[name] || RotiIcon;
    return <Cmp {...props} />;
}

// Tiled outline pattern (wheat, leaf, beetroot, roti, oats) for coloured blocks.
// Colour via text-* with low opacity, e.g. className="text-white/10". `id` must be unique per page.
export function FoodPattern({ id, className = "" }) {
    return (
        <svg aria-hidden="true" focusable="false" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}>
            <defs>
                <pattern id={id} width="220" height="220" patternUnits="userSpaceOnUse">
                    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        {/* wheat */}
                        <g transform="translate(18 16) rotate(-14)">
                            <path d="M16 62C15 48 15 32 17 12" />
                            {[
                                [12, 18, -32],
                                [22, 18, 32],
                                [11, 28, -32],
                                [23, 28, 32],
                                [11, 38, -32],
                                [23, 38, 32],
                            ].map(([cx, cy, r]) => (
                                <ellipse key={`w${cx}-${cy}`} cx={cx} cy={cy} rx="3.4" ry="6" transform={`rotate(${r} ${cx} ${cy})`} />
                            ))}
                            <ellipse cx="17" cy="8" rx="3" ry="5.5" />
                        </g>
                        {/* spinach leaf */}
                        <g transform="translate(120 14) rotate(18)">
                            <path d="M24 40C8 35 5 18 22 6c17 8 19 26 2 34z" />
                            <path d="M24 52v-13M24 39C23 29 22 19 22 9M23 30l-8-5M23 22l-7-5M23 30l9-6M22 20l8-6" />
                        </g>
                        {/* beetroot */}
                        <g transform="translate(150 120) rotate(-8)">
                            <path d="M24 18C12 18 7 28 13 36c3 4 8 6 11 9 3-3 8-5 11-9 6-8 1-18-11-18z" />
                            <path d="M24 45c1 2 2 3 4 3M22 18c-4-7-6-12-3-16 5 3 5 9 3 16M26 18c3-7 8-10 12-9-2 5-7 8-12 9" />
                        </g>
                        {/* roti */}
                        <g transform="translate(40 128)">
                            <circle cx="24" cy="24" r="20" />
                            <circle cx="17" cy="19" r="1.6" />
                            <circle cx="29" cy="22" r="1.3" />
                            <circle cx="23" cy="31" r="1.8" />
                            <circle cx="31" cy="31" r="1" />
                        </g>
                        {/* oats */}
                        {[
                            [100, 100, 30],
                            [112, 92, -20],
                            [106, 112, 60],
                            [196, 64, 10],
                            [24, 104, -40],
                        ].map(([cx, cy, r]) => (
                            <ellipse key={`o${cx}-${cy}`} cx={cx} cy={cy} rx="2.6" ry="4.6" transform={`rotate(${r} ${cx} ${cy})`} />
                        ))}
                    </g>
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${id})`} />
        </svg>
    );
}
