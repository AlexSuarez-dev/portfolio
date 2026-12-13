import { hobbies } from "@/content/personal";
import type { Locale } from "@/i18n/config";
import { tr, type Dictionary } from "@/i18n/dictionaries";
import { BrandIcon } from "../ui/BrandIcon";
import { Photo } from "../ui/Photo";
import { SectionHeading, Visor } from "../ui/primitives";
import { Reveal } from "../ui/Reveal";
import { SECTION_TOTAL, sectionIndex } from "./order";

/**
 * Fuera del código: la "sección azul" de la marca (pilar marino, el de los
 * hobbies), con la atmósfera marino de fondo en noche. Va aparte para que
 * los tres pilares nunca coincidan en el mismo bloque.
 */
export function Hobbies({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section id="hobbies" className="atm-marino border-t border-linea">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-14 px-5 py-20 sm:px-8 sm:py-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading index={sectionIndex.hobbies} total={SECTION_TOTAL} title={dict.about.hobbies} tone="marino" />
          <BrandIcon name="desconectar" className="size-16 text-marino sm:size-20" />
        </Reveal>

        <div className="grid gap-10 md:grid-cols-2 md:gap-8">
          {hobbies.map((hobby, i) => (
            <Reveal key={hobby.id} delay={i * 0.06}>
              <article className="group flex flex-col gap-5">
                <Visor tone="marino">
                  <Photo
                    src={hobby.photo}
                    alt={tr(hobby.title, lang)}
                    label={hobby.photoLabel}
                    pendingText={dict.photo.pending}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="aspect-[16/10]"
                  />
                </Visor>
                <div className="flex flex-col gap-2 px-3 sm:px-4">
                  <h3 className="font-display engordada-sub text-2xl leading-tight text-tinta sm:text-[28px]">{tr(hobby.title, lang)}</h3>
                  <p className="text-[15px] leading-relaxed text-parrafo">{tr(hobby.text, lang)}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
