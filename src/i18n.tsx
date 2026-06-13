import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type Language = "es" | "en";

const storageKey = "jarbs-language";

const es = {
  common: {
    startProject: "Iniciar proyecto",
    exploreSolutions: "Explorar soluciones",
    whatsapp: "WhatsApp",
    email: "Email",
    back: "Volver",
    contact: "Contacto",
    social: "Social",
    privacy: "Política de Privacidad",
    terms: "Términos y Condiciones",
    copyright: "© 2026 JARB'S Solutions. Todos los derechos reservados.",
    updated: "Última actualización",
  },
  language: {
    label: "Idioma",
    es: "ES",
    en: "EN",
  },
  hero: {
    headline: "Software que transforma negocios.",
    subtext:
      "Creamos sistemas inteligentes, automatizaciones con IA y experiencias digitales que ayudan a las empresas a operar más rápido, mejor y con mayor claridad.",
    scroll: "Scroll",
    modalTitle: "Agenda tu reunión",
    modalCopy:
      "Contáctanos para conversar sobre tu proyecto y cómo podemos ayudarte.",
    cards: [
      ["Automatización", "Flujos que eliminan trabajo repetitivo."],
      ["Sistemas de IA", "Agentes diseñados para operaciones reales."],
      ["UX engineering", "Interfaces creadas para velocidad y claridad."],
    ],
  },
  story: {
    label: "Historia inmersiva",
    metrics: [
      ["Procesos", "automatizados"],
      ["Negocios", "transformados"],
      ["Horas", "optimizadas"],
      ["Flujos", "desplegados"],
    ],
    scenes: [
      {
        eyebrow: "Señal",
        title: "Todo negocio tiene movimiento invisible.",
        copy: "Procesos, clientes, datos y decisiones avanzan al mismo tiempo. Nuestro trabajo es convertir ese movimiento en un sistema claro.",
      },
      {
        eyebrow: "Inteligencia",
        title: "Construimos sistemas que piensan.",
        copy: "Diseñamos arquitectura digital para que la operación pueda responder, analizar y actuar con más precisión.",
      },
      {
        eyebrow: "Automatización",
        title: "Los flujos dejan de depender del esfuerzo manual.",
        copy: "Conectamos tareas, áreas y herramientas para reducir fricción y liberar horas valiosas del equipo.",
      },
      {
        eyebrow: "Claridad",
        title: "Los líderes ven lo que realmente importa.",
        copy: "Dashboards y plataformas internas transforman datos dispersos en decisiones rápidas y medibles.",
      },
      {
        eyebrow: "Experiencia",
        title: "Los clientes reciben respuestas más rápidas.",
        copy: "Creamos ecosistemas conversacionales para atención, reservas, seguimiento y soporte con disponibilidad continua.",
      },
      {
        eyebrow: "Escala",
        title: "La operación se vuelve un sistema vivo.",
        copy: "La empresa puede crecer sin multiplicar errores, retrabajo ni dependencia de procesos improvisados.",
      },
      {
        eyebrow: "IA humana",
        title: "Tecnología diseñada alrededor de las personas.",
        copy: "La inteligencia artificial funciona cuando mejora la experiencia de quienes operan, compran y toman decisiones.",
      },
      {
        eyebrow: "Futuro",
        title: "Experiencias digitales diseñadas para impacto.",
        copy: "JARB'S SOLUTIONS es un laboratorio digital pequeño, ágil y preciso: software, IA y UX al servicio de resultados reales.",
      },
    ],
  },
  services: {
    eyebrow: "Lo que ayudamos a lograr",
    title: "Resultados que tus clientes y tu operación pueden sentir.",
    copy:
      "No vendemos lenguajes de programación. Construimos sistemas que reducen trabajo manual, mejoran la experiencia del cliente y vuelven medible lo que antes era invisible.",
    outcomes: [
      ["Sistemas de flujos inteligentes", "Convertimos procesos dispersos en flujos medibles, conectados y fáciles de operar."],
      ["Experiencias con IA para clientes", "Atención, ventas y soporte con respuestas inteligentes, contexto y disponibilidad continua."],
      ["Optimización de procesos", "Detectamos cuellos de botella y construimos herramientas para operar con menos fricción."],
      ["Plataformas internas a medida", "Sistemas privados para gestionar ventas, inventario, reservas, operaciones o clientes."],
      ["Dashboards inteligentes", "Visualizamos indicadores clave para que la dirección pueda decidir rápido y con evidencia."],
      ["Ecosistemas de WhatsApp", "Creamos flujos conversacionales para reservas, seguimiento, pagos y soporte."],
      ["Digitalización operativa", "Reemplazamos hojas, mensajes sueltos y tareas manuales por sistemas claros y escalables."],
      ["Infraestructura para crecer", "Preparamos procesos y producto digital para crecer sin duplicar complejidad operativa."],
    ],
  },
  ai: {
    eyebrow: "Experiencia de IA",
    title: "Inteligencia artificial integrada al negocio real.",
    copy:
      "Creamos agentes, automatizaciones y capas inteligentes que viven dentro de los procesos reales de una empresa, no en una demo aislada.",
    nodes: ["Agentes de IA", "Análisis inteligente", "Sistemas autónomos", "Procesamiento en tiempo real"],
    story: [
      ["Problema", "Los equipos pierden tiempo moviendo información a mano.", "Mensajes, hojas de cálculo y sistemas desconectados crean errores, retrasos y poca visibilidad."],
      ["Automatización", "Conectamos el flujo de trabajo.", "Diseñamos automatizaciones que ejecutan tareas repetitivas, notifican, registran y sincronizan información."],
      ["Inteligencia", "La IA agrega contexto a cada decisión.", "Agentes, análisis inteligente y procesamiento en tiempo real convierten datos en acciones útiles."],
      ["Transformación", "El negocio opera más rápido y mejor.", "El resultado es una operación más clara, escalable y preparada para crecer sin perder control."],
    ],
  },
  future: {
    eyebrow: "Futuro de los negocios digitales",
    title: "El futuro pertenece a los negocios inteligentes.",
    copy:
      "Las empresas que crecen con claridad no solo usan software: diseñan sistemas que aprenden, automatizan, informan y se adaptan al ritmo del mercado.",
    signals: ["IA", "automatización", "escalabilidad", "sistemas inteligentes", "transformación digital", "experiencia del cliente", "eficiencia operativa", "pensamiento de producto"],
    cards: [
      ["Operar mejor", "Menos trabajo manual, menos puntos ciegos y decisiones más rápidas."],
      ["Escalar limpio", "Sistemas preparados para crecer sin multiplicar caos operativo."],
      ["Servir mejor", "Experiencias digitales precisas, inmediatas y confiables."],
    ],
  },
  portfolio: {
    eyebrow: "Showcase inmersivo",
    title: "Categorías de proyectos presentadas como lanzamientos de producto.",
    button: "Construir el tuyo",
    launch: "Concepto de lanzamiento",
    items: [
      ["Sistemas logísticos", "Torres de control para operaciones que se mueven todos los días.", "Despacho, seguimiento, incidencias, documentación y visibilidad ejecutiva en una sola plataforma."],
      ["Dashboards empresariales", "Salas de decisión para equipos que necesitan claridad.", "Indicadores, alertas y datos accionables para dirección, ventas, operaciones y administración."],
      ["Ecosistemas de WhatsApp", "Flujos conversacionales que venden, atienden y dan seguimiento.", "Automatizaciones para reservas, clientes, recordatorios, pagos y soporte operativo."],
    ],
  },
  process: {
    eyebrow: "Proceso interactivo",
    title: "Un recorrido premium desde la idea hasta un sistema inteligente.",
    copy:
      "Nuestro proceso evita soluciones improvisadas. Cada paso reduce incertidumbre y acerca el proyecto a impacto operativo real.",
    steps: [
      ["Descubrimiento", "Entendemos operación, clientes, restricciones y oportunidades reales."],
      ["Estrategia", "Priorizamos impacto, riesgos y una ruta clara de producto."],
      ["Diseño", "Creamos experiencias limpias para que el sistema sea fácil de adoptar."],
      ["Desarrollo", "Construimos la plataforma con una base sólida y escalable."],
      ["Automatización", "Conectamos procesos, datos, mensajes y tareas repetitivas."],
      ["Despliegue", "Lanzamos con acompañamiento, ajustes y medición inicial."],
      ["Optimización", "Mejoramos el sistema con datos, feedback y nuevas oportunidades."],
    ],
  },
  cta: {
    title: "¿Listo para transformar tu negocio?",
    copy: "Sistemas a medida. Automatización inteligente. Impacto real.",
  },
  footer: {
    tagline: "Sistemas inteligentes que transforman negocios.",
  },
  legal: {
    privacyTitle: "Política de Privacidad",
    termsTitle: "Términos y Condiciones",
    privacy: [
      ["1. Información que recopilamos", "Recopilamos información cuando nos contactas por formularios, WhatsApp, email o cuando utilizas nuestros servicios. Puede incluir nombre, correo, teléfono, información de empresa/proyecto e información técnica de uso."],
      ["2. Cómo utilizamos tu información", "Usamos la información para prestar y mejorar servicios, comunicarnos contigo, procesar pagos, enviar actualizaciones importantes y cumplir obligaciones legales."],
      ["3. Procesamiento de pagos", "Trabajamos con proveedores de pago seguros. No almacenamos información de tarjetas en nuestros servidores."],
      ["4. Compartir información", "No vendemos ni alquilamos información personal. Solo la compartimos con consentimiento, por obligación legal, con proveedores necesarios o para proteger derechos y seguridad."],
      ["5. Seguridad de datos", "Implementamos medidas técnicas y organizativas para proteger tu información contra acceso no autorizado, alteración o divulgación."],
      ["6. Tus derechos", "Puedes solicitar acceso, rectificación, eliminación, oposición al procesamiento y portabilidad de tus datos."],
      ["7. Retención de datos", "Conservamos información durante el tiempo necesario para cumplir los propósitos descritos o lo requerido por ley."],
      ["8. Cookies", "Podemos usar cookies y tecnologías similares para mejorar la experiencia, analizar tráfico y personalizar contenido."],
      ["9. Cambios a esta política", "Podemos actualizar esta política ocasionalmente y publicar la versión vigente en el sitio web."],
      ["10. Contacto", "Si tienes preguntas sobre esta política, contáctanos en:"],
    ],
    terms: [
      ["1. Aceptación de los términos", "Al acceder y utilizar los servicios de JARB'S Solutions, aceptas estos Términos y Condiciones."],
      ["2. Servicios", "Prestamos desarrollo de software, aplicaciones web/móviles, sistemas de gestión, automatización, IA, integraciones y consultoría tecnológica."],
      ["3. Contratación", "Los proyectos inician con una consulta donde definimos alcance, cronograma y presupuesto. Cada proyecto puede formalizarse con un contrato específico."],
      ["4. Modelos de pago", "Podemos trabajar por proyecto fijo, comisión, SaaS/uso o modelos híbridos adaptados a cada negocio."],
      ["5. Pagos y facturación", "Los pagos se procesan mediante plataformas seguras. Los términos específicos se establecen en el contrato del proyecto."],
      ["6. Propiedad intelectual", "Una vez completado el pago total, el cliente obtiene derechos de uso del software desarrollado según el acuerdo correspondiente."],
      ["7. Garantías y soporte", "Ofrecemos garantía contra defectos de programación por un periodo acordado y soporte bajo términos separados."],
      ["8. Confidencialidad", "Mantenemos confidencialidad sobre la información del cliente y podemos firmar NDA cuando sea requerido."],
      ["9. Limitación de responsabilidad", "Nuestra responsabilidad se limita al monto pagado por el servicio específico en cuestión, salvo obligación legal distinta."],
      ["10. Cancelación", "Cualquiera de las partes puede terminar el acuerdo bajo las condiciones definidas en el contrato específico."],
      ["11. Ley aplicable", "Estos términos se rigen por las leyes de México."],
      ["12. Modificaciones", "Podemos modificar estos términos y publicar la versión vigente en el sitio web."],
      ["13. Contacto", "Para preguntas sobre estos términos, contáctanos en:"],
    ],
  },
};

