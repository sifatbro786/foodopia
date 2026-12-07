// Delivery day options in Dhaka time. Client-only use (needs the current time):
// calling Date in a Server Component would break prerendering under cacheComponents.

const DHAKA_PARTS = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
});

const LABEL = new Intl.DateTimeFormat("bn-BD-u-nu-latn", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });

// "2026-12-07|before" or "2026-12-07|after" relative to the cutoff. A primitive, so it is a
// stable useSyncExternalStore snapshot until the date or the cutoff side changes.
export function dhakaDayKey(cutoff = "20:00", now = Date.now()) {
    const p = Object.fromEntries(DHAKA_PARTS.formatToParts(new Date(now)).map((x) => [x.type, x.value]));
    const hm = `${p.hour}:${p.minute}`;
    return `${p.year}-${p.month}-${p.day}|${hm < cutoff ? "before" : "after"}`;
}

// Next `count` delivery days: tomorrow if ordered before the cutoff, else the day after.
export function deliveryDateOptions(dayKey, count = 3) {
    if (!dayKey) return [];
    const [date, side] = dayKey.split("|");
    const [y, m, d] = date.split("-").map(Number);
    const first = side === "before" ? 1 : 2;
    return Array.from({ length: count }, (_, i) => {
        const offset = first + i;
        const dt = new Date(Date.UTC(y, m - 1, d + offset));
        const value = dt.toISOString().slice(0, 10);
        const label = LABEL.format(dt);
        return { value, label: offset === 1 ? `আগামীকাল, ${label}` : label };
    });
}
