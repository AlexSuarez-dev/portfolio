import type { IconType } from "react-icons";
import {
  SiCloudflare,
  SiDocker,
  SiExpo,
  SiGit,
  SiHibernate,
  SiJsonwebtokens,
  SiJunit5,
  SiMysql,
  SiOpenjdk,
  SiReact,
  SiSpringboot,
  SiSpringsecurity,
  SiTypescript,
} from "react-icons/si";
import { TbCloud, TbDatabase, TbServer } from "react-icons/tb";
import { tech, type TechId } from "@/content/tech";
import { cn } from "./primitives";

// Logos oficiales (Simple Icons), en un solo color plano para que encajen con la marca.
// SQL Server, Oracle Cloud y Java Servlets no están en Simple Icons: llevan un icono genérico.
const icons: Record<TechId, IconType> = {
  java: SiOpenjdk,
  springBoot: SiSpringboot,
  springSecurity: SiSpringsecurity,
  jwt: SiJsonwebtokens,
  hibernate: SiHibernate,
  junit: SiJunit5,
  servlets: TbServer,
  react: SiReact,
  reactNative: SiReact,
  expo: SiExpo,
  typescript: SiTypescript,
  mysql: SiMysql,
  sqlServer: TbDatabase,
  docker: SiDocker,
  oracleCloud: TbCloud,
  cloudflare: SiCloudflare,
  git: SiGit,
};

/**
 * Logo de una tecnología en una casilla recta.
 * - `size="sm"`: 44 px; el nombre sale al pasar el ratón y lo leen los lectores de pantalla.
 * - `size="lg"`: 56 px con el nombre debajo (sección Stack).
 * - `tone="project"`: usa los colores de la ficha del proyecto en la que está.
 */
export function TechTile({ id, size = "sm", tone = "brand" }: { id: TechId; size?: "sm" | "lg"; tone?: "brand" | "project" }) {
  const Icon = icons[id];
  const name = tech[id];
  const box = cn(
    "grid place-items-center border transition-colors duration-200",
    tone === "brand"
      ? "border-linea bg-fondo text-suave group-hover:border-tinta group-hover:text-tinta"
      : "border-p-borde bg-p-superficie text-p-texto-2 group-hover:border-p-texto-2 group-hover:text-p-texto",
    size === "sm" ? "size-11" : "size-14",
  );

  if (size === "sm") {
    return (
      <li className="group" title={name}>
        <span className={box}>
          <Icon aria-hidden className="size-5" />
          <span className="sr-only">{name}</span>
        </span>
      </li>
    );
  }

  return (
    <li className="group flex w-[76px] flex-col items-center gap-2 text-center">
      <span className={box} aria-hidden>
        <Icon className="size-7" />
      </span>
      <span className="text-sm leading-tight text-suave transition-colors group-hover:text-tinta">{name}</span>
    </li>
  );
}
