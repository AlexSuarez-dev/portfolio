import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { OJO_PATH, OJO_VIEWBOX } from "@/components/ui/ojo-path";
import { profile } from "@/content/profile";
import { defaultLocale, hasLocale } from "@/i18n/config";

// Imagen que aparece al compartir el enlace (LinkedIn, WhatsApp, X...).
// Es una portada de la marca: fondo noche, firma, nombre en Syne Mono y el
// logo oficial en su visor. Se genera sola en el build, una por idioma.
export const alt = `${profile.name} · Portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const C = { fondo: "#101114", tinta: "#ECE6DA", parrafo: "#CFC8BB", suave: "#8D8A85", carmesi: "#CB3E38" };

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = hasLocale(raw) ? raw : defaultLocale;

  const [syneMono, jetbrains, logo] = await Promise.all([
    readFile(join(process.cwd(), "src/fonts/SyneMono-Regular.ttf")),
    readFile(join(process.cwd(), "src/fonts/JetBrainsMono-Bold.ttf")),
    readFile(join(process.cwd(), "public/brand/logo-oficial-dragon.png")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const corner = { position: "absolute" as const, width: 64, height: 64, borderColor: C.carmesi, borderStyle: "solid" as const };

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: C.fondo, color: C.tinta, padding: "64px", fontFamily: "Syne Mono" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, paddingRight: 48 }}>
          {/* Firma horizontal: ojo + ALEX MS */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg width="52" height="52" viewBox={OJO_VIEWBOX}>
              <path d={OJO_PATH} fill={C.carmesi} fillRule="evenodd" />
            </svg>
            <span style={{ fontSize: 34 }}>ALEX MS</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 76, lineHeight: 1.02 }}>{profile.name}</div>
            <div style={{ display: "flex", width: 120, height: 4, background: C.carmesi, marginTop: 28 }} />
            <div style={{ marginTop: 28, fontSize: 28, lineHeight: 1.3, color: C.parrafo }}>{profile.headline[lang]}</div>
          </div>
          <div style={{ fontFamily: "JetBrains Mono", fontSize: 22, color: C.suave, letterSpacing: -0.4 }}>
            {profile.siteUrl.replace(/^https?:\/\//, "")}
          </div>
        </div>

        {/* Logo oficial dentro del visor (cuatro esquinas carmesí). */}
        <div style={{ position: "relative", display: "flex", width: 502, height: 502, padding: 20, alignSelf: "center" }}>
          <div style={{ ...corner, top: 0, left: 0, borderTopWidth: 3, borderLeftWidth: 3, borderRightWidth: 0, borderBottomWidth: 0 }} />
          <div style={{ ...corner, top: 0, right: 0, borderTopWidth: 3, borderRightWidth: 3, borderLeftWidth: 0, borderBottomWidth: 0 }} />
          <div style={{ ...corner, bottom: 0, left: 0, borderBottomWidth: 3, borderLeftWidth: 3, borderTopWidth: 0, borderRightWidth: 0 }} />
          <div style={{ ...corner, bottom: 0, right: 0, borderBottomWidth: 3, borderRightWidth: 3, borderTopWidth: 0, borderLeftWidth: 0 }} />
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse no admite next/image */}
          <img src={logoSrc} width={462} height={462} alt="" />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Syne Mono", data: syneMono, weight: 400, style: "normal" },
        { name: "JetBrains Mono", data: jetbrains, weight: 700, style: "normal" },
      ],
    },
  );
}
