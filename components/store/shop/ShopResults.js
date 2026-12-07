import Link from "next/link";
import ProductCard from "@/components/store/ProductCard";
import { CategoryIcon, CookieIcon } from "@/components/ui/FoodIcons";
import { SearchIcon } from "@/components/ui/Icons";
import { buttonClasses } from "@/components/ui/Button";
import { getCategories } from "@/lib/data/categories";
import { getProducts, SORTS, STORAGE_TYPES } from "@/lib/data/products";
import { formatNumberBn, storageLabel } from "@/lib/format";

const SORT_LABELS = {
    default: "আমাদের সাজানো",
    "price-asc": "দাম: কম থেকে বেশি",
    "price-desc": "দাম: বেশি থেকে কম",
};

function first(v) {
    return Array.isArray(v) ? v[0] : v;
}

// Untrusted query string -> known values only. Unknown values are dropped, not echoed.
function normalise(raw, categorySlugs) {
    const category = first(raw.category);
    const storage = first(raw.storage);
    const sort = first(raw.sort);
    const q = (first(raw.q) || "").toString().trim().slice(0, 60);
    return {
        category: categorySlugs.includes(category) ? category : undefined,
        storage: STORAGE_TYPES.includes(storage) ? storage : undefined,
        sort: SORTS.includes(sort) ? sort : "default",
        q: q || undefined,
    };
}

function hrefWith(current, patch) {
    const next = { ...current, ...patch };
    const sp = new URLSearchParams();
    for (const key of ["q", "category", "storage", "sort"]) {
        const v = next[key];
        if (v && !(key === "sort" && v === "default")) sp.set(key, v);
    }
    const s = sp.toString();
    return s ? `/shop?${s}` : "/shop";
}

function Pill({ href, active, children }) {
    return (
        <Link
            href={href}
            scroll={false}
            aria-current={active ? "true" : undefined}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${active ? "bg-spinach text-white" : "bg-white text-ink ring-1 ring-line hover:ring-spinach"}`}
        >
            {children}
        </Link>
    );
}

// Rendered inside <Suspense> by /shop: reading searchParams is request-time data.
export default async function ShopResults({ searchParams }) {
    const [raw, categories] = await Promise.all([searchParams, getCategories()]);
    const f = normalise(raw, categories.map((c) => c.slug));
    const products = await getProducts({ categorySlug: f.category, storage: f.storage, q: f.q, sort: f.sort });
    const hasFilters = Boolean(f.category || f.storage || f.q);

    return (
        <>
            <form action="/shop" method="get" role="search" className="relative mt-6 max-w-xl">
                <label htmlFor="shop-q" className="sr-only">
                    খাবার খুঁজুন
                </label>
                <input
                    id="shop-q"
                    type="search"
                    name="q"
                    defaultValue={f.q || ""}
                    placeholder="নাম লিখে খুঁজুন, যেমন: পালংশাক, oats"
                    className="h-12 w-full rounded-full border border-line-strong/50 bg-white pr-14 pl-5 focus:outline-2 focus:outline-offset-1 focus:outline-spinach"
                />
                {f.category ? <input type="hidden" name="category" value={f.category} /> : null}
                {f.storage ? <input type="hidden" name="storage" value={f.storage} /> : null}
                {f.sort !== "default" ? <input type="hidden" name="sort" value={f.sort} /> : null}
                <button type="submit" className="absolute top-1.5 right-1.5 flex h-9 w-9 items-center justify-center rounded-full bg-spinach text-white">
                    <SearchIcon size={17} />
                    <span className="sr-only">খুঁজুন</span>
                </button>
            </form>

            <div className="mt-5 space-y-3">
                <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1" aria-label="ধরন">
                    <Pill href={hrefWith(f, { category: undefined })} active={!f.category}>
                        সব ধরন
                    </Pill>
                    {categories.map((c) => (
                        <Pill key={c._id} href={hrefWith(f, { category: c.slug })} active={f.category === c.slug}>
                            <CategoryIcon name={c.icon} size={22} />
                            {c.name.bn}
                        </Pill>
                    ))}
                </div>
                <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1" aria-label="রাখার ধরন">
                    <Pill href={hrefWith(f, { storage: undefined })} active={!f.storage}>
                        সব
                    </Pill>
                    {STORAGE_TYPES.map((s) => (
                        <Pill key={s} href={hrefWith(f, { storage: s })} active={f.storage === s}>
                            {storageLabel(s).bn}
                        </Pill>
                    ))}
                </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
                <p className="text-sm text-ink-soft" aria-live="polite">
                    <span className="num text-ink">{formatNumberBn(products.length)}</span>টি খাবার
                    {f.q ? (
                        <>
                            {" "}
                            &ldquo;<span className="font-semibold text-ink">{f.q}</span>&rdquo; এর জন্য
                        </>
                    ) : null}
                    {hasFilters ? (
                        <>
                            {" · "}
                            <Link href="/shop" className="font-semibold text-crimson hover:underline">
                                ফিল্টার মুছুন
                            </Link>
                        </>
                    ) : null}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm" aria-label="সাজান">
                    {SORTS.map((s) => (
                        <Link
                            key={s}
                            href={hrefWith(f, { sort: s })}
                            scroll={false}
                            aria-current={f.sort === s ? "true" : undefined}
                            className={f.sort === s ? "font-semibold text-spinach underline underline-offset-4" : "text-ink-soft hover:text-ink"}
                        >
                            {SORT_LABELS[s]}
                        </Link>
                    ))}
                </div>
            </div>

            {products.length ? (
                <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
                    {products.map((p) => (
                        <li key={p._id}>
                            <ProductCard product={p} />
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="mt-10 flex flex-col items-center rounded-[22px] bg-white px-4 py-12 text-center ring-1 ring-line">
                    <span className="flex h-20 w-20 items-center justify-center rounded-full bg-wheat">
                        <CookieIcon size={48} />
                    </span>
                    <p className="mt-4 font-display text-heading">কিছু পাওয়া যায়নি</p>
                    <p className="mt-1 text-ink-soft">অন্য নাম দিয়ে খুঁজুন, অথবা সব খাবার দেখুন।</p>
                    <Link href="/shop" className={buttonClasses({ variant: "spinach", size: "md", className: "mt-5" })}>
                        সব খাবার
                    </Link>
                </div>
            )}
        </>
    );
}
