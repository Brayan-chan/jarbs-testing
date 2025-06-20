import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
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
    <div ref={sectionRef} className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div ref={contentRef} className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 text-black">
            ¿Quiénes somos?
          </h2>

          <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed">
            JARB'S Solutions es una empresa especializada en el desarrollo de
            software personalizado y aplicaciones innovadoras. Nos enfocamos en
            transformar ideas en soluciones digitales que impulsan el
            crecimiento empresarial y optimizan procesos.
          </p>

          <div className="relative bg-black text-white rounded-2xl p-8 md:p-12 shadow-2xl shadow-white/30">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              "Innovamos con software, diseñamos con propósito, transformamos
              industrias."
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
