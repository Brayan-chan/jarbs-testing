import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Facebook, Instagram, Mail } from "lucide-react";
import { LegalLinksFooter } from "./LegalLinks";
import { useI18n } from "@/i18n";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { t } = useI18n();

  useEffect(() => {
    if (!footerRef.current || !contentRef.current) return;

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
        },
      },
    );
  }, []);

  const socialLinks = [
    {
      icon: <Facebook className="w-5 h-5" />,
      href: "https://www.facebook.com/profile.php?id=61577346688381",
      label: "Facebook",
    },
    { icon: <Instagram className="w-5 h-5" />, href: "#", label: "Instagram" },
  ];

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-white/10 bg-black py-16 text-white"
    >
      <div className="absolute inset-0 cinematic-grid opacity-20" />
      <div ref={contentRef} className="container relative z-10 mx-auto px-6">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <h3 className="text-3xl font-semibold md:text-4xl">
              JARB'S SOLUTIONS
            </h3>
            <p className="mt-4 max-w-md text-base leading-7 text-white/55">
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/35">
              {t.common.contact}
            </p>
            <a
              href="mailto:jarbs.solutions@gmail.com"
              className="inline-flex items-center gap-2 text-white/75 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4" />
              jarbs.solutions@gmail.com
            </a>
          </div>

          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/35">
              {t.common.social}
            </p>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <LegalLinksFooter />
          <p className="mt-6 text-sm text-white/40">
            {t.common.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
