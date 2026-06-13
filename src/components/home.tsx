import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import ServicesSection from "./ServicesSection";
import IAAutomationSection from "./IAAutomationSection";
import TechnologiesSection from "./TechnologiesSection";
import PortfolioSection from "./PortfolioSection";
import PricingSection from "./PricingSection";
import CTASection from "./CTASection";
import Footer from "./Footer";

function Home() {
  return (
    <main className="w-full min-h-screen bg-black text-white relative selection:bg-white selection:text-black">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <IAAutomationSection />
      <TechnologiesSection />
      <PortfolioSection />
      <PricingSection />
      <CTASection />
      <Footer />
    </main>
  );
}

export default Home;
