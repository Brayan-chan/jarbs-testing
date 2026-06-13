import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { useI18n } from "@/i18n";

gsap.registerPlugin(ScrollTrigger);

const PortfolioSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);
  const { t } = useI18n();

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      itemsRef.current,
      { opacity: 0, y: 60, scale: 0.96 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.9,
        stagger: 0.14,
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
      className="relative overflow-hidden bg-black py-24 text-white md:py-36"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(255,255,255,0.12),transparent_25%),radial-gradient(circle_at_90%_70%,rgba(255,255,255,0.08),transparent_26%)]" />
      <div className="container relative z-10 mx-auto px-6">
        <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-5 text-sm uppercase tracking-[0.35em] text-white/40">
              {t.portfolio.eyebrow}
            </p>
            <h2 className="max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
              {t.portfolio.title}
            </h2>
          </div>
          <Button
            className="h-12 w-fit rounded-full bg-white px-6 text-black hover:bg-white"
            onClick={() => window.open("https://wa.me/529812438166", "_blank")}
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            {t.portfolio.button}
          </Button>
        </div>

        <div className="space-y-8">
          {t.portfolio.items.map(([type, title, copy], index) => (
            <div
              key={type}
              ref={(el) => {
                if (el) itemsRef.current[index] = el;
              }}
              className="group grid min-h-[420px] overflow-hidden rounded-lg border border-white/10 bg-white/[0.035] md:grid-cols-[0.9fr_1.1fr]"
            >
              <div className="flex flex-col justify-between p-8 md:p-10">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-white/40">
                    {type}
                  </p>
                  <h3 className="mt-8 max-w-2xl text-3xl font-semibold leading-tight md:text-5xl">
                    {title}
                  </h3>
                  <p className="mt-6 max-w-xl text-base leading-8 text-white/60">
                    {copy}
                  </p>
                </div>
                <div className="mt-10 flex items-center gap-3 text-sm uppercase tracking-[0.25em] text-white/45">
                  {t.portfolio.launch}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>

              <div className="relative min-h-[320px] overflow-hidden bg-white text-black">
                <div className="absolute inset-6 rounded-lg border border-black/10 bg-[#f5f5f5] shadow-2xl transition-transform duration-700 group-hover:scale-[1.03]">
                  <div className="flex h-12 items-center gap-2 border-b border-black/10 px-4">
                    <span className="h-2.5 w-2.5 rounded-full bg-black/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-black/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-black/20" />
                  </div>
                  <div className="grid h-[calc(100%-3rem)] grid-cols-[0.75fr_1.25fr] gap-4 p-4">
                    <div className="space-y-3">
                      <div className="h-20 rounded-md bg-black" />
                      <div className="h-24 rounded-md border border-black/10 bg-white" />
                      <div className="h-16 rounded-md border border-black/10 bg-white" />
                    </div>
                    <div className="relative overflow-hidden rounded-md bg-black p-4 text-white">
                      <div className="absolute inset-0 cinematic-grid opacity-30" />
                      <div className="relative z-10 space-y-4">
                        <div className="h-3 w-32 rounded-full bg-white/80" />
                        <div className="h-28 rounded-md border border-white/15 bg-white/10" />
                        <div className="grid grid-cols-3 gap-3">
                          <div className="h-20 rounded-md bg-white/10" />
                          <div className="h-20 rounded-md bg-white/20" />
                          <div className="h-20 rounded-md bg-white/10" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
