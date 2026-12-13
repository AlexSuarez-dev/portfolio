// Posición de cada sección en el contador de escamas (01 / 05, 02 / 05...).
// Si cambias el orden de las secciones en app/[lang]/page.tsx, cámbialo también aquí.
export const SECTION_TOTAL = 5;

export const sectionIndex = {
  projects: 1,
  experience: 2,
  about: 3,
  hobbies: 4,
  contact: 5,
} as const;
