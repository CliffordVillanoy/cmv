import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import githubIcon from "@/assets/icons/ui/github.svg?raw";
import { site } from "@/content/site";
import type { ContributionsState } from "@/hooks/useContributions";
import {
  CELL,
  dayLabel,
  flattenDays,
  GAP,
  layoutGraph,
  level,
  nextIndex,
  weeksThatFit,
} from "@/lib/contributions";
import type { ContributionDay } from "@/types/contributions";
import InlineSvg from "./InlineSvg";
import Reveal from "./Reveal";

// Full literal class names so Tailwind can see them.
const levelBg = [
  "bg-(--graph-0)",
  "bg-(--graph-1)",
  "bg-(--graph-2)",
  "bg-(--graph-3)",
  "bg-(--graph-4)",
];
const swatch = "inline-block size-[10px] rounded-[2px]";

/** Level-0 days ending today, so the loading grid has the final size. */
function placeholderDays(weeks: number): ContributionDay[] {
  const today = new Date();
  return Array.from({ length: weeks * 7 }, (_, i) => {
    const d = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() - (weeks * 7 - 1 - i),
    );
    const pad = (n: number) => String(n).padStart(2, "0");
    return { date: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`, count: 0 };
  });
}

export default function ContributionGraph({ state }: { state: ContributionsState }) {
  const measure = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const cellRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [weeks, setWeeks] = useState(0);
  const [focusIndex, setFocusIndex] = useState<number | null>(null); // null = latest day

  useEffect(() => {
    const el = measure.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWeeks(weeksThatFit(entry.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const loading = state.status === "loading";
  const days = useMemo(
    () => (state.status === "ready" ? flattenDays(state.data) : placeholderDays(weeks)),
    [state, weeks],
  );
  const { cells, columns, months } = useMemo(() => layoutGraph(days, weeks), [days, weeks]);
  const failed = state.status === "error" || (state.status === "ready" && cells.length === 0);
  const tabStop = Math.min(focusIndex ?? cells.length - 1, cells.length - 1);

  const showTip = (cell: HTMLElement) => {
    const t = tip.current;
    const b = box.current;
    if (!t || !b) return;
    t.textContent = dayLabel(cells[Number(cell.dataset.i)].day);
    t.dataset.show = "true";
    const r = cell.getBoundingClientRect();
    const bb = b.getBoundingClientRect();
    const half = t.offsetWidth / 2;
    const center = r.left - bb.left + r.width / 2;
    t.style.left = `${Math.min(Math.max(center, half + 8), bb.width - half - 8)}px`;
    t.style.top = `${r.top - bb.top}px`;
  };
  const hideTip = () => {
    if (tip.current) tip.current.dataset.show = "false";
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = Number((e.target as HTMLElement).dataset.i);
    if (Number.isNaN(i)) return;
    const next = nextIndex(e.key, i, cells.length);
    if (next === null) return;
    e.preventDefault();
    setFocusIndex(next);
    cellRefs.current[next]?.focus();
  };

  const grid: CSSProperties = {
    gridTemplateColumns: `auto repeat(${columns}, ${CELL}px)`,
    gridAutoRows: `${CELL}px`,
    gridTemplateRows: "15px",
    gap: GAP,
  };

  return (
    <div ref={measure}>
      <Reveal className="mb-(--space-5)">
        <div ref={box} className="relative mx-auto w-max max-w-full">
          {failed ? (
            <div className="grid justify-items-start gap-1 py-(--space-2)">
              <p>Contribution data is unavailable right now.</p>
              <a
                href={site.github}
                className="inline-flex min-h-(--target-min) items-center gap-2 font-semibold text-primary underline decoration-1 underline-offset-[0.25em] hover:decoration-2"
              >
                <InlineSvg
                  svg={githubIcon}
                  className="size-4 [&>svg]:size-full [&>svg]:fill-current"
                />
                See activity on GitHub
              </a>
            </div>
          ) : (
            weeks > 0 && (
              <>
                <div
                  role="group"
                  aria-label="GitHub contributions over the last year. Use arrow keys to move between days."
                  aria-busy={loading}
                  style={grid}
                  className="grid w-max max-w-full text-[0.6875rem] text-muted-foreground"
                  onKeyDown={onKeyDown}
                  onPointerOver={(e) => {
                    const c = (e.target as HTMLElement).closest<HTMLElement>("[data-i]");
                    if (c) showTip(c);
                  }}
                  onPointerLeave={hideTip}
                  onFocus={(e) => showTip(e.target)}
                  onBlur={hideTip}
                >
                  {["Mon", "Wed", "Fri"].map((label, i) => (
                    <span
                      key={label}
                      aria-hidden="true"
                      style={{ gridRow: 3 + i * 2, gridColumn: 1 }}
                      className="self-center pr-2 leading-none whitespace-nowrap"
                    >
                      {label}
                    </span>
                  ))}
                  {!loading &&
                    months.map(({ label, col }) => (
                      <span
                        key={`${label}-${col}`}
                        aria-hidden="true"
                        style={{ gridRow: 1, gridColumn: `${col + 2} / span 3` }}
                        className="self-end pb-1.5 leading-none whitespace-nowrap"
                      >
                        {label}
                      </span>
                    ))}
                  {cells.map(({ day, row, col }, i) => (
                    <button
                      key={day.date}
                      ref={(el) => void (cellRefs.current[i] = el)}
                      type="button"
                      data-i={loading ? undefined : i}
                      disabled={loading}
                      tabIndex={!loading && i === tabStop ? 0 : -1}
                      aria-label={loading ? undefined : dayLabel(day)}
                      aria-hidden={loading || undefined}
                      style={{ gridRow: row + 2, gridColumn: col + 2 }}
                      className={`size-[10px] cursor-default rounded-[2px] border-0 p-0 hover:outline hover:outline-1 hover:outline-offset-0 hover:outline-muted-foreground focus-visible:outline-offset-1 ${levelBg[level(day.count)]}`}
                    />
                  ))}
                </div>
                <div className="mt-(--space-2) flex max-w-full flex-wrap items-center justify-between gap-(--space-2) text-(length:--fs-xs) text-muted-foreground">
                  <span>
                    {state.status === "ready" ? (
                      <>
                        <span className="font-semibold tabular-nums text-foreground">
                          {(site.profileTotal ?? state.data.total).toLocaleString("en-US")}
                        </span>{" "}
                        contributions in the last year
                      </>
                    ) : (
                      "Loading contributions..."
                    )}
                  </span>
                  <span aria-hidden="true" className="inline-flex items-center gap-1">
                    Less
                    {levelBg.map((bg) => (
                      <i key={bg} className={`${swatch} ${bg}`} />
                    ))}
                    More
                  </span>
                </div>
              </>
            )
          )}
          <div
            ref={tip}
            aria-hidden="true"
            data-show="false"
            className="pointer-events-none absolute z-[5] -translate-x-1/2 -translate-y-[calc(100%+6px)] rounded-md bg-(--color-tooltip-bg) px-2.5 py-1.5 text-(length:--fs-xs) font-semibold whitespace-nowrap tabular-nums text-(color:--color-tooltip-text) opacity-0 shadow-(shadow:--shadow-tooltip) transition-opacity duration-(--dur-fast) ease-(--ease) data-[show=true]:opacity-100"
          />
        </div>
      </Reveal>
    </div>
  );
}
