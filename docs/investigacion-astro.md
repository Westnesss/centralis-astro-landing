# Investigación Técnica: Astro Framework

**Proyecto:** Centralis — Landing Page Institucional  
**Universidad:** Universidad Central del Ecuador (UCE) — Facultad de Ingeniería y Ciencias Aplicadas (FICA)  
**Carrera:** Ingeniería en Sistemas de Información  
**Asignatura:** Programación WEB (7.º semestre)  
**Docente:** Ing. Juan Pablo Guevara, MSc.  
**Responsable de documentación:** Mateo Males (`docs/mateo-report`)  

---

## 4.1 ¿Qué es Astro Framework?

### Definición y origen
**Astro** es un *framework* web moderno orientado al contenido (*content-driven*), diseñado para construir sitios web rápidos y optimizados mediante el envío mínimo de JavaScript al navegador. Su primera versión estable fue lanzada en 2022 por **Fred K. Schott** y el equipo de **The Astro Technology Company**, naciendo como una alternativa frente a la creciente sobrecarga de JavaScript en el cliente que presentaban los *frameworks* tradicionales de tipo *Single Page Application* (SPA).

Su filosofía central se resume en **"Zero JS by default"** (cero JavaScript por defecto): Astro renderiza los componentes a HTML y CSS estático en tiempo de compilación (o en el servidor) y elimina cualquier JavaScript de ejecución innecesario en el navegador del usuario final.

### Características principales
- **Arquitectura de islas (*Islands Architecture*):** Aísla los componentes interactivos dentro de una página mayoritariamente estática.
- **Agnóstico respecto a librerías de UI:** Permite combinar componentes de React, Vue, Svelte, Preact, SolidJS, Lit y Alpine.js dentro del mismo proyecto.
- **Enfoque *server-first*:** Prioriza el renderizado en servidor o en *build time* (SSG/SSR) para mejorar métricas de rendimiento como *First Contentful Paint* (FCP) y *Largest Contentful Paint* (LCP).
- **Optimización integrada:** Soporte nativo para TypeScript, Markdown/MDX, *Content Collections*, optimización de imágenes (`astro:assets`) y CSS con alcance local (*scoped CSS*).
- **Enrutamiento basado en archivos:** Cada archivo dentro de `src/pages/` se convierte automáticamente en una ruta URL.

### Ventajas y desventajas

| Ventajas | Desventajas |
| :--- | :--- |
| Excelente rendimiento de carga inicial y puntuaciones altas en Google Lighthouse. | No es la opción más idónea para aplicaciones altamente dinámicas tipo *dashboard* en tiempo real puro (como un editor colaborativo tipo Figma). |
| Flexibilidad para integrar múltiples *frameworks* de UI según la necesidad. | Curva de aprendizaje inicial para comprender la separación entre *frontmatter* (servidor) y directivas de cliente (`client:*`). |
| Menor consumo de batería, memoria y ancho de banda en dispositivos móviles. | Ecosistema de plugins y librerías propias más joven en comparación con Next.js. |
| Curva de adopción rápida para desarrolladores con experiencia en HTML, CSS y JS/TS. | El estado global entre islas de distintos *frameworks* requiere soluciones adicionales (por ejemplo, Nano Stores). |

### Tipos de aplicaciones y casos de uso
Astro está especialmente indicado para:
- *Landing pages* corporativas, académicas o de producto (como la página de presentación de **Centralis**).
- Documentación técnica, portales educativos y wikis.
- Blogs, revistas digitales y portales de noticias.
- Portafolios personales y catálogos de comercio electrónico (*e-commerce*).
- Sitios de marketing donde el SEO y los *Core Web Vitals* son críticos.

### Comparativa frente a Next.js, Nuxt y SvelteKit

| Criterio | Astro | Next.js | Nuxt | SvelteKit |
| :--- | :--- | :--- | :--- | :--- |
| **Enfoque principal** | Sitios orientados a contenido y *landing pages*. | Aplicaciones web full-stack y SPAs empresariales. | Aplicaciones full-stack basadas en Vue. | Aplicaciones web rápidas basadas en Svelte. |
| **Framework de UI** | Agnóstico (React, Vue, Svelte, Solid, etc.). | Exclusivamente React. | Exclusivamente Vue. | Exclusivamente Svelte. |
| **JS enviado por defecto** | Mínimo / 0 KB (solo islas hidratadas). | Moderado a alto (runtime de React). | Moderado (runtime de Vue). | Bajo a moderado (runtime compilado de Svelte). |
| **Arquitectura de hidratación** | Parcial y selectiva (*Islands*). | Completa o por *React Server Components* (RSC). | Completa (con soporte experimental de islas). | Completa por ruta. |
| **Mejor escenario** | Blogs, documentación, marketing, portales rápidos. | SaaS complejos, paneles interactivos, plataformas masivas. | SaaS y portales dentro del ecosistema Vue. | Apps interactivas con código compacto y reactividad nativa. |

