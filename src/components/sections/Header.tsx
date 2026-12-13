import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { LangSwitcher } from "../ui/LangSwitcher";
import { MobileMenu } from "../ui/MobileMenu";
import { Ojo } from "../ui/Ojo";
import { buttonStyles, cn } from "../ui/primitives";
import { ThemeToggle } from "../ui/ThemeToggle";

// Orden del menú. Cada `id` debe coincidir con el id de su sección.
const navIds = ["projects", "experience", "skills", "about", "contact"] as const;

/** Firma horizontal de la marca: ojo del dragón + ALEX MS en Syne Mono engordada. */
export function Firma({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <Ojo className="h-7 w-7 shrink-0 text-carmesi" />
      <span className="font-display engordada text-[17px] leading-none whitespace-nowrap text-tinta sm:text-[19px]">ALEX MS</span>
    </span>
  );
}

export function Header({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const items = navIds.map((id) => ({ href: `#${id}`, label: dict.nav[id] }));

  return (
    <header className="sticky top-0 z-50 border-b border-linea bg-fondo/90 backdrop-blur-md">
      <div className="relative mx-auto flex min-h-[68px] max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" aria-label={dict.nav.home} className="flex min-h-11 items-center">
          <Firma />
        </a>

        <nav aria-label={dict.nav.primary} className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[15px] text-parrafo">
            {items.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-flex min-h-11 items-center transition-colors hover:text-tinta">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitcher current={lang} label={dict.lang.label} />
          <ThemeToggle label={dict.theme.toggle} />
          <span className="hidden sm:block">
            <a href="#contact" className={cn(buttonStyles.base, buttonStyles.primary, "min-h-11 px-4 text-sm")}>
              {dict.nav.cta}
            </a>
          </span>
          <MobileMenu items={items} openLabel={dict.nav.open} closeLabel={dict.nav.close} />
        </div>
      </div>
    </header>
  );
}
