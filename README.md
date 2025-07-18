# JARB's Solutions - Sitio Web Corporativo

[![Live Site](https://img.shields.io/badge/Live-jarbssolutions.com-blue)](https://jarbssolutions.com)
[![Built with React](https://img.shields.io/badge/Built%20with-React-61dafb)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8)](https://tailwindcss.com/)

Sitio web corporativo de JARB's Solutions - Empresa especializada en desarrollo de software personalizado y soluciones digitales innovadoras.

## 🚀 Características

- **React + TypeScript + Vite** - Stack moderno y performante
- **Tailwind CSS** - Framework de CSS utilitario
- **ShadCN UI** - Componentes de interfaz accesibles y customizables
- **GSAP** - Animaciones fluidas y profesionales
- **React Router** - Navegación del lado del cliente
- **Responsive Design** - Optimizado para todos los dispositivos
- **SEO Optimizado** - Meta tags y estructura semántica
- **Páginas Legales** - Términos y Condiciones, Política de Privacidad

## 🛠️ Tecnologías Utilizadas

- **Frontend**: React 18, TypeScript, Vite
- **Estilos**: Tailwind CSS, ShadCN UI
- **Animaciones**: GSAP, Framer Motion
- **Iconos**: Lucide React
- **Routing**: React Router DOM
- **Build**: Vite
- **Deployment**: Vercel

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── ui/               # Componentes ShadCN UI
│   ├── AboutSection.tsx  # Sección "Quiénes somos"
│   ├── CTASection.tsx    # Call to Action
│   ├── Footer.tsx        # Pie de página
│   ├── HeroSection.tsx   # Sección principal
│   ├── home.tsx          # Página principal
│   ├── IAAutomationSection.tsx # Automatización IA
│   ├── LegalLinks.tsx    # Enlaces legales
│   ├── PortfolioSection.tsx # Portafolio
│   ├── PricingSection.tsx # Planes de precios
│   ├── PrivacyPolicy.tsx # Política de privacidad
│   ├── ServicesSection.tsx # Servicios
│   ├── TechnologiesSection.tsx # Tecnologías
│   └── TermsOfService.tsx # Términos y condiciones
├── lib/
│   └── utils.ts          # Utilidades
├── stories/              # Storybook stories
└── types/
    └── supabase.ts       # Tipos de Supabase
```

## 🚀 Inicio Rápido

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/Brayan-chan/JARB-S.git
cd JARB-S
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Iniciar servidor de desarrollo**
```bash
npm run dev
```

4. **Abrir en el navegador**
```
http://localhost:5173
```

## 📝 Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Build sin errores de TypeScript
npm run build-no-errors

# Preview del build
npm run preview

# Linting
npm run lint

# Generar tipos de Supabase
npm run types:supabase
```

## 🌐 Rutas Disponibles

- `/` - Página principal
- `/politica-privacidad` - Política de Privacidad
- `/terminos-condiciones` - Términos y Condiciones

## 🎨 Personalización

### Colores y Tema
Los colores se configuran en `tailwind.config.js` y `src/index.css` usando CSS variables:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 0 0% 0%;
  --primary: 0 0% 0%;
  /* ... más variables */
}
```

### Componentes
Los componentes están construidos con ShadCN UI y son totalmente customizables. Configuración en `components.json`.

## 🔧 Configuración de Producción

### Variables de Entorno
Crear archivo `.env` (opcional):
```env
VITE_BASE_PATH=/
```

### Build de Producción
```bash
npm run build
```

Los archivos generados estarán en la carpeta `dist/`.

## 📱 Características del Sitio

### Secciones Principales
- **Hero**: Presentación principal con CTAs
- **Sobre Nosotros**: Información de la empresa
- **Servicios**: Tipos de soluciones desarrolladas
- **Automatización IA**: Soluciones de inteligencia artificial
- **Tecnologías**: Stack tecnológico dominado
- **Portafolio**: Proyectos (placeholder)
- **Precios**: Modelos de negocio flexibles
- **Contacto**: Información de contacto

### Funcionalidades
- ✅ Responsive design
- ✅ Animaciones suaves (GSAP)
- ✅ SEO optimizado
- ✅ Páginas legales completas
- ✅ Formularios de contacto
- ✅ Integración WhatsApp
- ✅ Links a redes sociales
- ✅ Performance optimizado

## 🔒 Cumplimiento Legal

El sitio incluye páginas legales requeridas para pasarelas de pago:
- **Política de Privacidad**: Manejo de datos personales
- **Términos y Condiciones**: Condiciones de servicio

## 📊 SEO y Analytics

- Meta tags optimizados
- Open Graph para redes sociales
- Google Analytics integrado
- Google Search Console verificado
- Sitemap automático

## 🚀 Deployment

### Vercel (Recomendado)
```bash
# Automático con Git push
git push origin main
```

### Otros Providers
```bash
npm run build
# Subir carpeta dist/ al hosting
```

## 🤝 Contribución

1. Fork del proyecto
2. Crear branch de feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push al branch (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📞 Contacto

**JARB's Solutions**
- 🌐 Website: [jarbssolutions.com](https://jarbssolutions.com)
- 📧 Email: jarbs.solutions@gmail.com
- 📱 WhatsApp: +52 981 243 8166
- 📘 Facebook: [JARB's Solutions](https://www.facebook.com/profile.php?id=61577346688381)

## 📄 Licencia

© 2025 JARB's Solutions. Todos los derechos reservados.

---

*Transformando ideas en soluciones digitales innovadoras* 🚀
