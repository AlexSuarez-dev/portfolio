import Image from "next/image";
import { Fragment, type ComponentProps } from "react";
import { projects, type Project, type ProjectPalette } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import { tr, type Dictionary } from "@/i18n/dictionaries";
import { ArrowIcon, GitHubIcon, LockIcon } from "../ui/icons";
import { NutriPhone } from "../ui/NutriPhone";
import { Photo } from "../ui/Photo";
import { buttonStyles, Cifra, cn, Nums, Section, SectionHeading } from "../ui/primitives";
import { Reveal } from "../ui/Reveal";
import { TechTile } from "../ui/TechIcon";
import { SECTION_TOTAL, sectionIndex } from "./order";

/*
 * Paraguas de marca: la sección (cabecera, escamas, tipografía, estructura
 * recta) es de la marca ALEX MS; dentro de cada ficha mandan los colores del
 * proyecto. Las fichas usan variables --p-* (ver globals.css): aquí se
 * sobrescriben con la paleta de cada proyecto para noche y para hueso.
 */
const toVar = (key: string) => `--p-${key.replace(/([A-Z])/g, "-$1").replace(/(\d)/g, "-$1").toLowerCase()}`;
const declarations = (palette: ProjectPalette) =>
  Object.entries(palette)
    .map(([key, value]) => `${toVar(key)}:${value}`)
    .join(";");

function themeCss(p: Project) {
  if (!p.theme) return "";
  const scope = `[data-project="${p.slug}"]`;
  return `[data-theme="dark"] ${scope}{${declarations(p.theme.dark)}}[data-theme="light"] ${scope}{${declarations(p.theme.light)}}`;
}

const pad = (n: number) => String(n).padStart(2, "0");

