import Container from "@/components/ui/Container";
import PageHeader from "@/components/store/PageHeader";
import TrackForm from "@/components/store/checkout/TrackForm";

export const metadata = {
    title: "অর্ডার ট্র্যাক",
    description: "অর্ডার নম্বর আর ফোন নম্বর দিয়ে অর্ডারের খবর জানুন।",
    robots: { index: false, follow: true },
};

export default function TrackPage() {
    return (
        <>
            <PageHeader title="অর্ডার ট্র্যাক করুন" intro="অর্ডার নম্বর আর যে নম্বর দিয়ে অর্ডার করেছেন সেটা লিখুন।" crumbs={[{ href: "/", label: "হোম" }, { label: "অর্ডার ট্র্যাক" }]} />
            <Container className="py-8 md:py-12">
                <TrackForm />
            </Container>
        </>
    );
}
