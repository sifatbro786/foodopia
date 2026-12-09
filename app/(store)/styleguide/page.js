import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Placeholder from "@/components/ui/Placeholder";
import Tag from "@/components/ui/Tag";
import { SelectField, TextAreaField, TextField } from "@/components/ui/Field";
import { ArrowRightIcon, ChatIcon, PhoneIcon, PlusIcon } from "@/components/ui/Icons";
import {
    BreadIcon,
    CookieIcon,
    FlourIcon,
    FoodPattern,
    HoneyIcon,
    KebabIcon,
    MomoIcon,
    BeetrootIcon,
    SpinachIcon,
    OatsIcon,
    WheatIcon,
    RedWheatIcon,
    RollingPinIcon,
    RotiIcon,
    ScooterIcon,
    SnowflakeIcon,
    SweetsIcon,
} from "@/components/ui/FoodIcons";
import ProductCard from "@/components/store/ProductCard";
import { getProducts } from "@/lib/data/products";
import { formatTaka } from "@/lib/format";

// Internal design reference. Not linked from the store, not indexed.
export const metadata = {
    title: "Styleguide",
    robots: { index: false, follow: false },
};

// Ratios computed with the WCAG formula (docs/DECISIONS.md D20).
const SWATCHES = [
    { token: "cream", hex: "#FFF9EE", use: "পেজের ব্যাকগ্রাউন্ড", check: "ink 15.2" },
    { token: "wheat", hex: "#F7EAD0", use: "সেকশন ব্লক, ছবির পেছন", check: "ink 13.4" },
    { token: "ink", hex: "#1C241D", use: "মূল লেখা", check: "on cream 15.2", dark: true },
    { token: "ink-soft", hex: "#525C53", use: "দ্বিতীয় স্তরের লেখা", check: "on cream 6.7", dark: true },
    { token: "spinach", hex: "#1E5631", use: "ব্র্যান্ড ব্লক, লিংক, WhatsApp", check: "white on it 8.6", dark: true },
    { token: "spinach-deep", hex: "#123A20", use: "টপ বার, ফুটার", check: "cream on it 12.1", dark: true },
    { token: "spinach-tint", hex: "#E4F0E2", use: "ডেলিভারি ব্লক", check: "spinach 7.4" },
    { token: "crimson", hex: "#A3172F", use: "কার্ট, চেকআউট, দাম", check: "white on it 7.7", dark: true },
    { token: "crimson-tint", hex: "#FCE6E8", use: "প্লেসহোল্ডার, সতর্কতা", check: "crimson 6.5" },
    { token: "turmeric", hex: "#F2B233", use: "সবুজের উপর মূল বাটন", check: "ink on it 8.5" },
    { token: "line-strong", hex: "#8C8472", use: "ইনপুট বর্ডার", check: "3.7 (non-text)" },
    { token: "sage", hex: "#8DB26B", use: "শুধু নকশা", check: "লেখা নয়", warn: true },
];

const ICONS = [
    ["পাউরুটি", BreadIcon],
    ["রুটি", RotiIcon],
    ["কুকিজ", CookieIcon],
    ["কাবাব", KebabIcon],
    ["মোমো", MomoIcon],
    ["মিষ্টি", SweetsIcon],
    ["মধু ও বাদাম", HoneyIcon],
    ["বিটরুট", BeetrootIcon],
    ["পালংশাক", SpinachIcon],
    ["ওটস", OatsIcon],
    ["গম", WheatIcon],
    ["লাল গম", RedWheatIcon],
    ["আটা", FlourIcon],
    ["বেলুন", RollingPinIcon],
    ["ফ্রোজেন", SnowflakeIcon],
    ["ডেলিভারি", ScooterIcon],
];

function Section({ title, children }) {
    return (
        <section className="border-t border-line py-10">
            <h2 className="mb-6 font-display text-heading">{title}</h2>
            {children}
        </section>
    );
}

