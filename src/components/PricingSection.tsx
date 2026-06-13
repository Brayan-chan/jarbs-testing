import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Bot,
  Compass,
  Lightbulb,
  Rocket,
  Settings2,
  Sparkles,
  Wand2,
} from "lucide-react";
import { useI18n } from "@/i18n";

gsap.registerPlugin(ScrollTrigger);

const PricingSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement[]>([]);
  const { t } = useI18n();
  const icons = [Compass, Lightbulb, Wand2, Settings2, Bot, Rocket, Sparkles];
  const steps = t.process.steps.map(([title, copy], index) => [
    title,
    copy,
    icons[index],
  ]);

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      stepsRef.current,
      { opacity: 0.2, y: 50 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      },
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f5f5f5] py-24 text-black md:py-32"
    >
      <div className="container mx-auto px-6">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-5 text-sm uppercase tracking-[0.35em] text-black/45">
              {t.process.eyebrow}
            </p>
            <h2 className="max-w-xl text-4xl font-semibold leading-tight md:text-5xl xl:text-6xl">
              {t.process.title}
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-black/60">
              {t.process.copy}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-4xl pl-0 md:pl-24">
            <div className="absolute left-12 top-6 hidden h-[calc(100%-3rem)] w-px bg-black/12 md:block" />
            <div className="space-y-4">
              {steps.map(([title, copy, Icon], index) => (
                <div
                  key={title as string}
                  ref={(el) => {
                    if (el) stepsRef.current[index] = el;
                  }}
                  className="group relative rounded-lg border border-black/10 bg-white p-6 shadow-[0_18px_60px_rgba(0,0,0,0.07)] transition-all duration-500 hover:-translate-x-1 hover:bg-black hover:text-white"
                >
                  <div className="absolute left-[-5.25rem] top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white text-black shadow-[0_12px_35px_rgba(0,0,0,0.12)] md:flex">
                    <Icon className="h-[18px] w-[18px]" />
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] opacity-45">
                        0{index + 1}
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold">
                        {title as string}
                      </h3>
                    </div>
                    <Icon className="h-6 w-6 md:hidden" />
                  </div>
                  <p className="mt-4 max-w-xl text-sm leading-6 opacity-65">
                    {copy as string}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
