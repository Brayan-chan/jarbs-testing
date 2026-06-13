import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BarChart3,
  Bot,
  Gauge,
  MessageSquare,
  PanelsTopLeft,
  Route,
  Settings,
  Workflow,
} from "lucide-react";
import { useI18n } from "@/i18n";

gsap.registerPlugin(ScrollTrigger);

const ServicesSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const { t } = useI18n();

  const icons = [
    <Workflow className="w-7 h-7" />,
    <Bot className="w-7 h-7" />,
    <Settings className="w-7 h-7" />,
    <PanelsTopLeft className="w-7 h-7" />,
    <BarChart3 className="w-7 h-7" />,
    <MessageSquare className="w-7 h-7" />,
    <Gauge className="w-7 h-7" />,
    <Route className="w-7 h-7" />,
  ];

  const outcomes = t.services.outcomes.map(([title, description], index) => ({
    icon: icons[index],
    title,
    description,
  }));

  useEffect(() => {
    if (sectionRef.current && cardsRef.current.length > 0) {
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 50, rotateX: -8 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        },
      );
    }
  }, []);

  return (
    <section
      id="soluciones"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f5f5f5] py-24 text-black md:py-32"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-16 max-w-4xl">
          <p className="mb-5 text-sm uppercase tracking-[0.35em] text-black/45">
            {t.services.eyebrow}
          </p>
          <h2 className="text-4xl font-semibold leading-tight md:text-6xl">
            {t.services.title}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-black/60">
            {t.services.copy}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
          {outcomes.map((service, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              className="group relative min-h-[240px] rounded-lg border border-black/10 bg-white p-6 shadow-[0_20px_80px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-2 hover:bg-black hover:text-white"
            >
              <div className="mb-10 flex h-12 w-12 items-center justify-center rounded-md border border-black/10 bg-black text-white transition-colors group-hover:border-white/15 group-hover:bg-white group-hover:text-black">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold leading-tight">
                {service.title}
              </h3>
              <p className="mt-4 text-sm leading-6 text-black/60 transition-colors group-hover:text-white/65">
                {service.description}
              </p>
              <div className="absolute bottom-0 left-0 h-px w-0 bg-white transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
