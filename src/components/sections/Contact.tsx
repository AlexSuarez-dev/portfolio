import { profile } from "@/content/profile";
import type { Dictionary } from "@/i18n/dictionaries";
import { Brasas } from "../ui/Brasas";
import { Circuito } from "../ui/Circuito";
import { CopyEmail } from "../ui/CopyEmail";
import { Forja } from "../ui/Forja";
import { FeedbackLink } from "../ui/FeedbackWidget";
import { DownloadIcon, GitHubIcon, LinkedInIcon } from "../ui/icons";
import { ButtonLink, SectionHeading, Visor } from "../ui/primitives";
import { Reveal } from "../ui/Reveal";
import { Firma } from "./Header";
import { SECTION_TOTAL, sectionIndex } from "./order";

/** Cierre: "Contáctame" y el logo, que vuelve a forjarse al llegar. */
export function Contact({ dict }: { dict: Dictionary }) {
  return (
    <section id="contact" className="atm-carmesi relative overflow-hidden border-t border-linea">
      <Brasas />
      <Circuito flip className="absolute right-0 bottom-0 hidden w-[520px] opacity-90 lg:block" />
      <div className="relative mx-auto grid w-full max-w-[1200px] items-center gap-16 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[minmax(0,1fr)_340px]">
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

        {/* El logo vuelve a aparecer: se forja cuando llegas al cierre. */}
        <Visor className="mx-auto w-full max-w-[300px] lg:max-w-[340px]">
          <Forja alt="" sizes="(min-width: 1024px) 308px, 268px" inicio="visto" />
        </Visor>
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
