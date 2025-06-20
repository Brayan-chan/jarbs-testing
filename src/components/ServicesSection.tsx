import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
    },
    {
      icon: <Globe className="w-12 h-12" />,
      title: "Software Web",
      description:
        "Aplicaciones web modernas y responsivas con las últimas tecnologías",
    },
    {
      icon: <Cog className="w-12 h-12" />,
      title: "Automatización",
      description:
        "Sistemas personalizados para optimizar y automatizar procesos empresariales",
    },
    {
      icon: <BarChart3 className="w-12 h-12" />,
      title: "Sistemas de Gestión",
      description:
        "Plataformas integrales para la gestión eficiente de tu negocio",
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
    <div ref={sectionRef} className="py-20 bg-black text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">Servicios</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Desarrollamos soluciones digitales que transforman tu negocio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              className="bg-white text-black border-none hover:scale-105 transition-transform duration-300"
            >
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">{service.icon}</div>
                <CardTitle className="text-xl font-bold">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 text-center">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;
