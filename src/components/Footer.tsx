import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Instagram, Twitter, Linkedin, Mail, Facebook } from "lucide-react";
import { LegalLinksFooter } from "./LegalLinks";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (footerRef.current && contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
            end: "bottom 100%",
          },
        },
      );
    }
  }, []);

  const socialLinks = [
    {
      icon: <Facebook className="w-6 h-6" />,
      href: "https://www.facebook.com/profile.php?id=61577346688381",
      label: "Facebook",
    },
    { icon: <Instagram className="w-6 h-6" />, href: "#", label: "Instagram" },
  ];

  return (
    <footer
      ref={footerRef}
      className="bg-white text-black py-16 border-t border-black/10"
    >
      <div ref={contentRef} className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            JARB'S SOLUTIONS
          </h3>
          <p className="text-black text-lg max-w-2xl mx-auto">
            Transformando ideas en soluciones digitales innovadoras
          </p>
        </div>

        {/* Social Media */}
        <div className="flex justify-center space-x-8 mb-8">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              aria-label={link.label}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-black text-white rounded-full hover:bg-black transition-all duration-300 hover:scale-110 shadow-lg shadow-black/30 hover:shadow-xl hover:shadow-black/50"
            >
              {link.icon}
            </a>
          ))}
        </div>

        {/* Contact */}
        <div className="text-center mb-8">
          <p className="text-black mb-2">Contacto general:</p>
          <a
            href="mailto:jarbs.solutions@gmail.com"
            className="text-black font-semibold hover:underline"
          >
            jarbs.solutions@gmail.com
          </a>
        </div>

        {/* Legal Links */}
        <LegalLinksFooter />

        {/* Copyright */}
        <div className="border-t border-black/10 pt-8 text-center">
          <p className="text-black">
            © 2025 JARB'S Solutions. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
