import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";

const PrivacyPolicy = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { language, t } = useI18n();

  useEffect(() => {
    if (!contentRef.current) return;

    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
    );
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-white py-16">
      <div className="container mx-auto max-w-4xl px-6">
        <div ref={contentRef}>
          <div className="mb-8">
            <Button
              onClick={() => window.history.back()}
              variant="ghost"
              className="mb-4 text-black hover:text-black"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t.common.back}
            </Button>
            <h1 className="mb-4 text-4xl font-bold text-black md:text-5xl">
              {t.legal.privacyTitle}
            </h1>
            <p className="text-lg text-gray-600">
              {t.common.updated}:{" "}
              {new Date().toLocaleDateString(
                language === "es" ? "es-MX" : "en-US",
              )}
            </p>
          </div>

          <div className="max-w-none text-black">
            {t.legal.privacy.map(([title, copy]) => (
              <section key={title} className="mb-8">
                <h2 className="mb-4 text-2xl font-bold">{title}</h2>
                <p className="mb-4 text-lg leading-8 text-black/75">{copy}</p>
              </section>
            ))}

            <div className="rounded-lg bg-gray-50 p-4 text-black">
              <p>
                <strong>Email:</strong> jarbs.solutions@gmail.com
              </p>
              <p>
                <strong>WhatsApp:</strong> +52 981 243 8166
              </p>
              <p>
                <strong>{language === "es" ? "Sitio web" : "Website"}:</strong>{" "}
                https://jarbssolutions.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
