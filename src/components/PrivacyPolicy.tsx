import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

const PrivacyPolicy = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (pageRef.current && contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
        }
      );
    }
  }, []);

  const goBack = () => {
    window.history.back();
  };

  return (
    <div ref={pageRef} className="min-h-screen bg-white py-16">
      <div className="container mx-auto px-6 max-w-4xl">
        <div ref={contentRef}>
          {/* Header */}
          <div className="mb-8">
            <Button
              onClick={goBack}
              variant="ghost"
              className="mb-4 text-black hover:text-black"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver
            </Button>
            <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
              Política de Privacidad
            </h1>
            <p className="text-lg text-gray-600">
              Última actualización: {new Date().toLocaleDateString('es-ES')}
            </p>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none text-black">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">1. Información que Recopilamos</h2>
              <p className="mb-4">
                En JARB's Solutions recopilamos información cuando nos contactas a través de nuestros formularios, 
                WhatsApp, email o cuando utilizas nuestros servicios. Esta información puede incluir:
              </p>
              <ul className="list-disc pl-6 mb-4">
                <li>Nombre y apellidos</li>
                <li>Dirección de correo electrónico</li>
                <li>Número de teléfono</li>
                <li>Información sobre tu empresa o proyecto</li>
                <li>Información técnica sobre el uso de nuestros servicios</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">2. Cómo Utilizamos tu Información</h2>
              <p className="mb-4">Utilizamos la información recopilada para:</p>
              <ul className="list-disc pl-6 mb-4">
                <li>Proporcionar y mejorar nuestros servicios de desarrollo de software</li>
                <li>Comunicarnos contigo sobre proyectos y servicios</li>
                <li>Procesar pagos y transacciones</li>
                <li>Enviar actualizaciones importantes sobre tu proyecto</li>
                <li>Cumplir con obligaciones legales y regulatorias</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">3. Procesamiento de Pagos</h2>
              <p className="mb-4">
                Para el procesamiento de pagos, trabajamos con proveedores de servicios de pago seguros y certificados. 
                No almacenamos información de tarjetas de crédito en nuestros servidores. Toda la información de pago 
                es procesada de forma segura por nuestros socios de pago que cumplen con los estándares PCI DSS.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">4. Compartir Información</h2>
              <p className="mb-4">
                No vendemos, alquilamos o compartimos tu información personal con terceros, excepto en los siguientes casos:
              </p>
              <ul className="list-disc pl-6 mb-4">
                <li>Con tu consentimiento explícito</li>
                <li>Para cumplir con obligaciones legales</li>
                <li>Con proveedores de servicios que nos ayudan a operar nuestro negocio (bajo acuerdos de confidencialidad)</li>
                <li>Para proteger nuestros derechos, propiedad o seguridad</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">5. Seguridad de Datos</h2>
              <p className="mb-4">
                Implementamos medidas de seguridad técnicas y organizativas apropiadas para proteger tu información 
                personal contra acceso no autorizado, alteración, divulgación o destrucción.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">6. Tus Derechos</h2>
              <p className="mb-4">Tienes derecho a:</p>
              <ul className="list-disc pl-6 mb-4">
                <li>Acceder a la información personal que tenemos sobre ti</li>
                <li>Rectificar información inexacta o incompleta</li>
                <li>Solicitar la eliminación de tu información personal</li>
                <li>Oponerte al procesamiento de tu información personal</li>
                <li>Solicitar la portabilidad de tus datos</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">7. Retención de Datos</h2>
              <p className="mb-4">
                Conservamos tu información personal durante el tiempo necesario para cumplir con los propósitos 
                descritos en esta política, a menos que la ley requiera o permita un período de retención más largo.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">8. Cookies y Tecnologías Similares</h2>
              <p className="mb-4">
                Utilizamos cookies y tecnologías similares para mejorar tu experiencia en nuestro sitio web, 
                analizar el tráfico y personalizar el contenido.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">9. Cambios a esta Política</h2>
              <p className="mb-4">
                Podemos actualizar esta Política de Privacidad ocasionalmente. Te notificaremos sobre cambios 
                significativos publicando la nueva política en nuestro sitio web.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">10. Contacto</h2>
              <p className="mb-4">
                Si tienes preguntas sobre esta Política de Privacidad, puedes contactarnos en:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p><strong>Email:</strong> jarbs.solutions@gmail.com</p>
                <p><strong>WhatsApp:</strong> +52 981 243 8166</p>
                <p><strong>Sitio web:</strong> https://jarbssolutions.com</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
