import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useI18n } from "@/i18n";

gsap.registerPlugin(ScrollTrigger);

const frameNames = [
  "01-light-ribbons",
  "02-intelligence-cube",
  "03-workflow-system",
  "04-data-dashboard",
  "05-whatsapp-automation",
  "06-data-landscape",
  "07-ai-human-interface",
  "08-future-corridor",
];

const desktopFrames = frameNames.map(
  (name) => `/images/scroll-frames/${name}.webp`,
);

const mobileFrames = frameNames.map(
  (name) => `/images/scroll-frames/mobile/${name}.jpg`,
);

const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement[]>([]);
  const frameIndexRef = useRef(0);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [previousFrame, setPreviousFrame] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const { t } = useI18n();
  const scenes = t.story.scenes;
  const metrics = t.story.metrics;

  const frames = useMemo(() => (isMobile ? mobileFrames : desktopFrames), [isMobile]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(media.matches);

    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    frames.forEach((src, index) => {
      const image = new Image();
      image.decoding = "async";
      image.loading = index < 2 ? "eager" : "lazy";
      image.src = src;
    });
  }, [frames]);

  useEffect(() => {
    setCurrentFrame(0);
    setPreviousFrame(0);
    frameIndexRef.current = 0;
  }, [frames]);

  useEffect(() => {
    if (!sectionRef.current || !pinnedRef.current || !cameraRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 769px)", () => {
      const storyTrigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: () => `+=${window.innerHeight * (scenes.length - 1)}`,
        scrub: 0.55,
        pin: pinnedRef.current,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;
          const nextFrame = Math.min(
            scenes.length - 1,
            Math.floor(progress * scenes.length),
          );

          gsap.set(cameraRef.current, {
            scale: 1 + progress * 0.12,
            yPercent: progress * -3,
            force3D: true,
          });

          if (nextFrame !== frameIndexRef.current) {
            setPreviousFrame(frameIndexRef.current);
            frameIndexRef.current = nextFrame;
            setCurrentFrame(nextFrame);
          }
        },
      });

      return () => storyTrigger.kill();
    });

    mm.add("(max-width: 768px)", () => {
      const storyTrigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: () => `+=${window.innerHeight * 3.6}`,
        scrub: 0.45,
        pin: pinnedRef.current,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;
          const nextFrame = Math.min(
            scenes.length - 1,
            Math.floor(progress * scenes.length),
          );

          gsap.set(cameraRef.current, {
            scale: 1 + progress * 0.08,
            yPercent: progress * -2,
            force3D: true,
          });

          if (nextFrame !== frameIndexRef.current) {
            setPreviousFrame(frameIndexRef.current);
            frameIndexRef.current = nextFrame;
            setCurrentFrame(nextFrame);
          }
        },
      });

      return () => storyTrigger.kill();
    });

    ScrollTrigger.refresh();
    return () => {
      mm.revert();
    };
  }, [frames]);

  useEffect(() => {
    const metricsTween = gsap.fromTo(
      metricsRef.current,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.12,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".story-metrics",
          start: "top 82%",
        },
      },
    );

    return () => {
      metricsTween.kill();
    };
  }, []);

  const activeScene = scenes[currentFrame];
  const activeFrame = frames[currentFrame];
  const previousFrameSrc = frames[previousFrame];

  return (
    <>
      <section
        id="historia"
        ref={sectionRef}
        className="relative bg-black text-white"
      >
        <div ref={pinnedRef} className="relative h-screen overflow-hidden">
          <div className="absolute inset-0 bg-black" />

          <div ref={cameraRef} className="absolute inset-0 will-change-transform">
            {activeFrame ? (
              <>
                {previousFrameSrc && previousFrame !== currentFrame && (
                  <img
                    key={previousFrameSrc}
                    src={previousFrameSrc}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500"
                    loading="eager"
                    decoding="async"
                  />
                )}
                <img
                  key={activeFrame}
                  src={activeFrame}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-85 transition-opacity duration-500 will-change-opacity"
                  loading={currentFrame < 2 ? "eager" : "lazy"}
                  decoding="async"
                />
              </>
            ) : (
              <div className="h-full w-full frame-fallback" />
            )}
          </div>

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_62%_42%,transparent,rgba(0,0,0,0.42)_42%,rgba(0,0,0,0.9)_82%)]" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/45 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />

          <div className="container relative z-10 mx-auto flex h-full items-center px-6">
            <div className="max-w-2xl">
              <p className="mb-5 text-sm uppercase tracking-[0.35em] text-white/45">
                {t.story.label} / {activeScene.eyebrow}
              </p>
              <h2 key={activeScene.title} className="animate-story-copy text-balance text-4xl font-semibold leading-tight text-white md:text-6xl">
                {activeScene.title}
              </h2>
              <p key={activeScene.copy} className="animate-story-copy mt-6 max-w-xl text-lg leading-8 text-white/68">
                {activeScene.copy}
              </p>

              <div className="mt-10 flex items-center gap-3">
                {scenes.map((scene, index) => (
                  <span
                    key={scene.eyebrow}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      index === currentFrame
                        ? "w-10 bg-white"
                        : "w-3 bg-white/25"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 right-6 z-10 hidden text-right md:block">
            <p className="font-mono text-sm text-white/55">
              {String(currentFrame + 1).padStart(2, "0")} /{" "}
              {String(scenes.length).padStart(2, "0")}
            </p>
          </div>
        </div>
      </section>

      <section className="story-metrics relative z-10 bg-black px-6 py-24 md:py-32">
        <div className="container mx-auto grid gap-3 md:grid-cols-4">
          {metrics.map(([top, bottom], index) => (
            <div
              key={top}
              ref={(el) => {
                if (el) metricsRef.current[index] = el;
              }}
              className="rounded-lg border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl"
            >
              <p className="text-3xl font-semibold text-white md:text-4xl">
                {top}
              </p>
              <p className="mt-2 text-sm uppercase tracking-[0.25em] text-white/40">
                {bottom}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default AboutSection;
