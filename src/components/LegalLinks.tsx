import { Link } from "react-router-dom";
import { useI18n } from "@/i18n";

interface LegalLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export const LegalLink = ({ href, children, className = "" }: LegalLinkProps) => {
  return (
    <Link
      to={href}
      className={`text-black hover:underline transition-all duration-200 ${className}`}
    >
      {children}
    </Link>
  );
};

export const LegalLinksFooter = () => {
  const { language, t } = useI18n();
  const privacyHref =
    language === "es" ? "/politica-privacidad" : "/privacy-policy";
  const termsHref =
    language === "es" ? "/terminos-condiciones" : "/terms";

  return (
    <div className="flex justify-center space-x-8 mb-8">
      <LegalLink href={privacyHref} className="text-sm text-white/55 hover:text-white">
        {t.common.privacy}
      </LegalLink>
      <span className="text-white/30">•</span>
      <LegalLink href={termsHref} className="text-sm text-white/55 hover:text-white">
        {t.common.terms}
      </LegalLink>
    </div>
  );
};

export const LegalLinksInline = ({ className = "" }: { className?: string }) => {
  const { language, t } = useI18n();
  const privacyHref =
    language === "es" ? "/politica-privacidad" : "/privacy-policy";
  const termsHref =
    language === "es" ? "/terminos-condiciones" : "/terms";

  return (
    <div className={`flex items-center space-x-4 ${className}`}>
      <LegalLink href={privacyHref} className="text-xs">
        {t.common.privacy}
      </LegalLink>
      <LegalLink href={termsHref} className="text-xs">
        {t.common.terms}
      </LegalLink>
    </div>
  );
};
