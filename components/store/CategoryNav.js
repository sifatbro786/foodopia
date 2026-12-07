"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Container from "@/components/ui/Container";
import { CategoryIcon } from "@/components/ui/FoodIcons";

// Header category strip. Client only for the active state (usePathname).
// usePathname suspends on routes with a param not in generateStaticParams (cacheComponents),
// so SiteHeader wraps <CategoryNav> in <Suspense> with <CategoryNavList> (no active state)
// as the fallback. Same markup, so there is no layout shift.
export function CategoryNavList({ categories, pathname = null }) {
    return (
        <nav aria-label="খাবারের ধরন" className="border-t border-line">
            <Container>
                <ul className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto py-2 text-[0.9375rem]">
                    <li>
                        <Link
                            href="/shop"
                            aria-current={pathname === "/shop" ? "page" : undefined}
                            className="tap flex items-center rounded-full bg-spinach px-4 py-1.5 font-semibold whitespace-nowrap text-white hover:bg-spinach-deep"
                        >
                            সব খাবার
                        </Link>
                    </li>
                    {categories.map((c) => {
                        const href = `/category/${c.slug}`;
                        const active = pathname === href;
                        return (
                            <li key={c._id}>
                                <Link
                                    href={href}
                                    aria-current={active ? "page" : undefined}
                                    className={`tap flex items-center gap-1.5 rounded-full py-1.5 pr-3.5 pl-2 font-medium whitespace-nowrap ${active ? "bg-spinach-tint text-spinach" : "hover:bg-wheat"}`}
                                >
                                    <CategoryIcon name={c.icon} size={24} />
                                    {c.name.bn}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </Container>
        </nav>
    );
}

export default function CategoryNav({ categories }) {
    const pathname = usePathname();
    return <CategoryNavList categories={categories} pathname={pathname} />;
}
