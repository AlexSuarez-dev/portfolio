import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import { tr, type Dictionary } from "@/i18n/dictionaries";
import { Circuito } from "../ui/Circuito";
import { Forja } from "../ui/Forja";
import { ArrowIcon, DownloadIcon, GitHubIcon } from "../ui/icons";
import { AccentLine, ButtonLink, Escama, Visor } from "../ui/primitives";

/**
 * Inicio. Tres bloques (máximo de la marca): texto, logo oficial en su visor
 * y datos rápidos. Todo se pinta visible desde el primer momento (sin Reveal)
 * para no retrasar la carga.
 */
export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const [role, place] = tr(profile.headline, lang).split(" · ");

  return (
    <section id="top" className="atm-carmesi relative overflow-hidden">
      <Circuito flip className="absolute right-0 bottom-0 hidden w-[520px] opacity-90 lg:block" />
      <div className="relative mx-auto grid w-full max-w-[1200px] items-center gap-14 px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-24 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16">
        <div className="flex flex-col items-start gap-7">
          <a
            href="#projects"
            className="inline-flex min-h-10 items-center gap-2.5 border border-linea bg-fondo px-3.5 font-mono text-sm text-tinta transition-colors hover:border-suave"
          >
            <Escama done className="text-carmesi" />
            {dict.hero.live}
            <span aria-hidden className="text-suave">
              →
            </span>
          </a>

          <div className="flex flex-col gap-6">
            <h1 className="font-display engordada text-[clamp(2.75rem,8vw,5.75rem)] leading-[0.98] text-balance text-tinta">
              {profile.name}
            </h1>
            <AccentLine />
          </div>

          <p className="font-display engordada-sub text-xl leading-snug text-tinta sm:text-2xl">
            {/* En móvil, cada parte en su línea; en escritorio, separadas por " · ". */}
            <span className="block sm:inline">{role}</span>
            {place && (
              <>
                <span aria-hidden className="hidden text-suave sm:inline">
                  {" · "}
                </span>
                <span className="block sm:inline sm:whitespace-nowrap">{place}</span>
              </>
            )}
          </p>
          <p className="max-w-[600px] text-lg leading-relaxed text-parrafo">{tr(profile.tagline, lang)}</p>

          <div className="flex flex-wrap gap-3">
            <ButtonLink href="#projects" variant="primary">
              {dict.hero.projects}
              <ArrowIcon className="rotate-45" />
            </ButtonLink>
            <ButtonLink href={profile.github}>
              <GitHubIcon />
              GitHub
            </ButtonLink>
            {profile.cv && (
              <ButtonLink href={profile.cv} download>
                <DownloadIcon />
                {dict.hero.cv}
              </ButtonLink>
            )}
          </div>

          <ul className="flex flex-col gap-2 border-t border-linea pt-6 font-mono text-sm text-suave sm:flex-row sm:flex-wrap sm:gap-x-6">
            {profile.heroFacts[lang].map((fact, i) => (
              <li key={fact} className="flex items-center gap-6">
                {i > 0 && (
                  <span aria-hidden className="hidden text-linea sm:inline">
                    /
                  </span>
                )}
                {/* La lista entera ya va en JetBrains Mono (números incluidos). */}
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Logo oficial (entero, sin tocar, con su fondo negro) dentro del visor,
            con la aparición del logo de la marca, sin la firma. */}
        <Visor className="mx-auto w-full max-w-[320px] lg:max-w-[400px]">
          <Forja alt={dict.hero.logoAlt} priority sizes="(min-width: 1024px) 368px, 296px" inicio="carga" />
        </Visor>
      </div>
    </section>
  );
}
