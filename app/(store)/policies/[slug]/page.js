import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/store/PageHeader";
import PageSkeleton from "@/components/store/PageSkeleton";
import { POLICIES, POLICY_SLUGS } from "@/lib/content/policies";
import { getDeliveryInfo } from "@/lib/data/delivery";
import { chargeLabel, chargeRuleBn } from "@/lib/checkout/delivery";

export function generateStaticParams() {
    return POLICY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const policy = POLICIES[slug];
    if (!policy) return { title: "নীতিমালা" };
    return { title: policy.title, description: policy.intro, alternates: { canonical: `/policies/${slug}` } };
}

async function PolicyContent({ params }) {
    const { slug } = await params;
    const policy = POLICIES[slug];
    if (!policy) notFound();
    const zones = policy.showZones ? (await getDeliveryInfo()).zones : [];

    return (
        <>
            <PageHeader title={policy.title} intro={policy.intro} crumbs={[{ href: "/", label: "হোম" }, { label: policy.title }]} patternId={`policy-${slug}`} />
            <Container className="py-8 md:py-12">
                <div className="grid gap-8 lg:grid-cols-12">
                    <nav aria-label="অন্য নীতিমালা" className="lg:col-span-3">
                        <ul className="flex flex-wrap gap-2 lg:flex-col">
                            {POLICY_SLUGS.map((s) => (
                                <li key={s}>
                                    <Link
                                        href={`/policies/${s}`}
                                        aria-current={s === slug ? "page" : undefined}
                                        className={`tap block rounded-full px-4 py-2 text-sm font-semibold ${s === slug ? "bg-spinach text-white" : "bg-white ring-1 ring-line hover:ring-spinach"}`}
                                    >
                                        {POLICIES[s].title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <article className="space-y-6 lg:col-span-9">
                        {policy.sections.map((sec) => (
                            <section key={sec.h} className="rounded-[22px] bg-white p-5 ring-1 ring-line md:p-6">
                                <h2 className="font-display text-heading">{sec.h}</h2>
                                {sec.p.map((para) => (
                                    <p key={para} className="mt-2 text-ink-soft">
                                        {para}
                                    </p>
                                ))}
                            </section>
                        ))}
                        {zones.length ? (
                            <section className="rounded-[22px] bg-spinach-tint p-5 md:p-6">
                                <h2 className="font-display text-heading">এলাকা অনুযায়ী চার্জ</h2>
                                <ul className="mt-3 space-y-2">
                                    {zones.map((z) => (
                                        <li key={z._id} className="flex items-center justify-between gap-4 rounded-2xl bg-white px-4 py-3">
                                            <span>
                                                <span className="font-semibold">{z.name.bn}</span>
                                                <span className="block text-caption text-ink-soft">
                                                    {z.areasNote.bn} · {z.etaText.bn}
                                                </span>
                                                {chargeRuleBn(z) ? <span className="block text-caption text-ink-soft">{chargeRuleBn(z)}</span> : null}
                                            </span>
                                            <span className="num shrink-0 text-crimson">{chargeLabel(z)}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        ) : null}
                    </article>
                </div>
            </Container>
        </>
    );
}

// Not async: params awaited inside Suspense (see CLAUDE.md trap 14).
export default function PolicyPage({ params }) {
    return (
        <Suspense fallback={<PageSkeleton variant="category" />}>
            <PolicyContent params={params} />
        </Suspense>
    );
}
