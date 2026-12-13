# Portfolio · Alejandro Manzanares

Web personal / CV online. Next.js 16 + TypeScript + Tailwind CSS 4 + Motion, en tres idiomas (ES · CA · EN) con tema oscuro (por defecto) y claro.

Diseño: la marca personal **ALEX MS · Dragón** (repo `marca-dragon`). Noche y hueso, Syne Mono "engordada" para títulos, Bricolage Grotesque para texto, JetBrains Mono para todas las cifras, esquinas rectas y un solo pilar de acento por bloque. Los proyectos se ven con **sus propios colores** dentro de esa estructura: la marca hace de paraguas.

## Arrancar en local

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # comprueba que todo compila antes de subir cambios
```

## Editar el contenido (sin tocar componentes)

Todo lo que ves en la web sale de `src/content/`:

| Archivo | Qué contiene |
|---|---|
| `src/content/profile.ts` | Nombre, email, GitHub, LinkedIn, CV, foto, textos del inicio y de "Sobre mí", experiencia, formación, URL de la web |
| `src/content/projects.ts` | Proyectos. El destacado (NutriApp) lleva sus pantallas, datos de la demo animada, puntos clave, arquitectura y su paleta propia (`theme`) |
| `src/content/skills.ts` | Tecnologías agrupadas (con logo) y conceptos |
| `src/content/tech.ts` | Catálogo de tecnologías: nombre visible de cada una |
| `src/content/personal.ts` | Hábitos y hobbies (con sus fotos) |
| `src/i18n/dictionaries/*.json` | Textos de la interfaz: menú, botones, diálogo de opinión |

Cada texto va en los tres idiomas: `{ es: "...", ca: "...", en: "..." }`.

Un campo vacío (`""`) se oculta en la web, así nunca hay botones que lleven a nada (por ejemplo, el botón de CV aparece solo cuando `cv` tiene ruta).

## Pendiente (busca `TODO` en `src/content/`)

- **CV:** guarda el PDF en `public/cv/` y pon la ruta en `profile.ts` → `cv`.
- **LinkedIn:** URL en `profile.ts` → `linkedin`.
- **Capturas de NutriApp:** las dos pantallas laterales (registro y chat) en `public/images/projects/` y su ruta en `projects.ts` → `screens[].image.src` (vertical, como la captura del móvil). La del centro no es una foto: es la pantalla de inicio recreada y animada con los datos de `appDemo`.
- **Fotos:** guárdalas en `public/images/...` y pon la ruta en el campo `photo` / `image.src` correspondiente. Mientras falten, se ve un hueco rayado con el texto "foto pendiente".
  - `profile.ts` → `photo` (retrato, vertical 4:5)
  - `personal.ts` → gym (4:3), moto y airsoft (16:9)
- **Proyecto de turismo:** nombre real y, si es público, enlace al repo (`repo`).
- **Dominio:** cuando lo tengas, cambia `siteUrl` en `profile.ts`.
- **Opiniones:** configura las variables de Resend (abajo) para recibirlas por email.

Recomendado para fotos: JPG o WebP de ~1600 px de ancho como máximo. Next.js las optimiza solo.

## Diálogo "¿Te está gustando la web?"

Al llegar a la sección de contacto aparece un aviso abajo a la derecha (una vez por sesión; se puede cerrar). También se abre desde el enlace del pie de página. Las respuestas se envían a `src/app/api/feedback/route.ts`, que te las manda por email con [Resend](https://resend.com).

En Vercel → Settings → Environment Variables (o en `.env.local` para probar en local; mira `.env.example`):

| Variable | Valor |
|---|---|
| `RESEND_API_KEY` | Clave de la API de Resend |
| `FEEDBACK_TO_EMAIL` | Dónde quieres recibir las opiniones |
| `FEEDBACK_FROM_EMAIL` | Opcional. Remitente verificado en Resend (por defecto `Portfolio <onboarding@resend.dev>`, que solo envía a tu propio email de Resend) |

Sin estas variables, el diálogo funciona pero al enviar muestra un error y la opinión solo queda en el log del servidor.

Protección contra spam: campo trampa invisible, tiempo mínimo rellenando, solo desde la propia web y un máximo de 5 envíos por IP cada 10 minutos.

## Diseño: dónde se cambia cada cosa

- **Marca:** colores en `src/app/globals.css` (noche y hueso). Pilares: **carmesí** `#CB3E38` (color maestro: cabeceras, cifras, líneas y escamas; nunca en texto pequeño, porque no llega al contraste AA), **blanco** (bloque de hábitos; en hueso cae a tinta) y **marino** (banda de hobbies). Nunca los tres en el mismo bloque.
- **Piezas de marca:** `src/components/ui/primitives.tsx`: escamas de progreso con el contador de sección (`01 / 05`), visor de foto (cuatro esquinas), cifra, líneas de acento, `<Nums>` (pone los números en JetBrains Mono) y botones rectos. La numeración de secciones está en `src/components/sections/order.ts`.
- **Logos de la marca:** `public/brand/` (logo oficial, dragón sobre oscuro y sobre claro, ojo). El ojo se usa en la cabecera, el pie y el favicon (`src/app/icon.svg`). Iconos de la marca en `src/components/ui/BrandIcon.tsx`.
- **Proyectos con sus colores (paraguas):** cada ficha lleva `data-project="slug"` y usa las variables `--p-*`. Si el proyecto tiene `theme` en `projects.ts` (paleta para noche y para hueso y, opcional, su logo), la ficha se pinta con sus colores; si no, usa los de la marca. La paleta de NutriApp sale de su sistema de diseño (`nutriapp/frontend/src/theme/tokens.ts`). Para otro proyecto, copia el bloque `theme` y cambia los colores (comprueba que `texto` y `texto2` tengan contraste AA sobre `fondo`).
- **Tipografías:** Syne Mono, Bricolage Grotesque y JetBrains Mono con `next/font/google` en `src/app/[lang]/layout.tsx` (se descargan en el build y se sirven desde la propia web). La imagen para compartir usa los TTF de `src/fonts/` (licencia OFL).
- **Logos de tecnologías:** `src/components/ui/TechIcon.tsx`, con los iconos de Simple Icons (`react-icons/si`) en un solo color. SQL Server, Oracle Cloud y Java Servlets no están en Simple Icons y llevan un icono genérico.
- **Movimiento:** el texto entra con fundido y una subida de 24 px (regla de la marca); nada parpadea. Curva `cubic-bezier(0.22, 1, 0.36, 1)`. Con "reducir movimiento" activado, todo se queda quieto.

## Estructura

```
src/
├── app/
│   ├── [lang]/            página, layout (SEO, fuentes) e imagen Open Graph por idioma
│   ├── api/feedback/      recibe las opiniones y las envía por email
│   ├── sitemap.ts, robots.ts, icon.svg
│   └── globals.css        colores de la marca y variables --p-* de los proyectos
├── components/
│   ├── sections/          Header, Hero, Projects, Skills, About, Hobbies, Contact (+ order.ts)
│   └── ui/                piezas de marca, foto, móvil animado de NutriApp, logos, opinión, tema, idioma
├── content/               ← tu contenido
├── fonts/                 TTF de la marca para la imagen Open Graph
├── i18n/                  idiomas y textos de interfaz
└── proxy.ts               redirige "/" al idioma del navegador
```

## Despliegue

Conectado a Vercel: cada `git push` a `main` publica la web automáticamente.
