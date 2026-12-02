// One list drives the page shell, nav links, tab titles and section tracking (D-16 order).
export const sections = [
  { id: "role", label: "Role" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export const SITE_TITLE = "CMV";

export function titleFor(id: SectionId | null): string {
  const section = sections.find((s) => s.id === id);
  return section ? `${SITE_TITLE} | ${section.label}` : SITE_TITLE;
}
