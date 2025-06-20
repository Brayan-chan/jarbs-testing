import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Button } from "@/components/ui/button";
import { MessageCircle, Calendar, X } from "lucide-react";

const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const [showModal, setShowModal] = useState(false);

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
  }, []);

  return (
    <div
      ref={heroRef}
      className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden"
    >
      <div className="container mx-auto px-6 text-center z-20 relative">
        {/* Company Icon */}
        <div className="mb-8 flex justify-center">
          <img
            src="https://res.cloudinary.com/dmyejrbs7/image/upload/v1749884380/JARB-S_ICON.jpg"
            alt="JARB'S Solutions Icon"
            className="w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-white shadow-2xl"
          />
        </div>

        <h1
          ref={titleRef}
          className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight"
        >
          JARB'S SOLUTIONS
        </h1>

        {/* Main Message */}
        <div className="relative max-w-4xl mx-auto mb-8">
          <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 shadow-2xl shadow-white/30">
            <h2
              ref={subtitleRef}
              className="text-3xl md:text-4xl text-white font-bold mb-4"
            >
              Soluciones inteligentes, resultados reales.
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed mb-8">
              Creamos aplicaciones y software a la medida que transforman
              procesos en experiencias inteligentes.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                className="bg-white text-black hover:bg-gray-200 px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105"
                onClick={() => setShowModal(true)}
              >
                <Calendar className="w-5 h-5 mr-2" />
                Agenda una reunión
              </Button>

              {/* WhatsApp Button */}
              <Button
                className="bg-black text-white border-2 border-white hover:bg-white hover:text-black px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105"
                onClick={() =>
                  window.open("https://wa.me/529812438166", "_blank")
                }
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full relative shadow-2xl shadow-white/50">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-black hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>
            <h3 className="text-2xl font-bold text-black mb-4">
              Agenda tu reunión
            </h3>
            <p className="text-gray-600 mb-6">
              Contáctanos para discutir tu proyecto y cómo podemos ayudarte.
            </p>
            <div className="space-y-4">
              <Button
                className="w-full bg-black text-white hover:bg-gray-800"
                onClick={() =>
                  window.open("https://wa.me/529812438166", "_blank")
                }
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp
              </Button>
              <Button
                className="w-full bg-white text-black border-2 border-black hover:bg-gray-100"
                onClick={() =>
                  window.open("mailto:jarbs.solutions@gmail.com", "_blank")
                }
              >
                Email
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroSection;
