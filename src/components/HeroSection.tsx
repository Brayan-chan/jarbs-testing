import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (titleRef.current && subtitleRef.current) {
      const tl = gsap.timeline();

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
      ).fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        "-=0.5",
      );
    }
  }, []);

  return (
    <div
      ref={heroRef}
      className="min-h-screen bg-white flex items-center justify-center relative overflow-hidden"
    >
      <div className="container mx-auto px-6 text-center z-20">
        <h1
          ref={titleRef}
          className="text-6xl md:text-8xl font-bold text-black mb-6 tracking-tight"
        >
          JARB'S
          <br />
          <span className="text-black">SOLUTIONS</span>
        </h1>
        <p
          ref={subtitleRef}
          className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto font-light"
        >
          Soluciones inteligentes, resultados reales
        </p>
      </div>

      {/* Fixed WhatsApp Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <Button
          className="bg-black hover:bg-gray-800 text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110"
          onClick={() => window.open("https://wa.me/1234567890", "_blank")}
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
};

export default HeroSection;
