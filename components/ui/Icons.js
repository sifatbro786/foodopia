// Small stroke icons, drawn inline so there is no icon library dependency.
// Decorative by default (aria-hidden). Give the parent control an accessible name.

function Svg({ size = 20, className = "", children }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
            className={className}
        >
            {children}
        </svg>
    );
}

export function SearchIcon(props) {
    return (
        <Svg {...props}>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
        </Svg>
    );
}

export function BagIcon(props) {
    return (
        <Svg {...props}>
            <path d="M5 8h14l-1.2 12H6.2L5 8Z" />
            <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
        </Svg>
    );
}

export function PhoneIcon(props) {
    return (
        <Svg {...props}>
            <path d="M5 4h3.5l2 5-2.4 1.5a11 11 0 0 0 5.4 5.4L15 13.5l5 2V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
        </Svg>
    );
}

export function ChatIcon(props) {
    return (
        <Svg {...props}>
            <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.3L4 20Z" />
        </Svg>
    );
}

export function PinIcon(props) {
    return (
        <Svg {...props}>
            <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" />
            <circle cx="12" cy="10" r="2.5" />
        </Svg>
    );
}

export function MailIcon(props) {
    return (
        <Svg {...props}>
            <rect x="3" y="5" width="18" height="14" rx="1" />
            <path d="m3 7 9 6 9-6" />
        </Svg>
    );
}

export function TruckIcon(props) {
    return (
        <Svg {...props}>
            <path d="M3 6h11v10H3zM14 9h4l3 3v4h-7" />
            <circle cx="7" cy="17.5" r="1.8" />
            <circle cx="17" cy="17.5" r="1.8" />
        </Svg>
    );
}

export function PlusIcon(props) {
    return (
        <Svg {...props}>
            <path d="M12 5v14M5 12h14" />
        </Svg>
    );
}

export function CopyIcon(props) {
    return (
        <Svg {...props}>
            <rect x="9" y="9" width="11" height="11" rx="2" />
            <path d="M5 15V6a2 2 0 0 1 2-2h9" />
        </Svg>
    );
}

export function CheckIcon(props) {
    return (
        <Svg {...props}>
            <path d="m5 12.5 4.5 4.5L19 7.5" />
        </Svg>
    );
}

export function ArrowRightIcon(props) {
    return (
        <Svg {...props}>
            <path d="M5 12h14M13 6l6 6-6 6" />
        </Svg>
    );
}

// Social icons (footer). Simple marks drawn in the same 24 px box, not the official SVG files.
export function FacebookIcon(props) {
    return (
        <Svg {...props}>
            <path
                fill="currentColor"
                stroke="none"
                d="M14.6 8h1.9V4.6c-.4-.1-1.5-.1-2.6-.1-2.6 0-4.3 1.6-4.3 4.5V11H7.5v3.6h2.1V21h3.7v-6.4h2.8l.5-3.6h-3.3V9.2c0-.7.4-1.2 1.3-1.2Z"
            />
        </Svg>
    );
}

export function InstagramIcon(props) {
    return (
        <Svg {...props}>
            <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
            <circle cx="12" cy="12" r="3.8" />
            <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
        </Svg>
    );
}

export function YoutubeIcon(props) {
    return (
        <Svg {...props}>
            <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
            <path d="M10.2 9.3v5.4l4.6-2.7-4.6-2.7Z" fill="currentColor" />
        </Svg>
    );
}

export function MessengerIcon(props) {
    return (
        <Svg {...props}>
            <path d="M12 3.5c-4.8 0-8.5 3.5-8.5 8 0 2.5 1.1 4.6 3 6.1v3l2.8-1.5c.9.3 1.8.4 2.7.4 4.8 0 8.5-3.5 8.5-8s-3.7-8-8.5-8Z" />
            <path d="m7.8 13.6 2.9-3.1 2.1 1.8 3.4-2.4-2.9 3.1-2.1-1.8-3.4 2.4Z" fill="currentColor" />
        </Svg>
    );
}
