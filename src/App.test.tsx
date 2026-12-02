import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import { stubBrowser } from "@/test-utils";
import App from "./App";

it("renders the shell: skip link first, one main, sections in D-16 order", () => {
  stubBrowser();
  const { container } = render(<App />);
  expect(container.querySelector("a, button, [tabindex]")?.getAttribute("href")).toBe("#main");
  expect(container.querySelectorAll("main")).toHaveLength(1);
  const ids = [...container.querySelectorAll("main > section")].map((s) => s.id);
  expect(ids).toEqual(["top", "role", "projects", "about", "contact"]);
  expect(container.querySelector("header")).not.toBeNull();
  expect(container.querySelector("footer")).not.toBeNull();
});
