import Link from "next/link";
import Container from "@/components/ui/Container";
import Tag from "@/components/ui/Tag";
import { ScooterIcon } from "@/components/ui/FoodIcons";
import { SITE } from "@/lib/config/site";
import { chargeRuleBn } from "@/lib/checkout/delivery";
import { formatClockBn, formatTaka } from "@/lib/format";

// Delivery rules at a glance. Display only: the real charge is computed on the server at checkout.
export default function DeliveryBand({ zones, settings, nationwideProducts }) {
    return (
        <section aria-labelledby="home-delivery" className="pt-14 md:pt-20">
            <Container>
                <div className="grid gap-8 rounded-[22px] bg-spinach-tint p-6 md:rounded-block md:p-10 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-5">
                        <ScooterIcon size={72} />
                        <p className="mt-4 text-sm font-semibold text-spinach">ডেলিভারি</p>
                        <h2 id="home-delivery" className="font-display text-[1.75rem] leading-tight md:text-title">
                            <span className="num">{formatClockBn(settings.cutoffTime)}</span>র মধ্যে অর্ডার, পরদিন বাসায়
                        </h2>
                        <p className="mt-3 text-ink-soft">
                            {settings.deliveryDays.bn}। ঢাকায় আমরা নিজেরাই পৌঁছে দিই, {settings.deliveryWindow.bn}। যাওয়ার আগে ফোন করে নিই।
                        </p>

                        <p className="mt-6 text-sm font-semibold">টাকা দেবেন যেভাবে</p>
                        <ul className="mt-2 flex flex-wrap gap-2">
                            {SITE.payments.map((p) => (
                                <li key={p.id}>
                                    <span className="inline-flex rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold ring-1 ring-line">{p.bn}</span>
                                </li>
                            ))}
                        </ul>
                        {settings.pickup?.enabled ? <p className="mt-5 text-sm text-ink-soft">{settings.pickup.text.bn}</p> : null}
                    </div>

                    <div className="lg:col-span-7">
                        <ul className="space-y-3">
                            {zones.map((z) => (
                                <li key={z._id} className="flex items-center justify-between gap-4 rounded-2xl bg-white p-4 md:p-5">
                                    <div>
                                        <p className="font-display text-subheading">{z.name.bn}</p>
                                        <p className="text-caption text-ink-soft">{z.areasNote.bn}</p>
                                        <p className="mt-1 text-sm text-spinach">{z.etaText.bn}</p>
                                        {chargeRuleBn(z) ? <p className="mt-1 text-caption text-ink-soft">{chargeRuleBn(z)}</p> : null}
                                    </div>
                                    <p className="num shrink-0 text-right text-[1.75rem] leading-none text-crimson">
                                        {formatTaka(z.charge)}
                                        {z.weightPricing ? <span className="block pt-1 font-body text-caption font-normal text-ink-soft">থেকে</span> : null}
                                    </p>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-5 rounded-2xl bg-white/60 p-4 text-sm md:p-5">
                            <p>
                                <span className="font-semibold">ফ্রোজেন রুটি, পাউরুটি, কাবাব আর মিষ্টি শুধু ঢাকা শহরে।</span>{" "}
                                কুরিয়ারে ঠান্ডা রাখা যায় না, তাই এগুলো ঢাকার বাইরে পাঠাই না। ঢাকার বাইরে যায়:
                            </p>
                            <ul className="mt-2.5 flex flex-wrap gap-2">
                                {nationwideProducts.map((p) => (
                                    <li key={p._id}>
                                        <Link href={`/product/${p.slug}`}>
                                            <Tag tone="spinach">{p.name.bn}</Tag>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-2.5 text-ink-soft">ঢাকার বাইরের অর্ডারে ডেলিভারি চার্জ আগে বিকাশ বা নগদে পাঠাতে হয়।</p>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
