import Container from "@/components/ui/Container";
import ProductCard from "@/components/store/ProductCard";
import SectionHeading from "@/components/store/SectionHeading";
import HomeHero from "@/components/store/home/HomeHero";
import CategoryTiles from "@/components/store/home/CategoryTiles";
import DeliveryNotebook from "@/components/store/home/DeliveryNotebook";
import KitchenStory from "@/components/store/home/KitchenStory";
import HomeFaq from "@/components/store/home/HomeFaq";
import { SITE } from "@/lib/config/site";
import { getCategories } from "@/lib/data/categories";
import { getDeliveryInfo } from "@/lib/data/delivery";
import { getProductBySlug, getProducts } from "@/lib/data/products";

// Which product leads the hero. Becomes a homepage setting in admin (Phase 6).
// Spinach flatbread: real client photo and the brand's signature item.
const HERO_PRODUCT_SLUG = "spinach-flatbread";

export default async function HomePage() {
    // All cached ("use cache") reads, so the page still prerenders.
    const [heroProduct, products, categories, delivery] = await Promise.all([
        getProductBySlug(HERO_PRODUCT_SLUG),
        getProducts(),
        getCategories(),
        getDeliveryInfo(),
    ]);

    const counts = {};
    for (const p of products) {
        if (p.category) counts[p.category._id] = (counts[p.category._id] || 0) + 1;
    }
    const nationwide = products.filter((p) => p.deliveryScope === "nationwide");

    // Sections intentionally absent until real data exists: combo / weekly packs, reviews.
    return (
        <>
            {heroProduct ? <HomeHero product={heroProduct} settings={delivery.settings} /> : null}

            <CategoryTiles categories={categories} counts={counts} />

            <DeliveryNotebook zones={delivery.zones} settings={delivery.settings} nationwideProducts={nationwide} />

            <section aria-labelledby="home-products" className="py-12 md:py-16">
                <Container>
                    <SectionHeading id="home-products" note="আজ কী নেবেন?" title="সব খাবার" href="/shop" linkLabel="দোকানে দেখুন" />
                    <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {products.map((p) => (
                            <li key={p._id}>
                                <ProductCard product={p} />
                            </li>
                        ))}
                    </ul>
                    <p className="mt-6 max-w-3xl text-caption text-ink-soft">{SITE.healthNote.bn}</p>
                </Container>
            </section>

            <KitchenStory />

            <HomeFaq zones={delivery.zones} settings={delivery.settings} />
        </>
    );
}
