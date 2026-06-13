import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useI18n } from "@/i18n";

gsap.registerPlugin(ScrollTrigger);

const TechnologiesSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { t } = useI18n();

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      ".future-word",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
        },
      },
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-black py-24 text-white md:py-36"
    >
      <div className="absolute inset-0 cinematic-grid opacity-40" />
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      <div className="container relative z-10 mx-auto px-6">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-6 text-sm uppercase tracking-[0.35em] text-white/40">
            {t.future.eyebrow}
          </p>
          <h2 className="text-4xl font-semibold leading-tight md:text-7xl">
            {t.future.title}
          </h2>
          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-white/60">
            {t.future.copy}
          </p>
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {t.future.signals.map((signal) => (
            <span
              key={signal}
              className="future-word rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm uppercase tracking-[0.2em] text-white/70 backdrop-blur-xl"
            >
              {signal}
            </span>
          ))}
        </div>

        <div className="mx-auto mt-20 grid max-w-5xl gap-3 md:grid-cols-3">
          {t.future.cards.map(([title, copy]) => (
            <div
              key={title}
              className="rounded-lg border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl"
            >
              <h3 className="text-2xl font-semibold">{title}</h3>
              <p className="mt-4 text-sm leading-6 text-white/55">{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnologiesSection;
