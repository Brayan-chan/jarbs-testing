import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TechnologiesSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const logosRef = useRef<HTMLDivElement[]>([]);
  const beamsRef = useRef<HTMLDivElement[]>([]);

  const technologies = [
    { name: "React", logo: "⚛️", color: "from-blue-400 to-cyan-400" },
    { name: "Next.js", logo: "▲", color: "from-gray-700 to-black" },
    { name: "TailwindCSS", logo: "🎨", color: "from-teal-400 to-blue-500" },
    { name: "GSAP", logo: "🚀", color: "from-green-400 to-emerald-500" },
    { name: "Node.js", logo: "🟢", color: "from-green-500 to-lime-500" },
    { name: "TypeScript", logo: "📘", color: "from-blue-600 to-indigo-600" },
    { name: "MongoDB", logo: "🍃", color: "from-green-600 to-emerald-600" },
    { name: "Firebase", logo: "🔥", color: "from-orange-500 to-red-500" },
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

    // Animate beams
    if (beamsRef.current.length > 0) {
      beamsRef.current.forEach((beam, index) => {
        if (beam) {
          gsap.fromTo(
            beam,
            { scaleX: 0, opacity: 0 },
            {
              scaleX: 1,
              opacity: 0.6,
              duration: 2,
              delay: index * 0.2,
              ease: "power2.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 60%",
                end: "bottom 40%",
              },
            },
          );
        }
      });
    }
  }, []);

  return (
    <div ref={sectionRef} className="py-20 bg-black relative overflow-hidden">
      {/* Background Beams with Collision Effect */}
      <div className="absolute inset-0">
        {/* Animated Beams */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            ref={(el) => {
              if (el) beamsRef.current[i] = el;
            }}
            className={`absolute h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent transform origin-left`}
            style={{
              top: `${10 + i * 7}%`,
              left: `${Math.random() * 20}%`,
              width: `${60 + Math.random() * 40}%`,
              transform: `rotate(${-45 + Math.random() * 90}deg)`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}

        {/* Collision Points */}
        {[...Array(6)].map((_, i) => (
          <div
            key={`collision-${i}`}
            className="absolute w-2 h-2 bg-white rounded-full animate-pulse"
            style={{
              top: `${20 + i * 15}%`,
              left: `${15 + i * 12}%`,
              animationDelay: `${i * 0.8}s`,
              boxShadow: "0 0 20px rgba(255,255,255,0.8)",
            }}
          />
        ))}

        {/* Glowing Orbs */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-2xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 right-1/3 w-40 h-40 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Tecnologías
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Utilizamos las herramientas más modernas y eficientes del mercado
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
          {technologies.map((tech, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) logosRef.current[index] = el;
              }}
              className="group relative"
            >
              {/* Glow Effect */}
              <div
                className={`absolute inset-0 bg-gradient-to-r ${tech.color} rounded-xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
              />

              {/* Card */}
              <div className="relative flex flex-col items-center p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/10 transition-all duration-300 hover:scale-110 hover:border-white/20">
                <div className="text-4xl mb-3 transform group-hover:scale-125 transition-transform duration-300">
                  {tech.logo}
                </div>
                <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors duration-300">
                  {tech.name}
                </span>

                {/* Bottom Glow Line */}
                <div
                  className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r ${tech.color} w-0 group-hover:w-full transition-all duration-500 rounded-b-xl`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechnologiesSection;
