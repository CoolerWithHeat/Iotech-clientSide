import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SearchModal from "@/components/SearchModal";
import LegalConsultationServices from "@/components/ServiceDetails"; // Corrected import path based on file location

export default async function ServiceDetailPage({
    params,
}: {
    params: Promise<{ locale: string; id: string }>;
}) {
    const { id } = await params;

    return (
        <main className="min-h-screen bg-white">
            <Header />
            <SearchModal />
            <HeroSection minimal={true} />
            <LegalConsultationServices slug={id} />
            <Footer />
        </main>
    );
}
