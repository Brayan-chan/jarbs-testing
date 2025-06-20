import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Smartphone, Globe, Cog, BarChart3 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ServicesSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  const services = [
    {
      icon: <Smartphone className="w-12 h-12" />,
      title: "Apps Móviles",
      description:
        "Desarrollo de aplicaciones nativas y multiplataforma para iOS y Android",
      gradient: "from-blue-500 to-cyan-500",
      glowColor: "blue-500/20",
    },
    {
      icon: <Globe className="w-12 h-12" />,
      title: "Software Web",
      description:
        "Aplicaciones web modernas y responsivas con las últimas tecnologías",
      gradient: "from-purple-500 to-pink-500",
      glowColor: "purple-500/20",
    },
    {
      icon: <Cog className="w-12 h-12" />,
      title: "Automatización",
      description:
        "Sistemas personalizados para optimizar y automatizar procesos empresariales",
      gradient: "from-green-500 to-emerald-500",
      glowColor: "green-500/20",
    },
    {
      icon: <BarChart3 className="w-12 h-12" />,
      title: "Sistemas de Gestión",
      description:
        "Plataformas integrales para la gestión eficiente de tu negocio",
      gradient: "from-orange-500 to-red-500",
      glowColor: "orange-500/20",
    },
  ];

  useEffect(() => {
    if (sectionRef.current && cardsRef.current.length > 0) {
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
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
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-black/5 to-transparent" />
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-l from-blue-500/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-black to-gray-600 bg-clip-text text-transparent">
            Servicios
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Desarrollamos soluciones digitales que transforman tu negocio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              className="group relative"
            >
              {/* Glowing Background */}
              <div
                className={`absolute inset-0 bg-gradient-to-r ${service.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
              />

              {/* Card */}
              <div className="relative bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-2xl p-6 hover:bg-white transition-all duration-500 hover:scale-105 hover:shadow-2xl group">
                {/* Icon with Glow */}
                <div className="text-center mb-6">
                  <div className="relative inline-block">
                    <div
                      className={`absolute inset-0 bg-${service.glowColor} rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                    />
                    <div
                      className={`relative bg-gradient-to-r ${service.gradient} p-4 rounded-full text-white transform group-hover:scale-110 transition-transform duration-300`}
                    >
                      {service.icon}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-3 group-hover:text-gray-800 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-700 transition-colors">
                    {service.description}
                  </p>
                </div>

                {/* Hover Effect Line */}
                <div
                  className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${service.gradient} w-0 group-hover:w-full transition-all duration-500 rounded-b-2xl`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;
