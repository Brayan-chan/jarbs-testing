import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { MessageCircle, Sparkles } from "lucide-react";
import { useI18n } from "@/i18n";

gsap.registerPlugin(ScrollTrigger);

const CTASection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { t } = useI18n();

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 60, filter: "blur(14px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1,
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
      className="relative flex min-h-screen items-center overflow-hidden bg-black py-24 text-white"
    >
      <div className="absolute inset-0 cinematic-grid opacity-30" />
      <div className="absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/12 blur-[140px]" />
      <div className="container relative z-10 mx-auto px-6">
        <div ref={contentRef} className="mx-auto max-w-5xl text-center">
          <div className="mx-auto mb-8 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-white/10">
            <Sparkles className="h-6 w-6" />
          </div>
          <h2 className="text-5xl font-semibold leading-none md:text-7xl lg:text-8xl">
            {t.cta.title}
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-xl leading-8 text-white/65 md:text-2xl md:leading-10">
            {t.cta.copy}
          </p>
          <Button
            className="mt-10 h-16 rounded-full bg-white px-9 text-lg font-semibold text-black shadow-[0_0_70px_rgba(255,255,255,0.35)] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
            onClick={() => window.open("https://wa.me/529812438166", "_blank")}
          >
            <MessageCircle className="mr-3 h-6 w-6" />
            {t.common.startProject}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
