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
          className="max-w-4xl mx-auto text-center p-16 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl relative shadow-2xl shadow-white/30"
        >
          <div className="relative z-10">
            <h3 className="text-3xl md:text-5xl font-bold mb-6 text-white">
              Tu proyecto puede estar aquí.
            </h3>
            <p className="text-xl text-white mb-8">
              Sé el primero en transformar tu idea en una solución digital.
            </p>
            <Button
              className="bg-white text-black hover:bg-white px-8 py-3 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105"
              onClick={() =>
                window.open("https://wa.me/529812438166", "_blank")
              }
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Contáctanos
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioSection;
