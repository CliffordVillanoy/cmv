import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync("docs/design/UX-002/tokens.css", "utf8");
const mapping = readFileSync("src/styles/tokens.css", "utf8");
const own = mapping.slice(mapping.indexOf("shadcn/ui mapping"));

describe("tokens", () => {
  it("contains the UX-002 tokens verbatim (light, dark, motion)", () => {
    expect(mapping).toContain(source.trim());
  });

  it("defines every UX-002 custom property", () => {
    const names = new Set(source.match(/--[\w-]+(?=:)/g));
    expect(names.size).toBeGreaterThan(50);
    for (const n of names) expect(mapping, n).toContain(`${n}:`);
  });

  it("shadcn mapping only points at UX-002 tokens", () => {
    const rootBlock = /:root \{([\s\S]*?)\n\}/.exec(own)![1];
    const refs = [...rootBlock.matchAll(/var\((--[\w-]+)\)/g)].map((m) => m[1]);
    expect(refs.length).toBeGreaterThan(10);
    for (const r of refs) expect(source, r).toContain(`${r}:`);
  });

  it("has no raw color values outside the verbatim token block", () => {
    expect(own).not.toMatch(/#[0-9a-f]{3,8}\b|rgb\(/i);
  });
});
