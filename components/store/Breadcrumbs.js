import Link from "next/link";

// items: [{ href?, label }]. The last item is the current page (no link).
export default function Breadcrumbs({ items }) {
    return (
        <nav aria-label="আপনি এখানে" className="text-sm text-ink-soft">
            <ol className="flex flex-wrap items-center gap-1.5">
                {items.map((item, i) => {
                    const last = i === items.length - 1;
                    return (
                        <li key={item.label} className="flex items-center gap-1.5">
                            {item.href && !last ? (
                                <Link href={item.href} className="hover:text-spinach hover:underline">
                                    {item.label}
                                </Link>
                            ) : (
                                <span aria-current={last ? "page" : undefined} className={last ? "font-semibold text-ink" : ""}>
                                    {item.label}
                                </span>
                            )}
                            {!last ? <span aria-hidden="true">/</span> : null}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
