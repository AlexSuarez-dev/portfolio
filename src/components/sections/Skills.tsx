import type { CSSProperties } from "react";
import { profile } from "@/content/profile";
import { concepts, skillGroups } from "@/content/skills";
import type { Locale } from "@/i18n/config";
import { tr, type Dictionary } from "@/i18n/dictionaries";
import { Escama, Nums, Section, SectionHeading, SubHeading } from "../ui/primitives";
import { Reveal } from "../ui/Reveal";
import { TechTile } from "../ui/TechIcon";
import { SECTION_TOTAL, sectionIndex } from "./order";

/**
 * Experiencia (trabajo + formación) y stack con logos, lado a lado en escritorio.
 * En la línea de tiempo todas las escamas van rellenas (lo hecho y lo que está en
 * curso, que ya se lee en su fecha); cada punto entra escalonado. En el stack, los separadores son pistas de circuito: un pulso
 * recorre cada fila y enciende su nodo.
 */
export function Skills({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const timeline = [...profile.experience, ...profile.education];

  return (
    <Section id="experience">
      <Reveal>
        <SectionHeading index={sectionIndex.experience} total={SECTION_TOTAL} title={dict.experience.label} />
      </Reveal>

      <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-16">
        <ol className="flex flex-col">
          {timeline.map((item, i) => (
            <li key={item.place}>
              <Reveal delay={i * 0.08} className="flex gap-5">
                <span aria-hidden className="flex w-[22px] shrink-0 flex-col items-center pt-1">
                  <Escama done className="text-carmesi" />
                  <span className="mt-2 w-px flex-1 bg-linea" />
                </span>
                <div className="flex flex-col gap-1.5 pb-10">
                  <span className="font-mono text-sm text-suave">{tr(item.period, lang)}</span>
                  <h3 className="font-display engordada-sub text-xl leading-snug text-tinta sm:text-[22px]">{tr(item.title, lang)}</h3>
                  <span className="text-[15px] font-semibold text-tinta">{item.place}</span>
                  {"text" in item && item.text && (
                    <p className="mt-1 text-[15px] leading-relaxed text-parrafo">
                      <Nums>{tr(item.text, lang)}</Nums>
                    </p>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={0.06}>
          <div id="skills" className="flex flex-col gap-6">
            <SubHeading>{dict.skills.label}</SubHeading>
            {skillGroups.map((group, i) => (
              <div key={group.title.en} className="flex flex-col gap-6">
              <div className="flex flex-wrap items-start gap-x-5 gap-y-3">
                <h4 className="mt-3 w-[150px] shrink-0 text-[15px] font-semibold text-tinta">{tr(group.title, lang)}</h4>
                <ul className="flex min-w-0 flex-[1_1_300px] flex-wrap gap-x-3 gap-y-4">
                  {group.items.map((id) => (
                    <TechTile key={id} id={id} size="lg" />
                  ))}
                </ul>
              </div>
                <div aria-hidden className="fila-pista" style={{ "--dur": "7s", "--retraso": `${i * 1.7}s` } as CSSProperties}>
                  <i />
                </div>
              </div>
            ))}
            <p className="text-[15px] leading-relaxed text-parrafo">
              <span className="font-semibold text-tinta">{dict.skills.concepts}: </span>
              {concepts.map((c) => tr(c, lang)).join(" · ")}
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
