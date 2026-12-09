import Container from "@/components/ui/Container";
import Breadcrumbs from "@/components/store/Breadcrumbs";
import MenuBoard from "@/components/store/MenuBoard";
import { getProducts } from "@/lib/data/products";
import { openGraph } from "@/lib/seo";

// The menu on its own URL, so the shop can send one link on WhatsApp / Facebook (D49).
export const metadata = {
    alternates: { canonical: "/menu" },
    title: "মেনু ও দাম",
    description: "বিটরুট, পালংশাক, ওটস আর লাল আটার রুটি ও পাউরুটি, চিকেন মোমো, কুকিজ, কাবাব, মিষ্টি আর মধু ও বাদামের দাম এক পাতায়।",
    openGraph: openGraph({ title: "মেনু ও দাম", url: "/menu" }),
};

export default async function MenuPage() {
    const products = await getProducts();
    return (
        <>
            <Container className="pt-6 md:pt-8">
                <Breadcrumbs items={[{ href: "/", label: "হোম" }, { label: "মেনু ও দাম" }]} />
            </Container>
            <div className="pb-14 md:pb-20">
                <MenuBoard products={products} as="page" />
            </div>
        </>
    );
}