export function Projects({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const featured = projects.find((p) => p.featured);
  const others = projects.filter((p) => p !== featured);

  return (
    <Section id="projects">
      {/* Paletas propias de los proyectos (contenido de content/projects.ts, no de usuarios). */}
      <style dangerouslySetInnerHTML={{ __html: projects.map(themeCss).join("") }} />
      <Reveal>
        <SectionHeading index={sectionIndex.projects} total={SECTION_TOTAL} title={dict.nav.projects} />
      </Reveal>
      <div className="flex flex-col gap-8">
        {featured && <Featured project={featured} lang={lang} dict={dict} />}
        {others.map((project) => (
          <Reveal key={project.slug}>
            <OtherProject project={project} lang={lang} dict={dict} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function LiveTag({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-p-borde-foco px-3 py-1 font-mono text-sm text-p-texto">
      <span aria-hidden className="size-2 rounded-full bg-p-primario" />
      {label}
    </span>
  );
}

function Featured({ project: p, lang, dict }: { project: Project; lang: Locale; dict: Dictionary }) {
  const demo = p.appDemo;
  const phoneLabel = demo
    ? `${p.title}: ${demo.kcal} / ${demo.kcalGoal} kcal; ${demo.macros.map((m) => `${m.label} ${m.value} / ${m.goal} g`).join("; ")}.`
    : p.title;

  return (
    <article
      data-project={p.slug}
      className="-mx-5 flex flex-col gap-14 border-y border-p-borde bg-p-fondo px-4 py-10 text-p-texto sm:mx-0 sm:border-x sm:px-10 sm:py-14 lg:px-14"
    >
      {/* 1 · Identidad del proyecto: logo, nombre, resumen y su cifra. */}
      <Reveal className="flex flex-wrap items-end justify-between gap-x-12 gap-y-10">
        <div className="flex max-w-[720px] flex-col gap-6">
          <div className="flex items-center gap-4">
            {p.theme?.logo && (
              <Image
                src={p.theme.logo.src}
                alt={tr(p.theme.logo.alt, lang)}
                width={56}
                height={56}
                className="size-14 shrink-0 rounded-[14px]"
              />
            )}
            <div className="flex flex-col gap-1">
              <span className="font-mono text-sm text-p-texto-2">{dict.projects.featured}</span>
              {!p.cifra && (
                <span className="text-[15px] text-p-texto-2">
                  <Nums>{tr(p.context, lang)}</Nums>
                </span>
              )}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <h3 className="font-display engordada text-5xl leading-none sm:text-[64px]">{p.title}</h3>
            {p.live && <LiveTag label={dict.projects.live} />}
          </div>
          <span aria-hidden className="block h-1 w-[120px] bg-p-primario" />
          <p className="text-lg leading-relaxed text-p-texto-2 sm:text-[19px]">
            <Nums>{tr(p.summary, lang)}</Nums>
          </p>
        </div>
        {p.cifra && (
          <Cifra
            label={tr(p.cifra.label, lang)}
            value={p.cifra.value}
            unit={p.cifra.unit}
            labelClassName="text-p-texto-2"
            valueClassName="text-p-primario"
            unitClassName="text-p-texto"
          />
        )}
      </Reveal>

      {/* 2 · Pantallas de la app; la del centro, animada. */}
      {p.screens && (
        <div className="flex flex-wrap items-end justify-center gap-x-10 gap-y-14">
          {p.screens.map((screen, i) => (
            <figure
              key={tr(screen.title, "en")}
              className={screen.live ? "order-first flex w-[320px] flex-col items-center gap-5 md:order-none md:mb-8" : "flex w-[280px] flex-col items-center gap-5"}
            >
              {screen.live && demo ? (
                <NutriPhone demo={demo} label={phoneLabel} replayLabel={dict.projects.replay} />
              ) : (
                <div className="rounded-[46px] border border-p-borde-foco bg-[#050608] p-2.5">
                  <Photo
                    src={screen.image?.src}
                    alt={screen.image ? tr(screen.image.alt, lang) : tr(screen.title, lang)}
                    pendingText={dict.photo.pending}
                    sizes="260px"
                    framed={false}
                    className="h-[540px] w-[240px] rounded-[36px] bg-p-fondo"
                  />
                </div>
              )}
              <figcaption className="flex max-w-[280px] flex-col items-center gap-1.5 text-center">
                <span className="font-mono text-sm font-bold text-p-texto-2">{pad(i + 1)}</span>
                <span className="font-display engordada-sub text-lg leading-snug">{tr(screen.title, lang)}</span>
                <span className="text-[15px] leading-normal text-p-texto-2">{tr(screen.text, lang)}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {/* 3 · Cómo está hecho: claves técnicas, arquitectura y qué aprendí. */}
      <div className="flex flex-col gap-6">
        {p.facts && (
          <div className="grid gap-4 md:grid-cols-3">
            {p.facts.map((fact, i) => (
              <Reveal key={tr(fact.key, "en")} delay={i * 0.06} className="h-full">
                <article className="flex h-full flex-col gap-3 border border-p-borde bg-p-superficie p-6">
                  <span className="flex items-center gap-3 font-mono text-sm text-p-texto-2">
                    <span aria-hidden className="h-[3px] w-6 bg-p-primario" />
                    {tr(fact.key, lang)}
                  </span>
                  <h4 className="font-display engordada-sub text-xl leading-snug">{tr(fact.title, lang)}</h4>
                  <p className="text-[15px] leading-relaxed text-p-texto-2">
                    <Nums>{tr(fact.text, lang)}</Nums>
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        {p.architecture && (
          <Reveal>
            <div className="border border-p-borde bg-p-superficie">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-p-borde px-5 py-3.5 font-mono text-sm text-p-texto-2">
                <span>
                  {p.slug} / {dict.projects.architecture}
                </span>
                {p.live && (
                  <span className="inline-flex items-center gap-2 text-p-texto">
                    <span aria-hidden className="size-2 rounded-full bg-p-primario" />
                    {dict.projects.live.toLowerCase()}
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-stretch justify-center gap-3 px-5 py-6 sm:px-6">
                {p.architecture.map((node, i) => (
                  <Fragment key={node.key}>
                    {i > 0 && (
                      <span aria-hidden className="self-center font-mono text-lg text-p-primario">
                        →
                      </span>
                    )}
                    <div
                      className={cn(
                        "flex min-w-0 flex-[1_1_180px] flex-col gap-1.5 bg-p-fondo px-[18px] py-4",
                        node.main ? "border-2 border-p-primario" : "border border-p-borde-foco",
                      )}
                    >
                      <span className="font-mono text-sm text-p-texto-2">{node.key}</span>
                      <span className="font-display engordada-sub text-lg leading-snug">{tr(node.title, lang)}</span>
                      <span className="text-sm text-p-texto-2">{node.detail}</span>
                    </div>
                  </Fragment>
                ))}
              </div>
              {p.architectureNote && (
                <p className="border-t border-p-borde px-5 py-3.5 font-mono text-sm text-p-texto-2">{tr(p.architectureNote, lang)}</p>
              )}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-p-borde px-5 py-[18px]">
                <ul aria-label={dict.projects.stack} className="flex flex-wrap gap-2">
                  {p.stack.map((id) => (
                    <TechTile key={id} id={id} tone="project" />
                  ))}
                </ul>
                <ProjectLinks project={p} dict={dict} />
              </div>
            </div>
          </Reveal>
        )}

        <Reveal>
          <p className="max-w-[820px] text-[15px] leading-relaxed text-p-texto-2">
            <span className="font-semibold text-p-texto">{dict.projects.learned}: </span>
            {tr(p.learned, lang)}
          </p>
        </Reveal>
      </div>
    </article>
  );
}

/** Botón recto con los colores de la ficha del proyecto. */
function ProjectButton({ href = "", className, children, ...rest }: ComponentProps<"a">) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      {...rest}
      className={cn(buttonStyles.base, "min-h-11 border border-p-borde-foco px-4 text-[15px] text-p-texto hover:border-p-texto hover:bg-p-elevada", className)}
    >
      {children}
    </a>
  );
}

function ProjectLinks({ project: p, dict }: { project: Project; dict: Dictionary }) {
  if (!p.repo && !p.demo && !p.privateRepo) return null;
  return (
    <div className="flex flex-wrap items-center gap-3">
      {p.repo && (
        <ProjectButton href={p.repo}>
          <GitHubIcon />
          {dict.projects.repo}
        </ProjectButton>
      )}
      {p.demo && (
        <ProjectButton href={p.demo}>
          {dict.projects.demo}
          <ArrowIcon />
        </ProjectButton>
      )}
      {p.privateRepo && (
        <span className="inline-flex items-center gap-1.5 text-sm text-p-texto-2">
          <LockIcon className="size-4" />
          {dict.projects.private}
        </span>
      )}
    </div>
  );
}

function OtherProject({ project: p, lang, dict }: { project: Project; lang: Locale; dict: Dictionary }) {
  return (
    <article
      data-project={p.slug}
      className="flex flex-wrap items-start justify-between gap-x-10 gap-y-6 border border-p-borde bg-p-fondo px-6 py-8 text-p-texto sm:px-10"
    >
      <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4">
        <span className="font-mono text-sm text-p-texto-2">
          {dict.projects.other} · <Nums>{tr(p.context, lang)}</Nums>
        </span>
        <div className="flex flex-col gap-4">
          <AccentBar />
          <h3 className="font-display engordada-sub text-3xl leading-tight">{p.title}</h3>
        </div>
        <p className="leading-relaxed text-p-texto-2">{tr(p.summary, lang)}</p>
        <p className="text-[15px] leading-relaxed text-p-texto-2">
          <span className="font-semibold text-p-texto">{dict.projects.learned}: </span>
          {tr(p.learned, lang)}
        </p>
      </div>
      <div className="flex flex-col items-start gap-4">
        <ul aria-label={dict.projects.stack} className="flex flex-wrap gap-2">
          {p.stack.map((id) => (
            <TechTile key={id} id={id} tone="project" />
          ))}
        </ul>
        <ProjectLinks project={p} dict={dict} />
      </div>
    </article>
  );
}

// Línea de acento de 96 × 4 antes de un subtítulo, en el color del proyecto.
const AccentBar = () => <span aria-hidden className="block h-1 w-24 bg-p-primario" />;
