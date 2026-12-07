import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/Icons";

// Left-aligned section heading: short eyebrow, heading, optional link on the right.
export default function SectionHeading({ id, eyebrow, title, href, linkLabel, className = "" }) {
    return (
        <div className={`flex flex-wrap items-end justify-between gap-x-6 gap-y-2 ${className}`}>
            <div>
                {eyebrow ? <p className="text-sm font-semibold text-spinach">{eyebrow}</p> : null}
                <h2 id={id} className="font-display text-[1.75rem] leading-tight md:text-title">
                    {title}
                </h2>
            </div>
            {href ? (
                <Link href={href} className="tap inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-spinach ring-1 ring-line hover:ring-spinach">
                    {linkLabel}
                    <ArrowRightIcon size={16} />
                </Link>
            ) : null}
        </div>
    );
}
