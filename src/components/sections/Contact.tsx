import Image from "next/image";
import { profile } from "@/content/profile";
import type { Dictionary } from "@/i18n/dictionaries";
import { CopyEmail } from "../ui/CopyEmail";
import { FeedbackLink } from "../ui/FeedbackWidget";
import { DownloadIcon, GitHubIcon, LinkedInIcon } from "../ui/icons";
import { ButtonLink, SectionHeading } from "../ui/primitives";
import { Reveal } from "../ui/Reveal";
import { Firma } from "./Header";
import { SECTION_TOTAL, sectionIndex } from "./order";

// Lema de la marca (firma vertical). Va siempre en castellano, como la marca.
const LEMA = "Maestría progresiva · Fuerza controlada · Evolución constante";

/** Cierre: "¿Hablamos?" y la firma vertical de la marca (dragón + ALEX MS + lema). */
export function Contact({ dict }: { dict: Dictionary }) {
  return (
    <section id="contact" className="atm-carmesi border-t border-linea">
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-16 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[minmax(0,1fr)_340px]">
        <Reveal className="flex flex-col items-start gap-8">
          <SectionHeading index={sectionIndex.contact} total={SECTION_TOTAL} title={dict.contact.title} />
          <p className="max-w-[520px] text-lg leading-relaxed text-parrafo">{dict.contact.text}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={`mailto:${profile.email}`} variant="primary">
              {dict.contact.write}
            </ButtonLink>
            <CopyEmail email={profile.email} copyLabel={dict.contact.copy} copiedLabel={dict.contact.copied} />
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={profile.github} className="min-h-11 px-4 text-[15px]">
              <GitHubIcon />
              GitHub
            </ButtonLink>
            {profile.linkedin && (
              <ButtonLink href={profile.linkedin} className="min-h-11 px-4 text-[15px]">
                <LinkedInIcon />
                LinkedIn
              </ButtonLink>
            )}
            {profile.cv && (
              <ButtonLink href={profile.cv} download className="min-h-11 px-4 text-[15px]">
                <DownloadIcon />
                {dict.hero.cv}
              </ButtonLink>
            )}
          </div>
        </Reveal>

        {/* Firma vertical: el dragón vectorizado (versión sobre oscuro o sobre claro según el tema). */}
        <Reveal delay={0.08} className="flex flex-col items-center gap-5 text-center">
          <Image
            src="/brand/dragon-carmesi-oscuro.png"
            alt=""
            width={2048}
            height={2048}
            sizes="240px"
            className="solo-noche h-auto w-[240px]"
          />
          <Image
            src="/brand/dragon-carmesi-claro.png"
            alt=""
            width={2048}
            height={2048}
            sizes="240px"
            className="solo-hueso h-auto w-[240px]"
          />
          <span className="font-display engordada text-3xl leading-none text-tinta">ALEX MS</span>
          <p lang="es" className="max-w-[260px] font-mono text-xs leading-relaxed tracking-[0.04em] text-suave uppercase">
            {LEMA}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-t border-linea">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-5 pt-6 pb-8 text-sm text-suave sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <Firma />
          <p>
            © {profile.name} · {dict.footer.built}
          </p>
        </div>
        <FeedbackLink label={dict.feedback.footer} />
      </div>
    </footer>
  );
}
