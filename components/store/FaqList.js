// Native <details> list: works without JS and with the keyboard.
export default function FaqList({ items }) {
    return (
        <div className="space-y-3">
            {items.map((item) => (
                <details key={item.q} className="group rounded-2xl bg-white px-5 ring-1 ring-line open:ring-spinach/40">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                        {item.q}
                        <span
                            aria-hidden="true"
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-spinach-tint text-lg leading-none text-spinach transition-transform group-open:rotate-45"
                        >
                            +
                        </span>
                    </summary>
                    <p className="pb-5 text-ink-soft">{item.a}</p>
                </details>
            ))}
        </div>
    );
}
