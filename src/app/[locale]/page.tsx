import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SearchModal from "@/components/SearchModal";
import TeamSection from "@/components/TeamSection";
import TestimonialSection from "@/components/TestimonialSection";
export default function HomePage() {
  return (
    <main className="min-h-screen min-w-[280px]">
      <Header />
      <SearchModal />
      <HeroSection />
      <TeamSection />
      <TestimonialSection />
      <Footer />
    </main>
  );
}
