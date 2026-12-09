import Container from "@/components/ui/Container";
import SectionHeading from "@/components/store/SectionHeading";
import MenuBoard from "@/components/store/MenuBoard";
import HomeHero from "@/components/store/home/HomeHero";
import CategoryRow from "@/components/store/home/CategoryRow";
import ProductShelf from "@/components/store/home/ProductShelf";
import HowWeMake from "@/components/store/home/HowWeMake";
import SharedTable from "@/components/store/home/SharedTable";
import Founders from "@/components/store/home/Founders";
import Reviews from "@/components/store/home/Reviews";
import DeliveryBand from "@/components/store/home/DeliveryBand";
import HomeFaq from "@/components/store/home/HomeFaq";
import OrderCta from "@/components/store/home/OrderCta";
import { getCategories } from "@/lib/data/categories";
import { getDeliveryInfo } from "@/lib/data/delivery";
import { getProducts } from "@/lib/data/products";
import { getReviews } from "@/lib/data/reviews";

// Title and description come from the root layout (title.default).
export const metadata = {
    alternates: { canonical: "/" },
};

// Products shown in the hero grid, in slot order (tall, small, small, wide).
// Real photos first. Becomes a homepage setting in admin (Phase 6).
const HERO_PRODUCT_SLUGS = ["spinach-flatbread", "beetroot-bread", "oat-cookies", "egg-kebab"];

// Ingredient labels in the "one table" section (D40): real photos, one with allergens shown.
const LABEL_PRODUCT_SLUGS = ["spinach-flatbread", "beetroot-flatbread", "oat-cookies"];

export default async function HomePage() {
    // All cached ("use cache") reads, so the page still prerenders.
    const [products, categories, delivery, reviews] = await Promise.all([getProducts(), getCategories(), getDeliveryInfo(), getReviews({ limit: 7 })]);

    const heroProducts = HERO_PRODUCT_SLUGS.map((slug) => products.find((p) => p.slug === slug)).filter(Boolean);
    const counts = {};
    for (const p of products) {
        if (p.category) counts[p.category._id] = (counts[p.category._id] || 0) + 1;
    }
    const labelProducts = LABEL_PRODUCT_SLUGS.map((slug) => products.find((p) => p.slug === slug)).filter(Boolean);
    const nationwide = products.filter((p) => p.deliveryScope === "nationwide");

    // Combo / weekly packs stay absent until real ones exist. Reviews are samples on the review
    // copy and drop out on the live site until real ones are added (D46).
    return (
        <>
            <HomeHero products={heroProducts} settings={delivery.settings} />

            <CategoryRow categories={categories} counts={counts} />

            <section id="products" aria-labelledby="home-products" className="scroll-mt-4 pt-14 md:pt-20">
                <Container>
                    <SectionHeading id="home-products" eyebrow="আজ কী নেবেন?" title="আমাদের সব খাবার" href="/shop" linkLabel="দোকানে দেখুন" />
                    <ProductShelf products={products} categories={categories} />
                </Container>
            </section>

            {/* The client's printed menu, prices from the same catalogue (D49). */}
            <MenuBoard products={products} />

            {/* Health note moved into this section: it sits where the health topic is. */}
            <SharedTable products={labelProducts} />

            <HowWeMake />

            <Founders />

            <Reviews reviews={reviews} />

            <DeliveryBand zones={delivery.zones} settings={delivery.settings} nationwideProducts={nationwide} />

            <HomeFaq zones={delivery.zones} settings={delivery.settings} />

            <OrderCta />
        </>
    );
}
