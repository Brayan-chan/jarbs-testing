import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Smartphone, Globe, Settings, BarChart3, Workflow } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ServicesSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  const services = [
    {
      icon: <Globe className="w-12 h-12" />,
      title: "Aplicaciones web empresariales",
      description:
        "Plataformas web robustas y escalables para empresas de todos los tamaños",
    },
    {
      icon: <Smartphone className="w-12 h-12" />,
      title: "Apps móviles nativas / híbridas",
      description:
        "Aplicaciones móviles para iOS y Android con experiencia nativa",
    },
    {
      icon: <Settings className="w-12 h-12" />,
      title: "Sistemas de gestión y CRM",
      description:
        "Soluciones personalizadas para gestionar clientes y procesos empresariales",
    },
    {
      icon: <BarChart3 className="w-12 h-12" />,
      title: "Dashboards / BI para toma de decisiones",
      description:
        "Herramientas de análisis y visualización de datos para decisiones inteligentes",
    },
    {
      icon: <Workflow className="w-12 h-12" />,
      title: "Automatización de flujos y procesos",
      description:
        "Optimización y automatización de procesos empresariales complejos",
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
    <div ref={sectionRef} className="py-20 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-white">
            Tipos de soluciones que desarrollamos
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Desarrollamos soluciones digitales que transforman tu negocio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:border-white/20 shadow-xl shadow-white/20 hover:shadow-2xl hover:shadow-white/40">
                {/* Icon */}
                <div className="text-center mb-6">
                  <div className="relative inline-block">
                    <div className="bg-white text-black p-4 rounded-full transform group-hover:scale-110 transition-transform duration-300">
                      {service.icon}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="text-center">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gray-200 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed group-hover:text-gray-200 transition-colors">
                    {service.description}
                  </p>
                </div>

                {/* Hover Effect Line */}
                <div className="absolute bottom-0 left-0 h-1 bg-white w-0 group-hover:w-full transition-all duration-500 rounded-b-2xl" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;
