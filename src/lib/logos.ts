// Brand logos are inlined (not <img>) so dark brand parts can follow the theme text color.
// Source files and licenses: src/assets/icons/README.md. All files are local and trusted.
const tech = import.meta.glob("../assets/icons/tech/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
const providers = import.meta.glob("../assets/icons/providers/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const clean = (raw: string) =>
  raw
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<title>[\s\S]*?<\/title>/g, "")
    // style attributes are blocked by the site CSP (public/_headers); drop the elements they hid
    .replace(/<[a-z]+\b[^>]*\sstyle="display:none"[^>]*\/>/gi, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace("<svg ", '<svg aria-hidden="true" focusable="false" ');

const byName = (files: Record<string, string>, darkFills: RegExp) =>
  Object.fromEntries(
    Object.entries(files).map(([path, raw]) => [
      path.split("/").pop()!.replace(".svg", ""),
      clean(raw).replace(darkFills, 'fill="var(--color-text)"'),
    ]),
  );

export const techLogos = byName(tech, /fill="#(?:000|161614)"/g);
export const providerLogos = byName(providers, /fill="#(?:181818|173361|252f3e|000|161614)"/gi);
