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
import { Percent, TrendingUp } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const PricingSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  const pricingOptions = [
    {
      icon: <Percent className="w-12 h-12" />,
      title: "Por Comisión",
      description: "Pagos basados en el éxito de tu proyecto",
      features: [
        "Sin costos iniciales",
        "Pagos por resultados",
        "Riesgo compartido",
        "Alineación de objetivos",
      ],
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Por Uso",
      description: "Modelo escalable según tu crecimiento",
      features: [
        "Pago por utilización",
        "Escalabilidad automática",
        "Sin compromisos fijos",
        "Crecimiento orgánico",
      ],
    },
  ];

  useEffect(() => {
    if (sectionRef.current && cardsRef.current.length > 0) {
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.3,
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
    <div ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-black mb-4">
            Precios
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Modelos de pago flexibles adaptados a tu negocio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {pricingOptions.map((option, index) => (
            <Card
              key={index}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              className="bg-black text-white border-none hover:scale-105 transition-transform duration-300 p-8"
            >
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4 text-white">
                  {option.icon}
                </div>
                <CardTitle className="text-2xl font-bold text-white">
                  {option.title}
                </CardTitle>
                <CardDescription className="text-gray-300 text-lg">
                  {option.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {option.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center text-gray-200"
                    >
                      <span className="w-2 h-2 bg-white rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingSection;
