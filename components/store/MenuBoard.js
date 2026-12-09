import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { buttonClasses } from "@/components/ui/Button";
import { ChatIcon } from "@/components/ui/Icons";
import { CategoryIcon, FoodPattern } from "@/components/ui/FoodIcons";
import { SITE, logoWidth, whatsappLink } from "@/lib/config/site";
import { buildMenu } from "@/lib/content/menu";
import { formatPerPiece, formatTaka } from "@/lib/format";

// The client's printed menu as a web section (D49): numbered groups, dotted rules, prices from
// the catalogue. Home renders it as a section (h2); /menu renders it as the page (h1).
// Every price links to its product page, where the pack is chosen and added to the cart.

const num = (i) => String(i).padStart(2, "0");

function GroupTitle({ n, title, children }) {
    return (
        <h3 className="flex items-center gap-3">
            <span className="num w-7 shrink-0 text-sm text-crimson">{num(n)}</span>
            {children}
            <span>
                <span className="font-display text-heading leading-tight">{title.bn}</span>{" "}
                <span className="text-caption text-ink-soft">{title.en}</span>
            </span>
        </h3>
    );
}

function Price({ slug, variant }) {
    if (!variant || typeof variant.price !== "number") return <span className="text-ink-soft">নেই</span>;
    const each = formatPerPiece(variant.price, variant.pcs);
    return (
        <Link href={`/product/${slug}`} className="inline-block py-1 leading-tight hover:underline hover:decoration-crimson hover:underline-offset-4">
            <span className="num block text-[1.0625rem] text-crimson">{formatTaka(variant.price)}</span>
            {each ? <span className="block text-caption text-ink-soft">পিস {each}</span> : null}
        </Link>
    );
}

const ROW = "border-t border-dashed border-line-strong/40";

