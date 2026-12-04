import type { ContributionDay, Contributions } from "@/types/contributions";

// Graph geometry (handoff: 10px cells, 3px gap, like GitHub).
export const CELL = 10;
export const GAP = 3;
const LABEL_SPACE = 72; // weekday labels plus breathing room
const MIN_WEEKS = 8;
const MAX_WEEKS = 53;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Upper bounds of levels 0 to 3; anything above is level 4. Matches the shading on the GitHub profile (0, 1-9, 10-16, 17-23, 24+). */
const LEVEL_MAX = [0, 9, 16, 23];

export function level(count: number): 0 | 1 | 2 | 3 | 4 {
  const i = LEVEL_MAX.findIndex((max) => count <= max);
  return (i === -1 ? 4 : i) as 0 | 1 | 2 | 3 | 4;
}

const parts = (date: string) => {
  const [y, m, d] = date.split("-").map(Number);
  return { y, m, d };
};

/** "4 contributions on Dec 2". Used for both the tooltip and the aria-label. */
export function dayLabel({ date, count }: ContributionDay): string {
  const { m, d } = parts(date);
  return `${count} contribution${count === 1 ? "" : "s"} on ${MONTHS[m - 1]} ${d}`;
}

/** Weeks that fit the container width, newest on the right. */
export function weeksThatFit(containerWidth: number): number {
  const fit = Math.floor((containerWidth - LABEL_SPACE) / (CELL + GAP));
  return Math.max(MIN_WEEKS, Math.min(MAX_WEEKS, fit));
}

export interface Cell {
  day: ContributionDay;
  row: number; // weekday, Sunday = 0
  col: number; // week column, 0-based
}

export interface GraphLayout {
  cells: Cell[];
  columns: number;
  months: { label: string; col: number }[];
}

/** Lays out the last `weeks` weeks of days. The first column may be partial. */
export function layoutGraph(all: ContributionDay[], weeks: number): GraphLayout {
  const days = all.slice(-(weeks * 7));
  if (days.length === 0) return { cells: [], columns: 0, months: [] };
  const offset = new Date(...ymd(days[0].date)).getDay();
  const months: GraphLayout["months"] = [];
  let lastMonth = -1;
  const cells = days.map((day, i) => {
    const col = Math.floor((i + offset) / 7);
    const row = (i + offset) % 7;
    const { m, d } = parts(day.date);
    if (row === 0 && m !== lastMonth && d <= 7) {
      lastMonth = m;
      months.push({ label: MONTHS[m - 1], col });
    }
    return { day, row, col };
  });
  return { cells, columns: Math.floor((days.length - 1 + offset) / 7) + 1, months };
}

const ymd = (date: string): [number, number, number] => {
  const { y, m, d } = parts(date);
  return [y, m - 1, d]; // local calendar date, so the weekday never shifts with time zone
};

/** Next focus index for arrow, Home and End keys; null for other keys. */
export function nextIndex(key: string, i: number, length: number): number | null {
  const step: Record<string, number> = {
    ArrowRight: 7,
    ArrowLeft: -7,
    ArrowDown: 1,
    ArrowUp: -1,
    Home: -i,
    End: length - 1 - i,
  };
  return key in step ? Math.min(Math.max(i + step[key], 0), length - 1) : null;
}

export function flattenDays(data: Contributions): ContributionDay[] {
  return data.weeks.flatMap((w) => w.days);
}

/** Trust boundary: the API response is validated before the graph uses it. */
export function isContributions(v: unknown): v is Contributions {
  const c = v as Contributions;
  return (
    typeof c?.total === "number" &&
    Array.isArray(c.weeks) &&
    c.weeks.every(
      (w) =>
        Array.isArray(w?.days) &&
        w.days.every(
          (d) =>
            typeof d?.count === "number" &&
            d.count >= 0 &&
            typeof d.date === "string" &&
            /^\d{4}-\d{2}-\d{2}$/.test(d.date),
        ),
    )
  );
}
