import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/Icons";

// Left-aligned section heading: a short handwritten note, the heading, an optional link
// on the right. No centred eyebrow pills.
export default function SectionHeading({ id, note, title, href, linkLabel, className = "" }) {
    return (
        <div className={`flex flex-wrap items-end justify-between gap-x-6 gap-y-2 ${className}`}>
            <div>
                {note ? <p className="font-hand text-subheading text-leaf">{note}</p> : null}
                <h2 id={id} className="font-display text-heading md:text-title">
                    {title}
                </h2>
            </div>
            {href ? (
                <Link href={href} className="inline-flex items-center gap-1.5 font-semibold text-leaf underline-offset-4 hover:underline">
                    {linkLabel}
                    <ArrowRightIcon size={16} />
                </Link>
            ) : null}
        </div>
    );
}
