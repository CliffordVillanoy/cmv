import { expect, it } from "vitest";
import { providerLogos, techLogos } from "@/lib/logos";
import { site } from "./site";

it("exports every content group the sections read", () => {
  expect(Object.keys(site).sort()).toEqual([
    "about",
    "certifications",
    "comingSoon",
    "contact",
    "experience",
    "footer",
    "github",
    "hero",
    "profileTotal",
    "projects",
  ]);
});

it("has 3 experience entries, newest first, and 12 certifications", () => {
  expect(site.experience).toHaveLength(3);
  expect(site.experience[0].years).toBe("2024 to present");
  expect(site.experience.filter((e) => e.current)).toEqual([site.experience[0]]);
  expect(site.certifications).toHaveLength(12);
});

it("every verify URL is https and unique", () => {
  const urls = site.certifications.map((c) => c.verifyUrl).filter((u): u is string => u !== null);
  for (const u of urls) expect(new URL(u).protocol, u).toBe("https:");
  expect(new Set(urls).size).toBe(urls.length);
});

it("every logo key points at a real file", () => {
  for (const c of site.certifications)
    if (c.logo) expect(providerLogos[c.logo], c.logo).toBeTruthy();
  for (const e of site.experience)
    for (const t of e.tech) expect(techLogos[t.icon], t.icon).toBeTruthy();
});

it("publishes no email address, and the contact link is the LinkedIn https URL", () => {
  expect(JSON.stringify(site)).not.toMatch(/mailto:|@[a-z0-9-]+\.[a-z]/i);
  expect(site.contact.linkUrl).toBe("https://www.linkedin.com/in/clffmv/");
});

it("project and GitHub links are https", () => {
  expect(new URL(site.github).protocol).toBe("https:");
  for (const p of site.projects) if (p.url) expect(new URL(p.url).protocol).toBe("https:");
});

it("inlined logos carry no style attributes or style tags (site CSP forbids inline styles)", () => {
  for (const svg of [...Object.values(techLogos), ...Object.values(providerLogos)])
    expect(svg).not.toMatch(/\sstyle=|<style/i);
});