---

## 4.2 ¿Cómo funciona Astro?

### Arquitectura general
Astro opera bajo un modelo **Multi-Page Application (MPA)** potenciado por renderizado en servidor o generación estática. A diferencia de una SPA tradicional que descarga un paquete monolítico de JavaScript y construye el DOM en el navegador, Astro ejecuta el código del bloque *frontmatter* (`---`) exclusivamente en el servidor o durante la fase de compilación, entregando HTML puro y CSS optimizado.

### Arquitectura de islas (*Islands Architecture*)
Una **"isla"** es un componente interactivo de UI (por ejemplo, un componente de React como `QuotaCalculator.tsx` en Centralis) incrustado dentro de una página HTML estática. Cada isla se hidrata de forma independiente en paralelo, sin bloquear el renderizado ni la interactividad del resto de la página.

### Hidratación parcial y selectiva
La hidratación es el proceso mediante el cual el navegador adjunta JavaScript y manejadores de eventos a un HTML previamente renderizado. Astro implementa **hidratación parcial/selectiva** mediante *Client Directives*:
- `client:load`: Hidrata la isla inmediatamente al cargar la página.
- `client:idle`: Hidrata cuando el hilo principal del navegador está libre.
- `client:visible`: Hidrata únicamente cuando el componente entra en el *viewport* del usuario (utilizado en Centralis para optimizar la carga de la calculadora interactiva).
- `client:media`: Hidrata solo si se cumple una consulta de medios CSS (*media query*).
- `client:only`: Omite el renderizado en servidor y ejecuta el componente exclusivamente en el navegador.

### Modos de renderizado: SSG y SSR
- **SSG (*Static Site Generation*):** Es el modo por defecto. Astro genera todas las páginas HTML en tiempo de compilación (`npm run build`), listas para servirse desde una CDN con latencia mínima.
- **SSR (*Server-Side Rendering*):** Permite generar páginas bajo demanda en cada petición HTTP mediante un adaptador oficial (`@astrojs/vercel`, `@astrojs/node`, `@astrojs/netlify`, etc.).
- **Modo híbrido / *Server Islands*:** Permite combinar páginas mayoritariamente estáticas con rutas o fragmentos puntuales renderizados dinámicamente en el servidor.

### Optimización de JavaScript y rendimiento
- **Eliminación automática de código muerto (*Tree-shaking*):** Solo se empaqueta el JS estrictamente utilizado por cada isla.
- **Carga diferida (*Lazy loading*):** Componentes fuera de la vista inicial no descargan su JS hasta que el usuario hace *scroll* hacia ellos.
- **Optimización de estilos y fuentes:** Agrupación y minificación automática mediante **Vite**.
- **Optimización de activos:** El componente `<Image />` de `astro:assets` convierte, redimensiona y aplica carga diferida a imágenes para evitar *Cumulative Layout Shift* (CLS).

### Integración con múltiples frameworks
A través de integraciones oficiales como `@astrojs/react`, `@astrojs/vue`, `@astrojs/svelte`, `@astrojs/preact` y `@astrojs/solid-js`, un equipo puede reutilizar componentes existentes o elegir la librería más adecuada para cada módulo interactivo. En **Centralis**, se integra **React 19** (`@astrojs/react`) únicamente para las islas interactivas, manteniendo el resto de secciones como componentes nativos `.astro` de cero JavaScript.

---

## 4.3 ¿Cómo implementar Astro?

### Prerrequisitos
- **Node.js** (versión LTS v18.17.1+, v20.3.0+ o v22+ recomendada).
- Gestor de paquetes: **npm**, **pnpm** o **yarn**.
- Editor de código (Visual Studio Code con la extensión oficial *Astro*).
- **Git** y cuenta en GitHub para control de versiones y despliegue continuo.

### Instalación y creación de un proyecto
Para inicializar un proyecto desde cero se utiliza el asistente interactivo de la CLI oficial:

```bash
npm create astro@latest
```

---

## 4.4 Conceptos clave de Astro

La siguiente tabla resume los 16 conceptos fundamentales de Astro, incluyendo su definición, propósito dentro de una aplicación web y un ejemplo práctico de código.

