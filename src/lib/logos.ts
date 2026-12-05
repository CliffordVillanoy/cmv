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

/** The site CSP blocks <style>, so turn class rules into presentation attributes. */
function inlineClasses(svg: string): string {
  const css = /<style>([\s\S]*?)<\/style>/.exec(svg)?.[1];
  if (!css) return svg;
  const attrs = new Map<string, string[]>();
  for (const [, selectors, body] of css.matchAll(/([^{}]+)\{([^}]*)\}/g)) {
    const decls = body
      .split(";")
      .filter(Boolean)
      .map((d) => d.split(":"))
      .map(([prop, value]) => `${prop.trim()}="${value.trim()}"`);
    for (const sel of selectors.split(",")) {
      const name = sel.trim().slice(1); // ".cls-1" -> "cls-1"
      attrs.set(name, [...(attrs.get(name) ?? []), ...decls]);
    }
  }
  return svg
    .replace(/<defs>[\s\S]*?<\/defs>/, "")
    .replace(/\s(?:id|data-name)="[^"]*"/g, "")
    .replace(/class="([^"]*)"/g, (_, names: string) =>
      names
        .split(/\s+/)
        .flatMap((n) => attrs.get(n) ?? [])
        .join(" "),
    );
}

const clean = (raw: string) =>
  inlineClasses(raw)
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

// Certified Tester seal: navy and white parts follow --seal and --seal-bg, which CertificationCard sets in dark mode.
const seal = "certified-tester-logo";
if (providerLogos[seal])
  providerLogos[seal] = providerLogos[seal]
    .replace(/#221d5e/gi, "var(--seal,#221d5e)")
    .replace(/#fff\b/gi, "var(--seal-bg,#fff)")
    .replace(/#ededee/gi, "var(--seal-bg,#ededee)");
