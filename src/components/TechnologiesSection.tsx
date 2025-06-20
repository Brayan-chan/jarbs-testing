import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TechnologiesSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const logosRef = useRef<HTMLDivElement[]>([]);

  const technologies = [
    { name: "React", logo: "⚛️" },
    { name: "Next.js", logo: "▲" },
    { name: "TailwindCSS", logo: "🎨" },
    { name: "GSAP", logo: "🚀" },
    { name: "Node.js", logo: "🟢" },
    { name: "TypeScript", logo: "📘" },
    { name: "MongoDB", logo: "🍃" },
    { name: "Firebase", logo: "🔥" },
  ];

  useEffect(() => {
    if (sectionRef.current && logosRef.current.length > 0) {
      gsap.fromTo(
        logosRef.current,
        { opacity: 0, scale: 0.5 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.7)",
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
    <div ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-black mb-4">
            Tecnologías
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Utilizamos las herramientas más modernas y eficientes del mercado
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8">
          {technologies.map((tech, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) logosRef.current[index] = el;
              }}
              className="flex flex-col items-center p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-300"
            >
              <div className="text-4xl mb-2">{tech.logo}</div>
              <span className="text-sm font-medium text-gray-700">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechnologiesSection;
