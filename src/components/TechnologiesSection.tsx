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
    <div ref={sectionRef} className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-black mb-4">
            Tecnologías que dominamos
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Utilizamos las herramientas más modernas y eficientes del mercado
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 max-w-6xl mx-auto">
          {technologies.map((tech, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) logosRef.current[index] = el;
              }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative flex flex-col items-center p-6 bg-black/5 backdrop-blur-sm border border-black/10 rounded-xl hover:bg-black/10 transition-all duration-300 hover:scale-110 hover:border-black/20 shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-black/20">
                <div className="text-4xl mb-3 transform group-hover:scale-125 transition-transform duration-300">
                  {tech.logo}
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-black transition-colors duration-300">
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
