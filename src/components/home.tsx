import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import ServicesSection from "./ServicesSection";
import IAAutomationSection from "./IAAutomationSection";
import TechnologiesSection from "./TechnologiesSection";
import PortfolioSection from "./PortfolioSection";
import PricingSection from "./PricingSection";
import CTASection from "./CTASection";
import Footer from "./Footer";
import AnimatedCurve from "./AnimatedCurve";

function Home() {
  return (
    <div className="w-full min-h-screen bg-white relative">
      <AnimatedCurve />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <IAAutomationSection />
      <TechnologiesSection />
      <PortfolioSection />
      <PricingSection />
      <CTASection />
      <Footer />
    </div>
  );
}

export default Home;
