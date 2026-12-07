import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Placeholder from "@/components/ui/Placeholder";
import Sticker from "@/components/ui/Sticker";
import Tag from "@/components/ui/Tag";
import { SelectField, TextAreaField, TextField } from "@/components/ui/Field";
import { ArrowRightIcon, ChatIcon, PhoneIcon, PlusIcon } from "@/components/ui/Icons";
import ProductCard from "@/components/store/ProductCard";
import PhotoComing from "@/components/store/PhotoComing";
import { getProductBySlug } from "@/lib/data/products";
import { formatTaka } from "@/lib/format";
import { imageSource } from "@/lib/images";

// Internal design review page (Phase 0 gate). Not linked from the store, not indexed.
export const metadata = {
    title: "Styleguide",
    robots: { index: false, follow: false },
};

// Ratios computed with the WCAG formula (docs/DECISIONS.md D4).
const SWATCHES = [
    { token: "paper", hex: "#F6F3EA", use: "পেজের ব্যাকগ্রাউন্ড", check: "ink 15.2 : 1" },
    { token: "paper-deep", hex: "#EDE6D3", use: "সেকশন ব্যান্ড, ফুটার", check: "ink 13.5 · ink-soft 6.2" },
    { token: "oat", hex: "#E7D9B8", use: "স্টিকার, হাইলাইট", check: "ink 12.0 · ink-soft 5.5" },
    { token: "ink", hex: "#221C18", use: "মূল লেখা", check: "on paper 15.2", dark: true },
    { token: "ink-soft", hex: "#5A514A", use: "দ্বিতীয় স্তরের লেখা", check: "on paper 7.0", dark: true },
    { token: "maroon", hex: "#8E1C1F", use: "কার্টে যোগ, চেকআউট, দাম", check: "paper on it 8.1", dark: true },
    { token: "maroon-deep", hex: "#6E1417", use: "hover / pressed", check: "paper on it 10.7", dark: true },
    { token: "maroon-tint", hex: "#F3E3DF", use: "প্লেসহোল্ডার, সতর্কতা", check: "maroon 7.2" },
    { token: "leaf", hex: "#3E5B2B", use: "লিংক, স্টকে আছে, WhatsApp", check: "on paper 6.9", dark: true },
    { token: "leaf-deep", hex: "#2F4720", use: "hover", check: "paper on it 9.3", dark: true },
    { token: "leaf-tint", hex: "#E6EBD9", use: "পজিটিভ ট্যাগ", check: "leaf 6.3" },
    { token: "sage", hex: "#93A35A", use: "শুধু নকশা, গিংহ্যাম", check: "2.5 : লেখা নয়", warn: true },
    { token: "line", hex: "#DED6C3", use: "ডিভাইডার", check: "1.3 : লেখা বা ইনপুট নয়", warn: true },
    { token: "line-strong", hex: "#857A68", use: "ইনপুট বর্ডার", check: "3.8 (non-text 3:1)" },
];

function Section({ number, title, note, children }) {
    return (
        <section className="grid gap-6 border-t border-dashed border-line-strong/50 py-12 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-3">
                <div className="md:sticky md:top-6">
                    <p className="font-hand text-heading text-maroon">{number}</p>
                    <h2 className="font-display text-heading">{title}</h2>
                    {note ? <p className="mt-2 text-sm text-ink-soft">{note}</p> : null}
                </div>
            </div>
            <div className="md:col-span-9">{children}</div>
        </section>
    );
}

