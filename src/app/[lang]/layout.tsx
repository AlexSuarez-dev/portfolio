import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Syne_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/sections/Contact";
import { Header } from "@/components/sections/Header";
import { Analytics } from "@vercel/analytics/next";
import { BarraLava } from "@/components/ui/BarraLava";
import { FeedbackWidget } from "@/components/ui/FeedbackWidget";
import { Providers } from "@/components/ui/Providers";
import { profile } from "@/content/profile";
import { defaultLocale, hasLocale, locales, ogLocales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import "../globals.css";

// Tipografías de la marca. next/font las descarga en el build y las sirve
// desde el propio dominio (sin peticiones a Google al visitar la web).
const syneMono = Syne_Mono({ weight: "400", subsets: ["latin"], variable: "--font-syne-mono" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

// Genera /es, /ca y /en como páginas estáticas en el build.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// SEO: título, descripción, Open Graph y versiones en otros idiomas (hreflang).
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getDictionary(lang);

  return {
    metadataBase: new URL(profile.siteUrl),
    title: meta.title,
    description: meta.description,
    authors: [{ name: profile.name, url: profile.siteUrl }],
    alternates: {
      canonical: `/${lang}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}`])),
        "x-default": `/${defaultLocale}`,
      },
    },
    openGraph: {
      type: "profile",
      url: `/${lang}`,
      siteName: profile.name,
      title: meta.title,
      description: meta.description,
      locale: ogLocales[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocales[l]),
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
  };
}

// Color de la barra del navegador en móvil: noche (el tema por defecto de la marca).
export const viewport: Viewport = {
  themeColor: "#101114",
};

// Se ejecuta antes de pintar para que no parpadee el tema:
// el guardado o, por defecto, el oscuro (noche).
const headScript = `(function(){try{var t=localStorage.getItem("theme");document.documentElement.setAttribute("data-theme",t==="light"?"light":"dark")}catch(e){}})()`;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <html
      lang={lang}
      data-theme="dark"
      suppressHydrationWarning
      className={`${syneMono.variable} ${bricolage.variable} ${jetbrains.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
        {/* Sin JavaScript, el contenido que aparece al hacer scroll se ve igual. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}[data-visto] .escama-llena{fill-opacity:1!important}.forja{--forja:108%!important}.tarjeta[data-pila]{transform:none!important;opacity:1!important;filter:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-svh overflow-x-hidden">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-tinta focus:px-4 focus:py-2 focus:text-fondo"
        >
          {dict.nav.skip}
        </a>
        <Providers>
          <Header lang={lang} dict={dict} />
          <BarraLava />
          <main id="main">{children}</main>
          <Footer dict={dict} />
          <FeedbackWidget lang={lang} labels={dict.feedback} />
          <Analytics />
        </Providers>
      </body>
    </html>
  );
}
