import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bot, Zap, Cog, Database, MessageSquare } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const IAAutomationSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  const solutions = [
    {
      icon: <MessageSquare className="w-10 h-10" />,
      title: "WhatsApp Bots Inteligentes",
      description: "Automatización de ventas, soporte y notificaciones 24/7",
    },
    {
      icon: <Bot className="w-10 h-10" />,
      title: "Agentes de IA Autónomos",
      description: "Atención automatizada y análisis inteligente de datos",
    },
    {
      icon: <Cog className="w-10 h-10" />,
      title: "Automatización de Procesos",
      description:
        "Eliminamos tareas repetitivas y optimizamos flujos de trabajo",
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: "Conectores API",
      description: "Integración perfecta con plataformas y sistemas externos",
    },
    {
      icon: <Database className="w-10 h-10" />,
      title: "Procesamiento Inteligente",
      description:
        "Análisis y procesamiento automático de grandes volúmenes de datos",
    },
  ];

  useEffect(() => {
    if (sectionRef.current && cardsRef.current.length > 0) {
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "bottom 20%",
          },
        },
      );
    }
  }, []);

  return (
    <div
      ref={sectionRef}
      className="py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-black mb-4">
            Automatizamos procesos. Activamos el futuro.
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Creamos soluciones con inteligencia artificial, agentes autónomos, y
            automatizaciones que trabajan por ti 24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {solutions.map((solution, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              className="group relative"
            >
              <div className="relative bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 hover:border-gray-300 shadow-lg shadow-gray-100 hover:shadow-xl hover:shadow-gray-200">
                <div className="text-center mb-6">
                  <div className="relative inline-block">
                    <div className="bg-black text-white p-3 rounded-full transform group-hover:scale-110 transition-transform duration-300">
                      {solution.icon}
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <h3 className="text-lg md:text-xl font-bold text-black mb-3 group-hover:text-gray-800 transition-colors">
                    {solution.title}
                  </h3>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed group-hover:text-gray-700 transition-colors">
                    {solution.description}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 h-1 bg-black w-0 group-hover:w-full transition-all duration-500 rounded-b-2xl" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IAAutomationSection;