const en: typeof es = {
  common: {
    startProject: "Start a project",
    exploreSolutions: "Explore solutions",
    whatsapp: "WhatsApp",
    email: "Email",
    back: "Back",
    contact: "Contact",
    social: "Social",
    privacy: "Privacy Policy",
    terms: "Terms and Conditions",
    copyright: "© 2026 JARB'S Solutions. All rights reserved.",
    updated: "Last updated",
  },
  language: { label: "Language", es: "ES", en: "EN" },
  hero: {
    headline: "Software that transforms businesses.",
    subtext:
      "We create intelligent systems, AI automations and digital experiences that help companies operate faster, smarter and better.",
    scroll: "Scroll",
    modalTitle: "Schedule your meeting",
    modalCopy: "Contact us to discuss your project and how we can help.",
    cards: [
      ["Automation", "Workflows that remove repetitive work."],
      ["AI systems", "Agents designed for real operations."],
      ["UX engineering", "Interfaces built for speed and clarity."],
    ],
  },
  story: {
    label: "Immersive brand story",
    metrics: [
      ["Processes", "automated"],
      ["Businesses", "transformed"],
      ["Hours", "optimized"],
      ["Workflows", "deployed"],
    ],
    scenes: [
      { eyebrow: "Signal", title: "Every business has invisible motion.", copy: "Processes, customers, data and decisions move at the same time. Our job is to turn that movement into a clear system." },
      { eyebrow: "Intelligence", title: "We build systems that think.", copy: "We design digital architecture so operations can respond, analyze and act with more precision." },
      { eyebrow: "Automation", title: "Workflows stop depending on manual effort.", copy: "We connect tasks, teams and tools to reduce friction and free valuable hours." },
      { eyebrow: "Clarity", title: "Leaders see what matters.", copy: "Dashboards and internal platforms turn scattered data into faster, measurable decisions." },
      { eyebrow: "Experience", title: "Customers receive faster answers.", copy: "We create conversational ecosystems for service, booking, follow-up and support with continuous availability." },
      { eyebrow: "Scale", title: "The operation becomes a living system.", copy: "The company can grow without multiplying errors, rework or dependence on improvised processes." },
      { eyebrow: "Human centered AI", title: "Technology designed around people.", copy: "Artificial intelligence works when it improves the experience of the people who operate, buy and decide." },
      { eyebrow: "Future", title: "Digital experiences engineered for impact.", copy: "JARB'S SOLUTIONS is a small, agile and precise digital laboratory: software, AI and UX in service of real outcomes." },
    ],
  },
  services: {
    eyebrow: "What we help businesses achieve",
    title: "Outcomes clients can feel inside their operation.",
    copy:
      "We do not sell programming languages. We build systems that reduce manual work, improve customer experience and make the invisible measurable.",
    outcomes: [
      ["Intelligent workflow systems", "We turn scattered processes into measurable, connected workflows that are easy to operate."],
      ["AI-powered customer experiences", "Sales, service and support with intelligent responses, context and continuous availability."],
      ["Business process optimization", "We detect bottlenecks and build tools that help teams operate with less friction."],
      ["Custom internal platforms", "Private systems to manage sales, inventory, bookings, operations or customers."],
      ["Smart dashboards", "We visualize key indicators so leadership can decide quickly and with evidence."],
      ["WhatsApp automation ecosystems", "Conversational flows for bookings, follow-up, payments and support."],
      ["Operational digitalization", "We replace sheets, scattered messages and manual tasks with clear, scalable systems."],
      ["Scalable growth infrastructure", "We prepare processes and digital products to grow without duplicating operational complexity."],
    ],
  },
  ai: {
    eyebrow: "Cinematic AI Experience",
    title: "Artificial intelligence integrated into real business.",
    copy:
      "We create agents, automations and intelligent layers that live inside real company processes, not isolated demos.",
    nodes: ["AI agents", "Smart analysis", "Autonomous systems", "Real-time processing"],
    story: [
      ["Problem", "Teams lose time moving information by hand.", "Messages, spreadsheets and disconnected systems create errors, delays and low visibility."],
      ["Automation", "We connect the workflow.", "We design automations that execute repetitive tasks, notify, register and synchronize information."],
      ["Intelligence", "AI adds context to every decision.", "Agents, smart analysis and real-time processing turn data into useful actions."],
      ["Transformation", "The business operates faster and smarter.", "The result is a clearer, scalable operation prepared to grow without losing control."],
    ],
  },
  future: {
    eyebrow: "Future of digital businesses",
    title: "The future belongs to intelligent businesses.",
    copy:
      "Companies that grow with clarity do not just use software: they design systems that learn, automate, inform and adapt to the pace of the market.",
    signals: ["AI", "automation", "scalability", "intelligent systems", "digital transformation", "customer experience", "operational efficiency", "product thinking"],
    cards: [
      ["Operate smarter", "Less manual work, fewer blind spots and faster decisions."],
      ["Scale cleaner", "Systems prepared to grow without multiplying operational chaos."],
      ["Serve better", "Digital experiences that feel precise, immediate and trustworthy."],
    ],
  },
  portfolio: {
    eyebrow: "Immersive case study showcase",
    title: "Project categories presented like product launches.",
    button: "Build yours",
    launch: "Launch concept",
    items: [
      ["Logistics systems", "Control towers for operations that move every day.", "Dispatch, tracking, incidents, documentation and executive visibility in one platform."],
      ["Enterprise dashboards", "Decision rooms for teams that need clarity.", "Indicators, alerts and actionable data for leadership, sales, operations and administration."],
      ["WhatsApp ecosystems", "Conversation flows that sell, support and follow up.", "Conversational automations for bookings, customers, reminders, payments and operational support."],
    ],
  },
  process: {
    eyebrow: "Interactive process",
    title: "A premium product journey from idea to intelligent system.",
    copy:
      "Our process avoids improvised solutions. Each step reduces uncertainty and brings the project closer to real operational impact.",
    steps: [
      ["Discovery", "We understand operations, customers, constraints and real opportunities."],
      ["Strategy", "We prioritize impact, risks and a clear product path."],
      ["Design", "We create clean experiences so the system is easy to adopt."],
      ["Development", "We build the platform on a solid and scalable foundation."],
      ["Automation", "We connect processes, data, messages and repetitive tasks."],
      ["Deployment", "We launch with support, adjustments and initial measurement."],
      ["Optimization", "We improve the system with data, feedback and new opportunities."],
    ],
  },
  cta: {
    title: "Ready to transform your business?",
    copy: "Custom systems. Intelligent automation. Real impact.",
  },
  footer: { tagline: "Intelligent systems that transform businesses." },
  legal: {
    privacyTitle: "Privacy Policy",
    termsTitle: "Terms and Conditions",
    privacy: [
      ["1. Information we collect", "We collect information when you contact us through forms, WhatsApp, email or when you use our services. This may include name, email, phone number, company/project information and technical usage information."],
      ["2. How we use your information", "We use information to provide and improve services, communicate with you, process payments, send important updates and comply with legal obligations."],
      ["3. Payment processing", "We work with secure payment providers. We do not store credit card information on our servers."],
      ["4. Sharing information", "We do not sell or rent personal information. We only share it with consent, legal obligation, necessary providers or to protect rights and security."],
      ["5. Data security", "We implement technical and organizational measures to protect your information against unauthorized access, alteration or disclosure."],
      ["6. Your rights", "You may request access, correction, deletion, objection to processing and data portability."],
      ["7. Data retention", "We retain information for as long as necessary to fulfill the purposes described or as required by law."],
      ["8. Cookies", "We may use cookies and similar technologies to improve the experience, analyze traffic and personalize content."],
      ["9. Changes to this policy", "We may update this policy occasionally and publish the current version on the website."],
      ["10. Contact", "If you have questions about this policy, contact us at:"],
    ],
    terms: [
      ["1. Acceptance of terms", "By accessing and using JARB'S Solutions services, you agree to these Terms and Conditions."],
      ["2. Services", "We provide software development, web/mobile applications, management systems, automation, AI, integrations and technology consulting."],
      ["3. Contracting", "Projects begin with a consultation where we define scope, timeline and budget. Each project may be formalized with a specific contract."],
      ["4. Payment models", "We may work with fixed projects, commission, SaaS/usage or hybrid models adapted to each business."],
      ["5. Payments and billing", "Payments are processed through secure platforms. Specific terms are defined in the project contract."],
      ["6. Intellectual property", "Once full payment is completed, the client obtains usage rights to the developed software according to the agreement."],
      ["7. Warranties and support", "We provide warranty against programming defects for an agreed period and support under separate terms."],
      ["8. Confidentiality", "We keep client and project information confidential and may sign NDAs when required."],
      ["9. Limitation of liability", "Our liability is limited to the amount paid for the specific service in question, unless otherwise required by law."],
      ["10. Cancellation", "Either party may terminate the agreement under the conditions defined in the specific contract."],
      ["11. Applicable law", "These terms are governed by the laws of Mexico."],
      ["12. Modifications", "We may modify these terms and publish the current version on the website."],
      ["13. Contact", "For questions about these terms, contact us at:"],
    ],
  },
};

const translations = { es, en };

interface I18nContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: typeof es;
}

const I18nContext = createContext<I18nContextValue | null>(null);

const getInitialLanguage = (): Language => {
  if (typeof window === "undefined") return "es";
  const stored = window.localStorage.getItem(storageKey);
  return stored === "en" || stored === "es" ? stored : "es";
};

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  const setLanguage = (nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    window.localStorage.setItem(storageKey, nextLanguage);
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === "es"
        ? "JARB'S Solutions | Software e IA para negocios"
        : "JARB'S Solutions | Software and AI for business";
  }, [language]);

  const value = useMemo(
    () => ({ language, setLanguage, t: translations[language] }),
    [language],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used inside I18nProvider");
  }
  return context;
};
