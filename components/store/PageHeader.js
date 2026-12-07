import Container from "@/components/ui/Container";
import { FoodPattern } from "@/components/ui/FoodIcons";
import Breadcrumbs from "@/components/store/Breadcrumbs";

// Green header band for content pages (about, contact, faq, policies, track).
export default function PageHeader({ title, intro, crumbs, patternId = "page-pattern" }) {
    return (
        <Container className="pt-6 md:pt-8">
            <Breadcrumbs items={crumbs} />
            <header className="relative mt-4 overflow-hidden rounded-[22px] bg-spinach px-6 py-8 text-white md:px-10 md:py-10">
                <FoodPattern id={patternId} className="text-white/[0.07]" />
                <h1 className="relative font-display text-[2rem] leading-tight md:text-title">{title}</h1>
                {intro ? <p className="relative mt-2 max-w-2xl text-cream/85">{intro}</p> : null}
            </header>
        </Container>
    );
}
