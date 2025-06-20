import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const PortfolioSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sectionRef.current && contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 50, filter: "blur(10px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
          },
        },
      );
    }
  }, []);

  return (
    <div
      ref={sectionRef}
      className="py-20 bg-black text-white relative overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">Portafolio</h2>
        </div>

        <div
          ref={contentRef}
          className="max-w-4xl mx-auto text-center p-16 bg-gray-900 rounded-2xl relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent rounded-2xl"></div>
          <div className="relative z-10">
            <h3 className="text-3xl md:text-5xl font-bold mb-6 text-white">
              Tu proyecto puede estar aquí
            </h3>
            <p className="text-xl text-gray-300 mb-8">
              Sé el primero. Contáctanos.
            </p>
            <Button
              className="bg-white text-black hover:bg-gray-200 px-8 py-3 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105"
              onClick={() => window.open("https://wa.me/1234567890", "_blank")}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Contactar Ahora
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioSection;
