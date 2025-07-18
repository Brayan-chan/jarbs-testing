import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

const TermsOfService = () => {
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
              Términos y Condiciones
            </h1>
            <p className="text-lg text-gray-600">
              Última actualización: {new Date().toLocaleDateString('es-ES')}
            </p>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none text-black">
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">1. Aceptación de los Términos</h2>
              <p className="mb-4">
                Al acceder y utilizar los servicios de JARB's Solutions, aceptas cumplir con estos Términos y Condiciones. 
                Si no estás de acuerdo con alguna parte de estos términos, no debes utilizar nuestros servicios.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">2. Descripción de Servicios</h2>
              <p className="mb-4">
                JARB's Solutions proporciona servicios de desarrollo de software, incluyendo pero no limitado a:
              </p>
              <ul className="list-disc pl-6 mb-4">
                <li>Desarrollo de aplicaciones web y móviles</li>
                <li>Sistemas de gestión y CRM personalizados</li>
                <li>Automatización de procesos empresariales</li>
                <li>Soluciones de inteligencia artificial</li>
                <li>Integración de sistemas y APIs</li>
                <li>Consultoría tecnológica</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">3. Proceso de Contratación</h2>
              <p className="mb-4">
                Los proyectos se inician mediante una consulta inicial donde definimos el alcance, 
                cronograma y presupuesto. Se formalizará un contrato específico para cada proyecto 
                que detalle las especificaciones técnicas y comerciales.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">4. Modelos de Pago</h2>
              <p className="mb-4">Ofrecemos diferentes modelos de pago:</p>
              <ul className="list-disc pl-6 mb-4">
                <li><strong>Por Comisión:</strong> Pagos basados en el éxito y resultados del proyecto</li>
                <li><strong>SaaS (Por Uso):</strong> Modelo escalable según el crecimiento y utilización</li>
                <li><strong>Modelo Híbrido:</strong> Combinación adaptada a las necesidades específicas</li>
                <li><strong>Proyecto Fijo:</strong> Precio acordado para proyectos con alcance definido</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">5. Pagos y Facturación</h2>
              <p className="mb-4">
                Los pagos se procesan a través de plataformas seguras y certificadas. Los términos específicos 
                de pago se establecerán en el contrato del proyecto. Los pagos atrasados pueden estar sujetos 
                a intereses y suspensión del servicio.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">6. Propiedad Intelectual</h2>
              <p className="mb-4">
                Una vez completado el pago total del proyecto, el cliente obtiene los derechos de uso del 
                software desarrollado. JARB's Solutions se reserva el derecho de utilizar metodologías, 
                frameworks y conocimientos generales adquiridos para futuros proyectos.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">7. Garantías y Soporte</h2>
              <p className="mb-4">
                Proporcionamos garantía contra defectos de programación por un período acordado post-entrega. 
                El soporte técnico y mantenimiento se ofrecen bajo términos separados según las necesidades del cliente.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">8. Confidencialidad</h2>
              <p className="mb-4">
                Mantenemos estricta confidencialidad sobre toda la información del cliente y del proyecto. 
                Firmamos acuerdos de confidencialidad (NDA) cuando sea requerido por el cliente.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">9. Limitación de Responsabilidad</h2>
              <p className="mb-4">
                JARB's Solutions no será responsable por daños indirectos, consecuentes o incidentales. 
                Nuestra responsabilidad máxima se limitará al monto total pagado por el cliente por el 
                servicio específico en cuestión.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">10. Cancelación y Terminación</h2>
              <p className="mb-4">
                Cualquiera de las partes puede terminar el acuerdo con notificación previa según lo establecido 
                en el contrato específico. En caso de terminación, el cliente debe pagar por todo el trabajo 
                completado hasta la fecha de terminación.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">11. Ley Aplicable</h2>
              <p className="mb-4">
                Estos términos se rigen por las leyes de México. Cualquier disputa será resuelta mediante 
                mediación y, de ser necesario, en los tribunales competentes de México.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">12. Modificaciones</h2>
              <p className="mb-4">
                Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios 
                entrarán en vigor inmediatamente después de su publicación en nuestro sitio web.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">13. Contacto</h2>
              <p className="mb-4">
                Para cualquier pregunta sobre estos Términos y Condiciones, puedes contactarnos en:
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

export default TermsOfService;
