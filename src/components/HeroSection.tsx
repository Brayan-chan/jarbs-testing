import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (titleRef.current && subtitleRef.current) {
      const tl = gsap.timeline();

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
      ).fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        "-=0.5",
      );
    }

    // Glowing animation
    if (glowRef.current) {
      gsap.to(glowRef.current, {
        scale: 1.1,
        opacity: 0.8,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
      });
    }
  }, []);

  return (
    <div
      ref={heroRef}
      className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden"
    >
      {/* Glowing Background Effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          ref={glowRef}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl"
        />
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-2xl animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-2xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-6 text-center z-20 relative">
        {/* Company Icon with Glow Effect */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-lg opacity-50 animate-pulse" />
            <img
              src="https://res.cloudinary.com/dmyejrbs7/image/upload/v1749884380/JARB-S_ICON.jpg"
              alt="JARB'S Solutions Icon"
              className="relative w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-white/20 shadow-2xl"
            />
          </div>
        </div>

        <h1
          ref={titleRef}
          className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight"
        >
          <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            JARB'S
          </span>
          <br />
          <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            SOLUTIONS
          </span>
        </h1>

        {/* Glowing Card for Company Details */}
        <div className="relative max-w-2xl mx-auto mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl" />
          <div className="relative bg-black/40 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
            <p
              ref={subtitleRef}
              className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed"
            >
              Soluciones inteligentes, resultados reales
            </p>
            <div className="mt-4 flex justify-center space-x-6 text-sm text-gray-400">
              <span className="flex items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
                Apps Móviles
              </span>
              <span className="flex items-center">
                <div className="w-2 h-2 bg-blue-400 rounded-full mr-2 animate-pulse" />
                Software Web
              </span>
              <span className="flex items-center">
                <div className="w-2 h-2 bg-purple-400 rounded-full mr-2 animate-pulse" />
                Automatización
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed WhatsApp Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <div className="relative">
          <div className="absolute inset-0 bg-green-500 rounded-full blur-lg opacity-50 animate-pulse" />
          <Button
            className="relative bg-green-600 hover:bg-green-700 text-white rounded-full p-4 shadow-2xl transition-all duration-300 hover:scale-110 border border-green-400/30"
            onClick={() => window.open("https://wa.me/1234567890", "_blank")}
          >
            <MessageCircle className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
