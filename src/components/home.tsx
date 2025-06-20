"use client";

import { useState, useEffect } from "react";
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
  const [isMobile, setIsMobile] = useState(true); // Empezar como móvil por defecto

  useEffect(() => {
    const checkMobile = () => {
      // Detección más simple y directa
      const isMobileScreen = window.innerWidth <= 768;
      const isMobileUA =
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          navigator.userAgent,
        );

      // Es móvil si tiene pantalla pequeña O es un dispositivo móvil
      setIsMobile(isMobileScreen || isMobileUA);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div className="w-full min-h-screen bg-white relative">
      {/* Solo cargar AnimatedCurve en escritorio */}
      {!isMobile && <AnimatedCurve />}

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
