import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TechnologiesSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const logosRef = useRef<HTMLDivElement[]>([]);

  const technologies = [
    { name: "React", logo: "⚛️" },
    { name: "React Native", logo: "📱" },
    { name: "Next.js", logo: "▲" },
    { name: "Node.js", logo: "🟢" },
    { name: "TailwindCSS", logo: "🎨" },
    { name: "Framer Motion", logo: "🎭" },
    { name: "GSAP", logo: "🚀" },
    { name: "Firebase", logo: "🔥" },
    { name: "Supabase", logo: "⚡" },
    { name: "PostgreSQL", logo: "🐘" },
    { name: "MongoDB", logo: "🍃" },
    { name: "Expo", logo: "📲" },
    { name: "Vercel", logo: "▼" },
    { name: "TypeScript", logo: "📘" },
  ];

  useEffect(() => {
    if (sectionRef.current && logosRef.current.length > 0) {
      // Optimize for mobile by reducing animation complexity
      const isMobile = window.innerWidth < 768;

      gsap.fromTo(
        logosRef.current,
        { opacity: 0, scale: isMobile ? 0.8 : 0.5 },
        {
          opacity: 1,
          scale: 1,
          duration: isMobile ? 0.4 : 0.6,
          stagger: isMobile ? 0.05 : 0.1,
          ease: isMobile ? "power2.out" : "back.out(1.7)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }
  }, []);

  return (
    <div
      ref={sectionRef}
      className="py-16 md:py-20 bg-white relative overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-black mb-4">
            Tecnologías que dominamos
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Utilizamos las herramientas más modernas y eficientes del mercado
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 md:gap-6 max-w-6xl mx-auto">
          {technologies.map((tech, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) logosRef.current[index] = el;
              }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative flex flex-col items-center p-4 md:p-6 bg-black/5 backdrop-blur-sm border border-black/10 rounded-xl hover:bg-black/10 transition-all duration-300 hover:scale-105 md:hover:scale-110 hover:border-black/20 shadow-lg shadow-white/20 hover:shadow-xl hover:shadow-white/30">
                <div className="text-3xl md:text-4xl mb-2 md:mb-3 transform group-hover:scale-110 md:group-hover:scale-125 transition-transform duration-300">
                  {tech.logo}
                </div>
                <span className="text-xs md:text-sm font-medium text-gray-700 group-hover:text-black transition-colors duration-300 text-center">
                  {tech.name}
                </span>

                {/* Bottom Line */}
                <div className="absolute bottom-0 left-0 h-0.5 bg-black w-0 group-hover:w-full transition-all duration-500 rounded-b-xl" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechnologiesSection;