| # | Concepto | Definición | Propósito | Ejemplo práctico |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Astro Components** | Bloques de interfaz reutilizables con extensión `.astro` que combinan script de servidor y plantilla HTML. | Construir secciones estáticas que envían **0 KB de JavaScript** al cliente por defecto. | `---`<br>`const title = "Centralis";`<br>`---`<br>`<section><h1>{title}</h1></section>` |
| **2** | **Frontmatter** | Sección de código TypeScript/JavaScript encerrada entre triples guiones (`---`) al inicio de un archivo `.astro`. | Ejecutar lógica, importaciones y obtención de datos exclusivamente en el servidor o en *build time*. | `---`<br>`import Header from './Header.astro';`<br>`const year = 2026;`<br>`---` |
| **3** | **Props** | Parámetros de entrada que se pasan a un componente Astro mediante atributos HTML y se leen desde `Astro.props`. | Hacer componentes reutilizables y tipables con distintos datos. | `---`<br>`interface Props { title: string; }`<br>`const { title } = Astro.props;`<br>`---`<br>`<h3>{title}</h3>` |
| **4** | **Slots** | Marcadores de posición (`<slot />`) dentro de un componente que permiten inyectar contenido hijo externo. | Componer tarjetas, contenedores y *layouts* flexibles reutilizables. | `<article class="card">`<br>`  <slot />`<br>`</article>` |
| **5** | **Layouts** | Componentes `.astro` especiales que definen la estructura HTML global compartida (`<html>`, `<head>`, `<body>`). | Evitar duplicar metadatos, estilos globales y estructura base en cada página. | `<html><head><title>{title}</title></head>`<br>`<body><slot /></body></html>` |
| **6** | **Pages** | Archivos ubicados en `src/pages/` (`.astro`, `.md`, `.mdx` o `.ts`) que representan una ruta accesible por URL. | Definir las vistas y *endpoints* principales del sitio web. | `src/pages/index.astro` → `/` |
| **7** | **Routing** | Sistema de enrutamiento basado en archivos (*file-based routing*), estático o dinámico mediante corchetes `[param]`. | Mapear automáticamente la estructura de carpetas a URLs sin configuración extra. | `src/pages/docs/[slug].astro` → `/docs/intro` |
| **8** | **Islands Architecture** | Patrón de diseño donde componentes interactivos se renderizan de forma aislada dentro de una página HTML estática. | Reducir el JavaScript enviado al navegador y acelerar la carga inicial. | `<QuotaCalculator client:visible />` |
| **9** | **Client Directives** | Atributos especiales (`client:*`) que indican **cuándo** y **cómo** debe hidratarse una isla en el navegador. | Controlar la hidratación parcial/selectiva para optimizar rendimiento. | `client:load`, `client:idle`, `client:visible`, `client:media="(max-width: 768px)"` |
| **10** | **Content Collections** | API integrada para organizar, tipar y validar contenido estructurado (Markdown, MDX, JSON, YAML) con esquemas **Zod**. | Garantizar consistencia de metadatos y autocompletado en blogs o documentación. | `const docs = defineCollection({ schema: z.object({ title: z.string() }) });` |
| **11** | **Markdown & MDX** | Soporte nativo para escribir contenido en Markdown y MDX (Markdown con componentes interactivos embebidos). | Facilitar la creación de documentación técnica, artículos y páginas informativas. | `---`<br>`title: Guía Centralis`<br>`---`<br>`# Bienvenido a **Centralis**` |
| **12** | **Styling** | Sistema de estilos con soporte para CSS con alcance local (*scoped* por defecto), CSS global, Sass y Tailwind CSS. | Mantener estilos encapsulados sin colisiones y compatibles con Tailwind CSS v4. | `@import "tailwindcss";` en `src/styles/global.css` |
| **13** | **Integrations** | Paquetes oficiales y de terceros (`@astrojs/*`) que extienden Astro con *frameworks* UI, adaptadores SSR o sitemaps. | Integrar fácilmente React, Vue, Svelte, Tailwind o despliegue en Vercel/Netlify. | `integrations: [react()]` en `astro.config.mjs` |
| **14** | **Assets** | Sistema de gestión y optimización de imágenes mediante `astro:assets` y el componente `<Image />`. | Redimensionar, comprimir y aplicar carga diferida automática para mejorar el LCP/CLS. | `import { Image } from 'astro:assets';`<br>`<Image src={demoImg} alt="Centralis UI" />` |
| **15** | **SEO** | Prácticas y etiquetas meta (`<title>`, `description`, Open Graph, URL canónica y *sitemap*) gestionadas desde el *layout*. | Mejorar el posicionamiento en buscadores y la vista previa al compartir enlaces. | `<meta property="og:title" content="Centralis" />` |
| **16** | **Deployment** | Proceso de compilación (`npm run build`) y publicación de la salida estática (`dist/`) o SSR en plataformas PaaS/CDN. | Publicar el sitio en producción con CI/CD automático ante cada *Pull Request* o *merge*. | Conexión de GitHub → **Vercel** (`https://centralis-astro-landing.vercel.app/`) |

---

## Referencias (APA 7.ª edición)

- Astro Technology Company. (2026). *Astro documentation: Concepts, Islands Architecture, and Deployment*. https://docs.astro.build/
- Astro Technology Company. (2026). *Integrations guide (`@astrojs/react` & adapters)*. https://docs.astro.build/en/guides/integrations-guide/
- Tailwind Labs. (2026). *Install Tailwind CSS with Astro (v4)*. https://tailwindcss.com/docs/installation/framework-guides/astro
- Vercel Inc. (2026). *Deploy an Astro site on Vercel*. https://vercel.com/docs/frameworks/astro

