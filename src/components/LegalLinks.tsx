import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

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
  return (
    <div className="flex justify-center space-x-8 mb-8">
      <LegalLink href="/politica-privacidad" className="text-sm">
        Política de Privacidad
      </LegalLink>
      <span className="text-black">•</span>
      <LegalLink href="/terminos-condiciones" className="text-sm">
        Términos y Condiciones
      </LegalLink>
    </div>
  );
};

export const LegalLinksInline = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`flex items-center space-x-4 ${className}`}>
      <LegalLink href="/politica-privacidad" className="text-xs">
        Política de Privacidad
      </LegalLink>
      <LegalLink href="/terminos-condiciones" className="text-xs">
        Términos y Condiciones
      </LegalLink>
    </div>
  );
};
