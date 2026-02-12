import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SetupSection from "@/components/SetupSection";
import GamesSection from "@/components/GamesSection";
import PricingSection from "@/components/PricingSection";
import GallerySection from "@/components/GallerySection";
import WorkingHoursSection from "@/components/WorkingHoursSection";
import ContactSection from "@/components/ContactSection";
import MapSection from "@/components/MapSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <SetupSection />
      <GamesSection />
      <PricingSection />
      <GallerySection />
      <WorkingHoursSection />
      <ContactSection />
      <MapSection />
      <Footer />
    </div>
  );
};

export default Index;
