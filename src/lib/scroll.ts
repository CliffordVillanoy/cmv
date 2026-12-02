const NAV_GAP = 16;

export function prefersReducedMotion(): boolean {
  return (
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.dataset.motion === "reduce"
  );
}

/** Scrolls so the target sits just below the sticky nav. null scrolls to the top. */
export function scrollToTarget(el: HTMLElement | null, behavior?: ScrollBehavior): void {
  const nav = document.getElementById("site-header")?.offsetHeight ?? 0;
  const top = el ? el.getBoundingClientRect().top + scrollY - (nav + NAV_GAP) : 0;
  scrollTo({
    top: Math.max(0, top),
    behavior: behavior ?? (prefersReducedMotion() ? "auto" : "smooth"),
  });
}