function PairGroup({ n, group }) {
    return (
        <div className="break-inside-avoid pb-10">
            <GroupTitle n={n} title={group.title}>
                <span aria-hidden="true" className="h-4 w-4 shrink-0 rounded-full ring-2 ring-white" style={{ backgroundColor: group.swatch, boxShadow: "0 0 0 1px rgb(28 36 29 / 0.15)" }} />
            </GroupTitle>
            <table className="mt-3 w-full text-sm">
                <thead>
                    <tr className="text-caption text-ink-soft">
                        <th scope="col" className="py-2 pl-10 text-left font-semibold">
                            আটা
                        </th>
                        <th scope="col" className="py-2 text-right font-semibold">
                            রুটি <span className="block font-normal">{group.flatbreadPack?.bn}</span>
                        </th>
                        <th scope="col" className="py-2 pl-3 text-right font-semibold">
                            {/* Pack text is "1টি পাউরুটি"; under the word পাউরুটি that reads twice, so "প্রতিটি". */}
                            পাউরুটি <span className="block font-normal">{group.breadPack?.pcs === 1 ? "প্রতিটি" : group.breadPack?.bn}</span>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {group.rows.map((r) => (
                        <tr key={r.label} className={ROW}>
                            <th scope="row" className="py-2 pl-10 text-left font-semibold">
                                {r.label}
                            </th>
                            <td className="py-2 text-right">{r.flatbread ? <Price slug={r.flatbread.slug} variant={r.flatbread.variant} /> : <span className="text-ink-soft">নেই</span>}</td>
                            <td className="py-2 pl-3 text-right">{r.bread ? <Price slug={r.bread.slug} variant={r.bread.variant} /> : <span className="text-ink-soft">নেই</span>}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function OptionsGroup({ n, product }) {
    const pack = product.variants[0]?.pack;
    return (
        <div className="break-inside-avoid pb-10">
            <GroupTitle n={n} title={product.name}>
                <CategoryIcon name={product.category?.icon} size={28} />
            </GroupTitle>
            <table className="mt-3 w-full text-sm">
                <thead>
                    <tr className="text-caption text-ink-soft">
                        <th scope="col" className="py-2 pl-10 text-left font-semibold">
                            {product.optionName?.bn}
                        </th>
                        <th scope="col" className="py-2 text-right font-semibold">
                            {pack?.bn}
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {product.variants.map((v) => (
                        <tr key={v._id} className={ROW}>
                            <th scope="row" className="py-2 pl-10 text-left font-semibold">
                                {v.option?.bn || v.pack?.bn}
                            </th>
                            <td className="py-2 text-right">
                                <Price slug={product.slug} variant={v} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function SinglesGroup({ start, products }) {
    return (
        <ol className="break-inside-avoid space-y-5 pb-10">
            {products.map((p, i) => {
                const v = p.variants.find((x) => x.isDefault) || p.variants[0];
                return (
                    <li key={p._id} className="flex items-end gap-3">
                        <span className="num mb-1 w-7 shrink-0 self-start pt-1.5 text-sm text-crimson">{num(start + i)}</span>
                        <span className="min-w-0">
                            <span className="flex items-center gap-2">
                                <CategoryIcon name={p.category?.icon} size={26} />
                                <Link href={`/product/${p.slug}`} className="font-display text-[1.25rem] leading-tight hover:text-crimson">
                                    {p.name.bn}
                                </Link>
                            </span>
                            <span className="mt-0.5 block text-caption text-ink-soft">
                                {p.name.en} · {v?.pack?.bn}
                            </span>
                        </span>
                        {/* Dotted leader, the way a printed menu runs the name to the price. */}
                        <span aria-hidden="true" className="mb-2.5 min-w-6 flex-1 border-b-2 border-dotted border-line-strong/50" />
                        <span className="shrink-0 text-right">
                            <Price slug={p.slug} variant={v} />
                        </span>
                    </li>
                );
            })}
        </ol>
    );
}

export default function MenuBoard({ products, as = "section" }) {
    const groups = buildMenu(products);
    const isPage = as === "page";
    const Heading = isPage ? "h1" : "h2";

    return (
        <section id="menu" aria-labelledby="menu-title" className={isPage ? "pt-6 md:pt-8" : "scroll-mt-4 pt-14 md:pt-20"}>
            <Container>
                <div className="overflow-hidden rounded-[22px] bg-white ring-1 ring-line md:rounded-block">
                    <div className="relative flex flex-wrap items-center justify-between gap-5 bg-spinach px-6 py-6 text-white md:px-10 md:py-8">
                        <FoodPattern id="menu-pattern" className="text-white/[0.07]" />
                        <div className="relative flex items-center gap-4">
                            {/* Logo PNG has a white box: cream disc, as in the footer. */}
                            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-cream p-1 md:h-20 md:w-20">
                                <Image src={SITE.logo.src} width={logoWidth(72)} height={72} alt="" sizes="72px" className="h-auto w-full" />
                            </span>
                            <div>
                                <p className="text-sm font-semibold text-cream/85">এক নজরে সব দাম</p>
                                <Heading id="menu-title" className="font-display text-[2rem] leading-tight md:text-title">
                                    {SITE.name} মেনু ও দাম
                                </Heading>
                            </div>
                        </div>
                        <a
                            href={whatsappLink("হ্যালো, মেনু দেখে অর্ডার করতে চাই।")}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={buttonClasses({ variant: "accent", size: "md", className: "relative" })}
                        >
                            <ChatIcon size={18} />
                            WhatsApp <span className="num">{SITE.whatsapp.display}</span>
                        </a>
                    </div>

                    <div className="px-5 pt-8 sm:px-8 md:px-10 md:pt-10 lg:columns-2 lg:gap-14">
                        {groups.map((g) => {
                            if (g.kind === "pair") return <PairGroup key={g.key} n={g.n} group={g} />;
                            if (g.kind === "options") return <OptionsGroup key={g.key} n={g.n} product={g.product} />;
                            return <SinglesGroup key={g.key} start={g.n} products={g.products} />;
                        })}
                    </div>

                    <p className="border-t border-line bg-cream/60 px-6 py-4 text-caption text-ink-soft md:px-10">
                        সব দাম টাকায়, প্রতি প্যাকের। ডেলিভারি চার্জ আলাদা, চেকআউটে ওজন দেখে হিসাব হয়। দামে চাপ দিলে খাবারের পাতায় গিয়ে কার্টে যোগ করতে পারবেন।
                    </p>
                </div>
            </Container>
        </section>
    );
}
