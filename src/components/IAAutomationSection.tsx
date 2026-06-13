import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BrainCircuit, Cpu, DatabaseZap, Network, ScanSearch } from "lucide-react";
import { useI18n } from "@/i18n";

gsap.registerPlugin(ScrollTrigger);

const IAAutomationSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<HTMLDivElement[]>([]);
  const { t } = useI18n();

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      nodesRef.current,
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        stagger: 0.14,
        duration: 0.8,
        ease: "back.out(1.6)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
        },
      },
    );

    gsap.to(".ai-orbit", {
      rotate: 360,
      duration: 28,
      repeat: -1,
      ease: "none",
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-black py-24 md:py-36"
    >
      <div className="absolute inset-0 cinematic-grid opacity-35" />
      <div className="absolute left-1/2 top-20 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-white/10 blur-[130px]" />

      <div className="container relative z-10 mx-auto px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.95fr] lg:items-center">
          <div>
            <p className="mb-5 text-sm uppercase tracking-[0.35em] text-white/40">
              {t.ai.eyebrow}
            </p>
            <h2 className="max-w-4xl text-4xl font-semibold leading-tight text-white md:text-6xl">
              {t.ai.title}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/60">
              {t.ai.copy}
            </p>

            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {[
                [t.ai.nodes[0], BrainCircuit],
                [t.ai.nodes[1], ScanSearch],
                [t.ai.nodes[2], Cpu],
                [t.ai.nodes[3], DatabaseZap],
              ].map(([title, Icon], index) => (
                <div
                  key={title as string}
                  ref={(el) => {
                    if (el) nodesRef.current[index] = el;
                  }}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl"
                >
                  <Icon className="mb-5 h-6 w-6 text-white" />
                  <p className="text-lg font-medium text-white">
                    {title as string}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[520px]">
            <div className="ai-orbit absolute inset-8 rounded-full border border-white/10" />
            <div className="ai-orbit absolute inset-20 rounded-full border border-dashed border-white/15 [animation-direction:reverse]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-40 w-40 items-center justify-center rounded-full border border-white/20 bg-white text-black shadow-[0_0_90px_rgba(255,255,255,0.4)]">
                <Network className="h-16 w-16" />
              </div>
            </div>
            {["top-8 left-1/2", "right-8 top-1/2", "bottom-8 left-1/2", "left-8 top-1/2"].map(
              (position, index) => (
                <div
                  key={position}
                  className={`absolute ${position} h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_35px_rgba(255,255,255,0.8)]`}
                  style={{ animationDelay: `${index * 0.3}s` }}
                />
              ),
            )}
          </div>
        </div>

        <div className="mt-20 grid gap-4 lg:grid-cols-4">
          {t.ai.story.map(([label, title, copy]) => (
            <div
              key={label}
              className="rounded-lg border border-white/10 bg-black/60 p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:bg-white hover:text-black"
            >
              <p className="text-xs uppercase tracking-[0.3em] opacity-45">
                {label}
              </p>
              <h3 className="mt-6 text-2xl font-semibold leading-tight">
                {title}
              </h3>
              <p className="mt-4 text-sm leading-6 opacity-65">{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IAAutomationSection;
