import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Instagram, Twitter, Linkedin, Mail } from "lucide-react";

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
    { icon: <Instagram className="w-6 h-6" />, href: "#", label: "Instagram" },
    { icon: <Twitter className="w-6 h-6" />, href: "#", label: "Twitter" },
    { icon: <Linkedin className="w-6 h-6" />, href: "#", label: "LinkedIn" },
    {
      icon: <Mail className="w-6 h-6" />,
      href: "mailto:contact@jarbssolutions.com",
      label: "Email",
    },
  ];

  return (
    <footer ref={footerRef} className="bg-black text-white py-16">
      <div ref={contentRef} className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            JARB'S SOLUTIONS
          </h3>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Transformando ideas en soluciones digitales innovadoras
          </p>
        </div>

        <div className="flex justify-center space-x-8 mb-12">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              aria-label={link.label}
              className="p-3 bg-gray-800 rounded-full hover:bg-white hover:text-black transition-all duration-300 hover:scale-110"
            >
              {link.icon}
            </a>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} JARB'S Solutions. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
