import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowDown, Calendar, MessageCircle, Sparkles, X } from "lucide-react";
import { useI18n } from "@/i18n";

const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const [showModal, setShowModal] = useState(false);
  const { t } = useI18n();

  useEffect(() => {
    if (!heroRef.current || !titleRef.current || !subtitleRef.current) return;

    const words = titleRef.current.querySelectorAll("span");
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      ".page-loader",
      { opacity: 1 },
      { opacity: 0, duration: 0.8, delay: 0.35, pointerEvents: "none" },
    )
      .fromTo(
        words,
        { opacity: 0, y: 70, filter: "blur(16px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 1, stagger: 0.14 },
        "-=0.25",
      )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.55",
      )
      .fromTo(
        ".hero-float",
        { opacity: 0, y: 30, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.12 },
        "-=0.45",
      );

    const moveReactiveX = gsap.quickTo(".hero-reactive", "x", {
      duration: 0.8,
      ease: "power3.out",
    });
    const moveReactiveY = gsap.quickTo(".hero-reactive", "y", {
      duration: 0.8,
      ease: "power3.out",
    });
    const moveLightX = gsap.quickTo(".hero-light", "x", {
      duration: 1,
      ease: "power3.out",
    });
    const moveLightY = gsap.quickTo(".hero-light", "y", {
      duration: 1,
      ease: "power3.out",
    });

    const move = (event: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (event.clientX / innerWidth - 0.5) * 28;
      const y = (event.clientY / innerHeight - 0.5) * 28;

      moveReactiveX(x);
      moveReactiveY(y);
      moveLightX(event.clientX - innerWidth / 2);
      moveLightY(event.clientY - innerHeight / 2);
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden px-4 py-28"
    >
      <div className="page-loader fixed inset-0 z-[80] bg-black flex items-center justify-center">
        <div className="h-px w-40 overflow-hidden bg-white/15">
          <div className="h-full w-1/2 animate-loader-line bg-white" />
        </div>
      </div>

      <div className="absolute inset-0 cinematic-grid opacity-50" />
      <div className="hero-light absolute left-1/2 top-1/2 h-[34rem] w-[34rem] rounded-full bg-white/10 blur-[110px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.16),transparent_28%),linear-gradient(180deg,transparent,rgba(0,0,0,0.7))]" />

      <div className="container mx-auto text-center z-20 relative">
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mb-8 flex justify-center"
        >
          <img
            src="https://res.cloudinary.com/dmyejrbs7/image/upload/v1749884380/JARB-S_ICON.jpg"
            alt="JARB'S Solutions Icon"
            className="h-16 w-16 rounded-full border border-white/30 shadow-[0_0_80px_rgba(255,255,255,0.28)] md:h-20 md:w-20"
          />
        </motion.div>

        <h1
          ref={titleRef}
          className="mx-auto max-w-6xl text-balance text-5xl font-semibold leading-[0.95] text-white md:text-7xl lg:text-8xl"
        >
          {t.hero.headline.split(" ").map((word) => (
            <span key={word} className="inline-block pr-3">
              {word}
            </span>
          ))}
        </h1>

        <p
          ref={subtitleRef}
          className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-white/70 md:text-2xl md:leading-10"
        >
          {t.hero.subtext}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            className="group h-14 rounded-full bg-white px-7 text-base font-semibold text-black shadow-[0_0_45px_rgba(255,255,255,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
            onClick={() => setShowModal(true)}
          >
            <Calendar className="mr-2 h-5 w-5 transition-transform group-hover:rotate-6" />
            {t.common.startProject}
          </Button>
          <Button
            variant="outline"
            className="h-14 rounded-full border-white/25 bg-white/5 px-7 text-base font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
            onClick={() => document.getElementById("soluciones")?.scrollIntoView({ behavior: "smooth" })}
          >
            <Sparkles className="mr-2 h-5 w-5" />
            {t.common.exploreSolutions}
          </Button>
        </div>

        <div className="pointer-events-none mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-3">
          {t.hero.cards.map(([title, copy]) => (
            <div
              key={title}
              className="hero-float rounded-lg border border-white/10 bg-white/[0.04] p-4 text-left shadow-2xl shadow-black/40 backdrop-blur-xl"
            >
              <p className="text-sm uppercase tracking-[0.3em] text-white/35">
                {title}
              </p>
              <p className="mt-3 text-sm leading-6 text-white/70">{copy}</p>
            </div>
          ))}
        </div>

      </div>

      <a
        href="#historia"
        className="absolute bottom-8 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-black/45 px-4 py-2 text-xs uppercase tracking-[0.28em] text-white/50 backdrop-blur-md transition-colors hover:text-white md:flex"
      >
        {t.hero.scroll}
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>

      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-8 max-w-md w-full relative shadow-2xl shadow-white/20">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-black hover:text-black"
            >
              <X className="w-6 h-6" />
            </button>
            <h3 className="text-2xl font-bold text-black mb-4">
              {t.hero.modalTitle}
            </h3>
            <p className="text-black mb-6">
              {t.hero.modalCopy}
            </p>
            <div className="space-y-4">
              <Button
                className="w-full bg-black text-white hover:bg-black"
                onClick={() =>
                  window.open("https://wa.me/529812438166", "_blank")
                }
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                {t.common.whatsapp}
              </Button>
              <Button
                className="w-full bg-white text-black border-2 border-black hover:bg-white"
                onClick={() =>
                  window.open("mailto:jarbs.solutions@gmail.com", "_blank")
                }
              >
                {t.common.email}
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default HeroSection;
