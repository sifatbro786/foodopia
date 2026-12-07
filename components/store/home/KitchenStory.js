import Image from "next/image";
import Container from "@/components/ui/Container";
import Sticker from "@/components/ui/Sticker";

// Client's own photos only (docs/ASSETS.md "real"). No stock, no AI people.
const PHOTOS = {
    main: { src: "/images/products/bread-mixed-sliced.jpg", alt: "কয়েক রকম কাটা পাউরুটি" },
    second: { src: "/images/products/roti-plain-stack.jpg", alt: "গিংহ্যাম কাপড়ের উপর রুটি" },
    third: { src: "/images/products/oat-cookies-01.jpg", alt: "ওটস কুকিজ" },
};

const STEPS = [
    "অর্ডার আসার পর আটা মাখা হয়, রুটি হাতে বেলা হয়।",
    "তাওয়ায় হালকা সেঁকে ঠান্ডা করে প্যাক করি, তারপর ফ্রিজে।",
    "প্রতিটা প্যাকেটে উপকরণ আর বানানোর তারিখ লেখা থাকে।",
];

export default function KitchenStory() {
    return (
        <section aria-labelledby="home-kitchen" className="py-12 md:py-20">
            <Container className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                    <p className="font-hand text-subheading text-leaf">আমাদের রান্নাঘর</p>
                    <h2 id="home-kitchen" className="font-display text-heading md:text-title">
                        কালশী রোডের ছোট রান্নাঘর থেকে
                    </h2>
                    <p className="mt-4 text-ink-soft">
                        আমরা বড় কারখানা নই। মিরপুরের একটা রান্নাঘরে প্রতিদিনের অর্ডার মিলিয়ে রুটি, পাউরুটি আর কাবাব বানাই।
                    </p>
                    <ol className="mt-6 space-y-4">
                        {STEPS.map((step, i) => (
                            <li key={step} className="grid grid-cols-[2.25rem_1fr] items-baseline gap-2">
                                <span className="font-hand text-heading text-maroon">{["১", "২", "৩"][i]}</span>
                                <span>{step}</span>
                            </li>
                        ))}
                    </ol>
                </div>

                <div className="relative grid grid-cols-6 grid-rows-[auto_auto] gap-3 lg:col-span-7">
                    <div className="relative col-span-6 aspect-[16/10] overflow-hidden border border-line sm:col-span-4 sm:row-span-2 sm:aspect-auto sm:min-h-[380px]">
                        <Image src={PHOTOS.main.src} alt={PHOTOS.main.alt} fill sizes="(min-width: 1024px) 430px, (min-width: 640px) 66vw, 100vw" className="object-cover" />
                    </div>
                    <div className="relative col-span-3 aspect-square overflow-hidden border border-line sm:col-span-2">
                        <Image src={PHOTOS.second.src} alt={PHOTOS.second.alt} fill sizes="(min-width: 1024px) 210px, 33vw" className="object-cover" />
                    </div>
                    <div className="relative col-span-3 aspect-square overflow-hidden border border-line sm:col-span-2">
                        <Image src={PHOTOS.third.src} alt={PHOTOS.third.alt} fill sizes="(min-width: 1024px) 210px, 33vw" className="object-cover" />
                    </div>
                    <span className="absolute -top-3 left-4">
                        <Sticker tone="oat" hand>
                            আমাদের নিজের তোলা ছবি
                        </Sticker>
                    </span>
                </div>
            </Container>
        </section>
    );
}
