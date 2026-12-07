import Link from "next/link";
import Container from "@/components/ui/Container";
import Tag from "@/components/ui/Tag";
import { buttonClasses } from "@/components/ui/Button";
import { ChatIcon } from "@/components/ui/Icons";
import { SITE, whatsappLink } from "@/lib/config/site";
import { formatClockBn, formatTaka } from "@/lib/format";

// Delivery rules written like a page from the kitchen's order notebook.
// Display only: the real charge is computed on the server at checkout.
export default function DeliveryNotebook({ zones, settings, nationwideProducts }) {
    return (
        <section aria-labelledby="home-delivery" className="border-y border-line bg-paper-deep py-12 md:py-16">
            <Container className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-7">
                    <div
                        className="relative border border-line-strong/40 bg-paper py-6 pr-5 pl-12 shadow-[3px_3px_0_rgb(34_28_24/0.08)] md:pr-8 md:pl-16"
                        style={{
                            backgroundImage:
                                "repeating-linear-gradient(to bottom, transparent 0, transparent 35px, rgb(222 214 195 / 0.9) 35px, rgb(222 214 195 / 0.9) 36px)",
                        }}
                    >
                        {/* Notebook margin line */}
                        <span aria-hidden="true" className="absolute top-0 bottom-0 left-8 w-px bg-maroon/40 md:left-11" />
                        <p className="font-hand text-subheading text-maroon">ডেলিভারির খাতা</p>
                        <h2 id="home-delivery" className="font-display text-heading md:text-title">
                            কখন, কোথায়, কত টাকায়
                        </h2>

                        <dl className="mt-5 space-y-3 text-[0.9375rem] leading-[1.75]">
                            <div>
                                <dt className="inline font-semibold">অর্ডারের শেষ সময়: </dt>
                                <dd className="inline">
                                    {formatClockBn(settings.cutoffTime)}। এর মধ্যে অর্ডার করলে পরদিন ডেলিভারি।
                                </dd>
                            </div>
                            <div>
                                <dt className="inline font-semibold">কোন দিন: </dt>
                                <dd className="inline">{settings.deliveryDays.bn}</dd>
                            </div>
                            <div>
                                <dt className="inline font-semibold">কোন সময়ে: </dt>
                                <dd className="inline">{settings.deliveryWindow.bn}, যাওয়ার আগে ফোন করা হয়।</dd>
                            </div>
                        </dl>

                        <table className="mt-6 w-full text-left text-sm">
                            <caption className="sr-only">এলাকা অনুযায়ী ডেলিভারি চার্জ</caption>
                            <thead className="text-ink-soft">
                                <tr>
                                    <th scope="col" className="pb-2 font-medium">এলাকা</th>
                                    <th scope="col" className="pb-2 font-medium">সময়</th>
                                    <th scope="col" className="pb-2 text-right font-medium">চার্জ</th>
                                </tr>
                            </thead>
                            <tbody>
                                {zones.map((z) => (
                                    <tr key={z._id} className="border-t border-dashed border-line-strong/50 align-top">
                                        <th scope="row" className="py-2.5 pr-3 font-semibold">
                                            {z.name.bn}
                                            <span className="block text-caption font-normal text-ink-soft">{z.areasNote.bn}</span>
                                        </th>
                                        <td className="py-2.5 pr-3">{z.etaText.bn}</td>
                                        <td className="py-2.5 text-right font-display text-subheading text-maroon">{formatTaka(z.charge)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <p className="mt-5 border-l-2 border-maroon/60 pl-3 text-sm">
                            ফ্রোজেন রুটি, পাউরুটি, কাবাব আর মিষ্টি শুধু ঢাকা শহরে দিই। কুরিয়ারে ঠান্ডা রাখা যায় না, তাই ঢাকার বাইরে এগুলো পাঠাই না।
                        </p>
                    </div>
                </div>

                <div className="flex flex-col gap-8 lg:col-span-5 lg:pt-4">
                    <div>
                        <h3 className="font-display text-heading">ঢাকার বাইরে যা পাঠাই</h3>
                        <ul className="mt-3 space-y-2">
                            {nationwideProducts.map((p) => (
                                <li key={p._id}>
                                    <Link href={`/product/${p.slug}`} className="flex items-baseline justify-between gap-3 border-b border-dashed border-line-strong/50 pb-2 hover:text-maroon">
                                        <span>
                                            {p.name.bn} <span className="text-caption text-ink-soft">{p.name.en}</span>
                                        </span>
                                        <Tag tone="leaf">সারা দেশে</Tag>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-3 text-sm text-ink-soft">ঢাকার বাইরের অর্ডারে ডেলিভারি চার্জ আগে বিকাশ বা নগদে পাঠাতে হয়।</p>
                    </div>

                    <div>
                        <h3 className="font-display text-heading">টাকা দেবেন যেভাবে</h3>
                        <ul className="mt-3 flex flex-wrap gap-2">
                            {SITE.payments.map((p) => (
                                <li key={p.id}>
                                    <Tag>{p.bn}</Tag>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {settings.pickup?.enabled ? (
                        <div>
                            <h3 className="font-display text-heading">নিজে এসে নিতে চাইলে</h3>
                            <p className="mt-2 text-[0.9375rem]">{settings.pickup.text.bn}</p>
                        </div>
                    ) : null}

                    <a
                        href={whatsappLink("হ্যালো, ডেলিভারি নিয়ে একটু জানতে চাই।")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonClasses({ variant: "leaf", size: "md", className: "self-start" })}
                    >
                        <ChatIcon size={18} />
                        ডেলিভারি নিয়ে প্রশ্ন? WhatsApp করুন
                    </a>
                </div>
            </Container>
        </section>
    );
}
