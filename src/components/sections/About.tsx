import { habits } from "@/content/personal";
import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import { tr, type Dictionary } from "@/i18n/dictionaries";
import { BrandIcon, type BrandIconName } from "../ui/BrandIcon";
import { Photo } from "../ui/Photo";
import { Nums, Section, SectionHeading, SubHeading, Visor } from "../ui/primitives";
import { Reveal } from "../ui/Reveal";
import { SECTION_TOTAL, sectionIndex } from "./order";

// Icono de la marca para cada hábito (ver content/personal.ts). Sin entrada, no lleva icono.
const habitIcons: Record<string, BrandIconName> = {
  learning: "habitos",
  restless: "ia",
  discipline: "gym",
};

/**
 * Sobre mí (pilar carmesí) y cómo trabajo (pilar blanco: el de los hábitos;
 * en el tema hueso cae a tinta, como manda la marca).
 */
export function About({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <Section id="about">
      <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,340px)] md:gap-16">
        <Reveal className="flex flex-col gap-10">
          <SectionHeading index={sectionIndex.about} total={SECTION_TOTAL} title={dict.about.title} />
          <div className="flex max-w-[680px] flex-col gap-5 text-lg leading-relaxed text-parrafo">
            {profile.about[lang].map((paragraph, i) => (
              <p key={i} className={i === 0 ? "text-tinta" : undefined}>
                <Nums>{paragraph}</Nums>
              </p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.08} className="self-end">
          <Visor className="max-w-sm">
            <Photo
              src={profile.photo}
              alt={dict.about.photoAlt}
              label="retrato"
              pendingText={dict.photo.pending}
              sizes="(min-width: 768px) 320px, 100vw"
              className="aspect-[4/5]"
            />
          </Visor>
        </Reveal>
      </div>

      <div className="flex flex-col gap-8">
        <SubHeading tone="blanco">{dict.about.habits}</SubHeading>
        <div className="grid gap-4 md:grid-cols-3">
          {habits.map((habit, i) => {
            const icon = habitIcons[habit.id];
            return (
              <Reveal key={habit.id} delay={i * 0.06} className="h-full">
                <article className="flex h-full flex-col gap-4 border border-linea bg-superficie p-6">
                  <div className="flex items-center justify-between">
                    {icon ? <BrandIcon name={icon} className="size-11 text-pilar-blanco" /> : <span />}
                    <span aria-hidden className="font-mono text-sm font-bold text-suave">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-display engordada-sub text-xl leading-snug text-tinta">{tr(habit.title, lang)}</h3>
                  <p className="text-[15px] leading-relaxed text-parrafo">{tr(habit.text, lang)}</p>
                  {habit.photoLabel !== undefined && (
                    <Photo
                      src={habit.photo}
                      alt={tr(habit.title, lang)}
                      label={habit.photoLabel}
                      pendingText={dict.photo.pending}
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="mt-auto aspect-[4/3]"
                    />
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