export default async function StyleguidePage() {
    const products = await getProducts();
    const sample = products.filter((p) => ["spinach-flatbread", "oat-cookies", "soya-kebab"].includes(p.slug));

    return (
        <Container className="py-10 md:py-14">
            <p className="text-sm font-semibold text-spinach">ডিজাইন রেফারেন্স</p>
            <h1 className="font-display text-title md:text-display">Foodopia স্টাইলগাইড</h1>

            <Section title="রং">
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                    {SWATCHES.map((s) => (
                        <li key={s.token} className="overflow-hidden rounded-2xl bg-white ring-1 ring-line">
                            <div className="flex h-20 items-end p-3 text-sm font-semibold" style={{ backgroundColor: s.hex, color: s.dark ? "#FFF9EE" : "#1C241D" }}>
                                {s.warn ? "" : "রুটি Aa"}
                            </div>
                            <div className="p-3">
                                <p className="text-sm font-semibold">{s.token}</p>
                                <p className="font-mono text-xs text-ink-soft">{s.hex}</p>
                                <p className="text-caption text-ink-soft">{s.use}</p>
                                <p className={`text-caption font-semibold ${s.warn ? "text-crimson" : "text-spinach"}`}>{s.check}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </Section>

            <Section title="লেখা: Alkatra + Hind Siliguri">
                <div className="space-y-6">
                    <p className="font-display text-title md:text-display">সবজির রঙে রঙিন রুটি</p>
                    <p className="font-display text-title">পালংশাকের রুটি Spinach Flatbread</p>
                    <p className="font-display text-heading">ধরন অনুযায়ী কিনুন · Shop by type</p>
                    <p className="max-w-2xl">
                        আমাদের রুটি আর পাউরুটি মিরপুরের রান্নাঘরে ঘরে বানানো। Beetroot, Spinach আর Oats দিয়ে আলাদা আলাদা রুটি হয়। কোন রুটি কতদিন রাখা যায় আর কীভাবে গরম করবেন, প্রতিটা খাবারের পাতায় লেখা থাকবে।
                    </p>
                    <p className="text-caption text-ink-soft">ক্যাপশন: অর্ডার নিশ্চিত হলে আমরা ফোন করে সময় জানাব।</p>
                    <p className="text-heading text-crimson"><span className="num">{formatTaka(1250)}</span> <span className="text-caption text-ink-soft">(ফরম্যাট নমুনা)</span></p>
                </div>
            </Section>

            <Section title="বাটন">
                <div className="flex flex-wrap items-center gap-3">
                    <Button>
                        <PlusIcon size={18} />
                        কার্টে যোগ করুন
                    </Button>
                    <Button size="lg">
                        চেকআউট
                        <ArrowRightIcon size={18} />
                    </Button>
                    <Button variant="spinach">
                        <ChatIcon size={18} />
                        WhatsApp-এ অর্ডার
                    </Button>
                    <Button variant="secondary">
                        <PhoneIcon size={18} />
                        কল করুন
                    </Button>
                    <Button variant="ghost">সব খাবার দেখুন</Button>
                    <Button disabled>স্টক শেষ</Button>
                </div>
                <div className="relative mt-5 flex flex-wrap gap-3 overflow-hidden rounded-[22px] bg-spinach p-6">
                    <FoodPattern id="sg-pattern" className="text-white/[0.07]" />
                    <Button variant="accent" size="lg" className="relative">
                        খাবার দেখুন
                    </Button>
                    <Button variant="light" size="lg" className="relative">
                        WhatsApp-এ অর্ডার
                    </Button>
                </div>
            </Section>

            <Section title="আইকন">
                <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5">
                    {ICONS.map(([label, Cmp]) => (
                        <li key={label} className="flex flex-col items-center gap-2 rounded-2xl bg-white py-5 ring-1 ring-line">
                            <Cmp size={56} />
                            <span className="text-caption text-ink-soft">{label}</span>
                        </li>
                    ))}
                </ul>
            </Section>

            <Section title="প্রোডাক্ট কার্ড">
                <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                    {sample.map((p) => (
                        <li key={p._id}>
                            <ProductCard product={p} />
                        </li>
                    ))}
                </ul>
            </Section>

            <Section title="ট্যাগ">
                <div className="flex flex-wrap items-center gap-2.5">
                    <Tag tone="crimson">শুধু ঢাকা শহরে</Tag>
                    <Tag tone="spinach">সারা দেশে কুরিয়ার</Tag>
                    <Tag tone="turmeric">অর্ডারে বানানো</Tag>
                    <Tag>ফ্রোজেন</Tag>
                    <Placeholder>needed detail</Placeholder>
                </div>
            </Section>

            <Section title="ফর্ম">
                <form className="grid max-w-2xl gap-5 sm:grid-cols-2" action="#">
                    <TextField id="sg-name" label="আপনার নাম" placeholder="যেমন: রহিমা খাতুন" required autoComplete="name" />
                    <TextField id="sg-phone" label="মোবাইল নম্বর" prefix="+88" inputMode="numeric" placeholder="01XXXXXXXXX" hint="ডেলিভারির আগে এই নম্বরে ফোন যাবে" required autoComplete="tel-national" />
                    <TextField id="sg-phone-error" label="মোবাইল নম্বর (ভুল অবস্থা)" prefix="+88" defaultValue="0134" error="11 সংখ্যার সঠিক মোবাইল নম্বর দিন" />
                    <SelectField
                        id="sg-area"
                        label="এলাকা"
                        options={[
                            { value: "", label: "এলাকা বাছুন" },
                            { value: "dhaka-city", label: "ঢাকা শহর" },
                        ]}
                    />
                    <div className="sm:col-span-2">
                        <TextAreaField id="sg-address" label="পুরো ঠিকানা" placeholder="বাসা, রোড, এলাকা" required />
                    </div>
                </form>
            </Section>
        </Container>
    );
}