export default async function StyleguidePage() {
    const product = await getProductBySlug("spinach-flatbread");

    return (
        <Container className="py-10 md:py-14">
            <header className="grid gap-6 md:grid-cols-12 md:items-end">
                <div className="md:col-span-8">
                    <p className="font-hand text-subheading text-leaf">ডিজাইন রিভিউ, ধাপ ০</p>
                    <h1 className="mt-1 font-display text-title md:text-display">Foodopia স্টাইলগাইড</h1>
                </div>
                <p className="text-sm text-ink-soft md:col-span-4">
                    রং, লেখা, বাটন, কার্ড আর ফর্ম এক জায়গায়। এগুলো ঠিক হলে হোমপেজ শুরু হবে। দাম, প্যাক বা ডেলিভারির তথ্য না থাকলে{" "}
                    <Placeholder>…</Placeholder> দেখাবে।
                </p>
            </header>

            <div className="mt-10">
                <Section number="০১" title="রং" note="লোগো থেকে নেওয়া: মেরুন ফিতা, সেজ গিংহ্যাম, ক্রিম মাঝখান। পাশে কনট্রাস্ট (WCAG AA লেখার জন্য ৪.৫)।">
                    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                        {SWATCHES.map((s) => (
                            <li key={s.token} className="border border-line bg-paper">
                                <div
                                    className="flex h-20 items-end p-2.5 text-sm font-semibold"
                                    style={{ backgroundColor: s.hex, color: s.dark ? "#F6F3EA" : "#221C18" }}
                                >
                                    {s.warn ? "" : "আজকের রুটি Aa"}
                                </div>
                                <div className="space-y-0.5 p-2.5">
                                    <p className="text-sm font-semibold">{s.token}</p>
                                    <p className="font-mono text-xs text-ink-soft">{s.hex}</p>
                                    <p className="text-caption text-ink-soft">{s.use}</p>
                                    <p className={`text-caption ${s.warn ? "font-semibold text-maroon" : "text-leaf"}`}>{s.check}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </Section>

                <Section number="০২" title="লেখা" note="ডিসপ্লে: Young Serif (ইংরেজি) + Tiro Bangla (বাংলা)। বডি: Anek Bangla। হাতের লেখা: Galada, শুধু ছোট নোট আর স্টিকারে।">
                    <div className="space-y-8">
                        <div>
                            <p className="mb-1 text-caption text-ink-soft">display · 52px</p>
                            <p className="font-display text-title md:text-display">পালংশাকের রুটি Spinach Flatbread</p>
                        </div>
                        <div>
                            <p className="mb-1 text-caption text-ink-soft">title · 36px</p>
                            <p className="font-display text-title">লাল চালের আটার রুটি Red Rice Flatbread</p>
                        </div>
                        <div>
                            <p className="mb-1 text-caption text-ink-soft">heading · 24px</p>
                            <p className="font-display text-heading">ধরন অনুযায়ী কিনুন · Shop by type</p>
                        </div>
                        <div>
                            <p className="mb-1 text-caption text-ink-soft">subheading · 19px (Anek Bangla 600)</p>
                            <p className="text-subheading font-semibold">ঢাকা শহরে হোম ডেলিভারি, সারা দেশে কুরিয়ার</p>
                        </div>
                        <div className="max-w-2xl">
                            <p className="mb-1 text-caption text-ink-soft">body · 16px / 1.65</p>
                            <p>
                                আমাদের রুটি আর পাউরুটি মিরপুরের রান্নাঘরে ঘরে বানানো। Beetroot, Spinach আর Oats দিয়ে আলাদা আলাদা রুটি হয়।
                                কোন রুটি কতদিন রাখা যায় আর কীভাবে গরম করবেন, প্রতিটা প্রোডাক্টের পাতায় লেখা থাকবে।
                            </p>
                        </div>
                        <div>
                            <p className="mb-1 text-caption text-ink-soft">caption · 13px</p>
                            <p className="text-caption text-ink-soft">অর্ডার নিশ্চিত হলে আমরা ফোন করে সময় জানাব।</p>
                        </div>
                        <div className="flex flex-wrap items-end gap-x-10 gap-y-4">
                            <div>
                                <p className="mb-1 text-caption text-ink-soft">hand accent · Galada</p>
                                <p className="font-hand text-heading text-maroon">মিরপুরের রান্নাঘর থেকে</p>
                            </div>
                            <div>
                                <p className="mb-1 text-caption text-ink-soft">দাম, ফরম্যাট নমুনা (আসল দাম নয়)</p>
                                <p className="font-display text-heading text-maroon">{formatTaka(1250)}</p>
                            </div>
                        </div>
                    </div>
                </Section>

                <Section number="০৩" title="বাটন" note="মেরুন শুধু টাকার পথে: কার্ট আর চেকআউট। WhatsApp / ফোনে অর্ডার সবুজ।">
                    <div className="space-y-6">
                        <div className="flex flex-wrap items-center gap-3">
                            <Button variant="primary">
                                <PlusIcon size={18} />
                                কার্টে যোগ করুন
                            </Button>
                            <Button variant="primary" size="lg">
                                চেকআউট
                                <ArrowRightIcon size={18} />
                            </Button>
                            <Button variant="leaf">
                                <ChatIcon size={18} />
                                WhatsApp-এ অর্ডার
                            </Button>
                            <Button variant="secondary">
                                <PhoneIcon size={18} />
                                কল করুন
                            </Button>
                            <Button variant="ghost">সব খাবার দেখুন</Button>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                            <Button size="sm">ছোট</Button>
                            <Button size="md">মাঝারি</Button>
                            <Button size="lg">বড়</Button>
                            <Button disabled>স্টক শেষ</Button>
                            <Button variant="secondary" disabled>
                                নিষ্ক্রিয়
                            </Button>
                        </div>
                        <p className="text-caption text-ink-soft">Tab চাপলে মেরুন ফোকাস রিং দেখা যাবে।</p>
                    </div>
                </Section>

                <Section number="০৪" title="প্রোডাক্ট কার্ড" note="আসল mock ডেটা থেকে। দাম, প্যাক আর ডেলিভারি এলাকা ক্লায়েন্ট দিলে প্লেসহোল্ডারের জায়গায় বসবে।">
                    <div className="grid gap-8 md:grid-cols-[300px_1fr] md:items-start">
                        {product ? <ProductCard product={product} sizes="300px" /> : null}
                        <ol className="space-y-3 text-sm">
                            <li>
                                <span className="font-semibold">ছবি:</span> ৪:৩, ক্লায়েন্টের আসল ছবি। কোণে স্টোরেজ স্টিকার (ফ্রোজেন / ফ্রিজে / সাধারণ), তথ্য এলে।
                            </li>
                            <li>
                                <span className="font-semibold">নাম:</span> বাংলা বড় করে, নিচে ইংরেজি। উপরে ধরন।
                            </li>
                            <li>
                                <span className="font-semibold">তথ্য:</span> প্যাক সাইজ আর ডেলিভারি এলাকা, শুধু যা সত্যি জানা আছে।
                            </li>
                            <li>
                                <span className="font-semibold">দাম ও বাটন:</span> নিচে এক লাইনে। ছাড় থাকলে তবেই কাটা দাম।
                            </li>
                            <li className="text-ink-soft">কার্টে যোগ বাটন ধাপ 1B-তে কাজ করবে।</li>
                        </ol>
                    </div>
                </Section>

                <Section number="০৫" title="স্টিকার ও ট্যাগ" note="স্টিকার: হাতে লাগানো লেবেলের মতো, শুধু তথ্য। ট্যাগ: সোজা, ছোট তথ্য। ডায়েট ট্যাগ শুধু ক্লায়েন্ট নিশ্চিত করলে।">
                    <div className="space-y-8">
                        <div className="flex flex-wrap items-center gap-4">
                            <Sticker tone="oat">ফ্রোজেন</Sticker>
                            <Sticker tone="oat" tilt="right">ফ্রিজে রাখুন</Sticker>
                            <Sticker tone="paper">সাধারণ তাপমাত্রা</Sticker>
                            <Sticker tone="maroon" tilt="right">অর্ডারে বানানো</Sticker>
                            <Sticker tone="leaf">WhatsApp-এ অর্ডার নিই</Sticker>
                            <Sticker tone="oat" hand tilt="right">
                                রান্নাঘরের নোট
                            </Sticker>
                        </div>
                        <div className="flex flex-wrap items-center gap-2.5">
                            <Tag tone="maroon">শুধু ঢাকা শহরে</Tag>
                            <Tag tone="leaf">সারা দেশে কুরিয়ার</Tag>
                            <Tag tone="leaf">স্টকে আছে</Tag>
                            <Tag>প্রি-অর্ডার</Tag>
                            <Tag>ডায়েট ট্যাগ (নিশ্চিত হলে)</Tag>
                        </div>
                        <div>
                            <Placeholder>needed detail</Placeholder>
                            <p className="mt-2 text-caption text-ink-soft">
                                ক্লায়েন্টের তথ্য না আসা পর্যন্ত এভাবেই দেখাবে, যাতে রিভিউতে চোখে পড়ে।
                            </p>
                        </div>
                    </div>
                </Section>

                <Section number="০৬" title="ফর্ম" note="ইনপুট বর্ডার line-strong (৩.৮ : ১)। ভুল হলে মেরুন বর্ডার আর নিচে লেখা।">
                    <form className="grid max-w-2xl gap-5 sm:grid-cols-2" action="#">
                        <TextField id="sg-name" label="আপনার নাম" placeholder="যেমন: রহিমা খাতুন" required autoComplete="name" />
                        <TextField
                            id="sg-phone"
                            label="মোবাইল নম্বর"
                            prefix="+88"
                            inputMode="numeric"
                            placeholder="01XXXXXXXXX"
                            hint="ডেলিভারির আগে এই নম্বরে ফোন যাবে"
                            required
                            autoComplete="tel-national"
                        />
                        <TextField
                            id="sg-phone-error"
                            label="মোবাইল নম্বর (ভুল অবস্থা)"
                            prefix="+88"
                            defaultValue="0134"
                            error="১১ সংখ্যার সঠিক মোবাইল নম্বর দিন"
                        />
                        <SelectField
                            id="sg-area"
                            label="এলাকা"
                            options={[
                                { value: "", label: "এলাকা বাছুন" },
                                { value: "placeholder", label: "[PLACEHOLDER: delivery areas]" },
                            ]}
                        />
                        <div className="sm:col-span-2">
                            <TextAreaField id="sg-address" label="পুরো ঠিকানা" placeholder="বাসা, রোড, এলাকা" required />
                        </div>
                    </form>
                </Section>

                <Section number="০৭" title="ছবি ও টেক্সচার" note="আসল ছবি আগে। AI ছবি শুধু সাময়িক। Unsplash শুধু উপকরণের ছবি, কখনো প্রোডাক্ট হিসেবে নয়।">
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <figure>
                            <div className="relative aspect-[4/3] overflow-hidden border border-line">
                                <Image src="/images/products/roti-spinach.jpg" alt="পালংশাকের রুটি" fill sizes="(min-width: 1024px) 220px, 45vw" className="object-cover" />
                            </div>
                            <figcaption className="mt-2 text-caption text-ink-soft">ক্লায়েন্টের আসল ছবি</figcaption>
                        </figure>
                        <figure>
                            <div className="relative aspect-[4/3] overflow-hidden border border-line">
                                <Image src="/images/products/bread-oats-ai.jpg" alt="ওটসের পাউরুটি" fill sizes="(min-width: 1024px) 220px, 45vw" className="object-cover" />
                            </div>
                            <figcaption className="mt-2 text-caption text-ink-soft">AI ছবি (সাময়িক, ভেতরের লেবেল)</figcaption>
                        </figure>
                        <figure>
                            <div className="relative aspect-[4/3] overflow-hidden border border-line">
                                <PhotoComing name="Soya Chunks Kebab" />
                            </div>
                            <figcaption className="mt-2 text-caption text-ink-soft">ছবি নেই</figcaption>
                        </figure>
                        <figure>
                            <div className="relative aspect-[4/3] overflow-hidden border border-line">
                                <Image
                                    {...imageSource("https://images.unsplash.com/photo-1543158181-1274e5362710", { width: 600 })}
                                    alt="বাদাম, উপকরণের ছবি"
                                    fill
                                    sizes="(min-width: 1024px) 220px, 45vw"
                                    className="object-cover"
                                />
                            </div>
                            <figcaption className="mt-2 text-caption text-ink-soft">Unsplash উপকরণ · Maksim Shutov</figcaption>
                        </figure>
                    </div>
                    <div className="mt-8 grid gap-4 sm:grid-cols-3">
                        <div className="paper-texture flex h-24 items-end border border-line p-3 text-caption">paper texture</div>
                        <div className="flex h-24 flex-col border border-line">
                            <div className="gingham h-4" />
                            <div className="flex flex-1 items-end bg-paper-deep p-3 text-caption">gingham band (ফুটার)</div>
                        </div>
                        <div className="stitch flex h-24 items-end bg-oat p-4 text-caption text-ink">stitch (লোগোর সেলাই)</div>
                    </div>
                </Section>
            </div>
        </Container>
    );
}
