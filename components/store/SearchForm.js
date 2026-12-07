import { SearchIcon } from "@/components/ui/Icons";

// Plain GET form to /shop?q=. Works without JS. /shop arrives in Phase 1B.
// `id` must be unique per page (the header renders a desktop and a mobile copy).
export default function SearchForm({ id, className = "" }) {
    return (
        <form action="/shop" method="get" role="search" className={`relative ${className}`}>
            <label htmlFor={id} className="sr-only">
                খাবার খুঁজুন
            </label>
            <input
                id={id}
                type="search"
                name="q"
                autoComplete="off"
                placeholder="রুটি, পাউরুটি, কুকিজ খুঁজুন"
                className="h-11 w-full rounded-full border border-transparent bg-wheat/70 pr-12 pl-5 text-[0.9375rem] text-ink placeholder:text-ink-soft focus:border-line-strong focus:bg-white focus:outline-2 focus:outline-offset-1 focus:outline-spinach"
            />
            <button
                type="submit"
                className="tap absolute! top-1 right-1 inline-flex h-9 w-9 items-center justify-center rounded-full bg-spinach text-white hover:bg-spinach-deep"
            >
                <SearchIcon size={17} />
                <span className="sr-only">খুঁজুন</span>
            </button>
        </form>
    );
}
