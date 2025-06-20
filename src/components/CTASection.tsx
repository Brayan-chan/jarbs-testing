import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const CTASection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sectionRef.current && contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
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
        <div ref={contentRef} className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 text-white">
            ¿Listo para revolucionar tu negocio?
          </h2>

          <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed">
            Transforma tu idea en una solución digital que impulse tu
            crecimiento.
          </p>

          <Button
            className="bg-white text-black hover:bg-gray-200 px-12 py-6 text-xl font-semibold rounded-full transition-all duration-300 hover:scale-105 shadow-2xl shadow-white/40 hover:shadow-white/60"
            onClick={() => window.open("https://wa.me/529812438166", "_blank")}
          >
            <MessageCircle className="w-6 h-6 mr-3" />
            Comenzar ahora
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CTASection;
