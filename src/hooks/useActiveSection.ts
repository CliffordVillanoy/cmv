import { useCallback, useEffect, useRef, useState } from "react";
import { sections, titleFor, type SectionId } from "@/config/sections";
import { scrollToTarget } from "@/lib/scroll";

const ids = sections.map((s) => s.id);
const isSectionId = (v: string): v is SectionId => (ids as string[]).includes(v);

function deepLink(): SectionId | null {
  const hash = decodeURIComponent(location.hash.slice(1));
  return isSectionId(hash) ? hash : null;
}

/** Scrolls to a section (null = top), updates the hash and moves focus. False if the section is missing. */
function jump(id: SectionId | null, behavior?: ScrollBehavior): boolean {
  const el = id ? document.getElementById(id) : null;
  if (id && !el) return false;
  scrollToTarget(el, behavior);
  try {
    history.replaceState(null, "", id ? `#${id}` : location.pathname + location.search);
  } catch {
    /* hash update is a nicety */
  }
  if (el) {
    el.tabIndex = -1;
    el.focus({ preventScroll: true });
  }
  return true;
}

/** Tracks the section in view (null = top), keeps the tab title in sync, and handles nav clicks. */
export function useActiveSection(enabled = true) {
  const [active, setActive] = useState<SectionId | null>(deepLink);
  // A nav click wins over scroll tracking until the visitor scrolls by hand.
  const clicked = useRef(deepLink() !== null);

  useEffect(() => {
    document.title = titleFor(active);
  }, [active]);

  const select = useCallback((id: SectionId | null) => {
    if (!jump(id)) return; // missing section: ignore
    clicked.current = id !== null;
    setActive(id);
  }, []);

  const booted = useRef(false);

  // Re-runs when the sections remount (leaving business mode) so the new nodes are observed.
  useEffect(() => {
    if (!enabled) return;
    const initial = booted.current ? null : deepLink();
    booted.current = true;
    if (initial) jump(initial, "auto");

    const release = () => {
      clicked.current = false;
    };
    const events = ["wheel", "touchstart", "keydown"] as const;
    events.forEach((t) => addEventListener(t, release, { passive: true }));

    const onScroll = () => {
      const atEnd =
        scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      if (atEnd && !clicked.current) setActive(ids[ids.length - 1]); // page end: last section is current
    };
    addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        if (clicked.current) return;
        for (const e of entries) {
          const id = e.target.id as SectionId;
          if (e.isIntersecting) setActive(id);
          // scrolled back up past this section: fall to the one before it, or the top
          else if (e.boundingClientRect.top > 0)
            setActive((cur) => (cur === id ? (ids[ids.indexOf(id) - 1] ?? null) : cur));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    return () => {
      events.forEach((t) => removeEventListener(t, release));
      removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [enabled]);

  return { active, select };
}
