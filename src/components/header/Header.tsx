import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { sections, type SectionId } from "@/config/sections";
import BusinessToggle from "./BusinessToggle";
import ThemeToggle from "./ThemeToggle";
import { iconButton } from "./styles";

interface Props {
  active: SectionId | null;
  onSelect: (id: SectionId | null) => void;
  /** Business mode: the header keeps only the business and theme buttons. */
  business: boolean;
  onToggleBusiness: () => void;
}

const link =
  "inline-flex min-h-(--target-min) items-center px-(--space-2) text-[0.9375rem] font-semibold text-foreground no-underline transition-colors duration-(--dur-fast) ease-(--ease) hover:text-[color-mix(in_srgb,var(--foreground)_55%,var(--primary))] active:text-primary aria-[current=true]:text-primary aria-[current=true]:hover:text-primary";

export default function Header({ active, onSelect, business, onToggleBusiness }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 8);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const mq = matchMedia("(min-width: 641px)");
    const onWide = (e: MediaQueryListEvent) => e.matches && setOpen(false);
    addEventListener("keydown", onKey);
    mq.addEventListener("change", onWide);
    return () => {
      removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onWide);
    };
  }, [open]);

  const go = (id: SectionId | null) => (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    setOpen(false);
    onSelect(id);
  };

  const toggleBusiness = () => {
    setOpen(false);
    onToggleBusiness();
  };

  return (
    <header
      id="site-header"
      data-scrolled={scrolled}
      className="sticky top-0 z-10 h-(--nav-height) border-b border-transparent bg-[color-mix(in_srgb,var(--background)_86%,transparent)] backdrop-blur-[12px] backdrop-saturate-[1.2] transition-[border-color,box-shadow] duration-(--dur-base) ease-(--ease) data-[scrolled=true]:border-border data-[scrolled=true]:shadow-(shadow:--shadow-sm)"
    >
      <div
        className={`wrap flex h-full items-center ${business ? "justify-end" : "justify-between"}`}
      >
        {!business && (
          <a
            href="#"
            onClick={go(null)}
            className="inline-flex min-h-(--target-min) items-center pr-(--space-1) text-(length:--fs-md) font-bold tracking-(--tracking-wordmark) text-foreground no-underline hover:text-primary"
          >
            CMV
          </a>
        )}
        <nav aria-label="Primary" className="flex items-center gap-(--space-1)">
          {!business &&
            sections.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={go(id)}
                aria-current={active === id ? "true" : undefined}
                className={`${link} max-[640px]:hidden`}
              >
                {label}
              </a>
            ))}
          <BusinessToggle on={business} onToggle={toggleBusiness} />
          <ThemeToggle />
          {!business && (
            <button
              ref={button}
              type="button"
              className={`${iconButton} min-[641px]:hidden`}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? (
                <X aria-hidden="true" className="size-(--icon-size)" />
              ) : (
                <Menu aria-hidden="true" className="size-(--icon-size)" />
              )}
            </button>
          )}
        </nav>
      </div>
      {!business && (
        <div
          ref={panel}
          id="menu"
          data-open={open}
          className="invisible absolute inset-x-(--gutter) top-[calc(var(--nav-height)-4px)] -translate-y-2 rounded-lg border border-border bg-card p-(--space-1) opacity-0 shadow-(shadow:--shadow-md) transition-[opacity,transform,visibility] duration-(--dur-base) ease-(--ease) data-[open=true]:visible data-[open=true]:translate-y-0 data-[open=true]:opacity-100 data-[open=true]:[transition-duration:var(--dur-base),var(--dur-base),0s] min-[641px]:hidden"
        >
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={go(id)}
              aria-current={active === id ? "true" : undefined}
              className={`flex min-h-(--target-min) items-center rounded-md px-(--space-2) font-semibold text-foreground no-underline hover:bg-[color-mix(in_srgb,var(--primary)_6%,transparent)] active:bg-[color-mix(in_srgb,var(--primary)_6%,transparent)] aria-[current=true]:text-primary`}
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
