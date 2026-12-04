import { describe, expect, it } from "vitest";
import {
  dayLabel,
  flattenDays,
  isContributions,
  layoutGraph,
  level,
  nextIndex,
  weeksThatFit,
} from "./contributions";

const day = (date: string, count = 1) => ({ date, count });
const range = (start: string, n: number) =>
  Array.from({ length: n }, (_, i) => {
    const [y, m, d] = start.split("-").map(Number);
    return day(new Date(Date.UTC(y, m - 1, d + i)).toISOString().slice(0, 10));
  });

describe("level", () => {
  it.each([
    [0, 0],
    [1, 1],
    [9, 1],
    [10, 2],
    [16, 2],
    [17, 3],
    [23, 3],
    [24, 4],
    [250, 4],
  ])("%i contributions -> level %i", (count, expected) => expect(level(count)).toBe(expected));
});

describe("dayLabel", () => {
  it("pluralizes", () => {
    expect(dayLabel(day("2026-12-02", 4))).toBe("4 contributions on Dec 2");
    expect(dayLabel(day("2026-12-02", 1))).toBe("1 contribution on Dec 2");
    expect(dayLabel(day("2026-01-15", 0))).toBe("0 contributions on Jan 15");
  });
});

describe("weeksThatFit", () => {
  it("is floor((width - 72) / 13) clamped to 8..53", () => {
    expect(weeksThatFit(72 + 13 * 20)).toBe(20);
    expect(weeksThatFit(72 + 13 * 20 + 12)).toBe(20);
    expect(weeksThatFit(100)).toBe(8);
    expect(weeksThatFit(5000)).toBe(53);
  });
});

describe("layoutGraph", () => {
  // 2026-11-29 is a Sunday
  const days = range("2026-11-29", 14);

  it("places a Sunday start in row 0 and wraps weeks into columns", () => {
    const { cells, columns } = layoutGraph(days, 2);
    expect(cells[0]).toMatchObject({ row: 0, col: 0 });
    expect(cells[7]).toMatchObject({ row: 0, col: 1 });
    expect(columns).toBe(2);
  });

  it("offsets a partial first week", () => {
    // 2026-12-02 is a Wednesday: row 3
    const { cells, columns } = layoutGraph([day("2026-12-02"), day("2026-12-03")], 8);
    expect(cells[0].row).toBe(3);
    expect(cells[1].row).toBe(4);
    expect(columns).toBe(1);
  });

  it("keeps only the newest weeks*7 days", () => {
    const many = range("2026-12-01", 30);
    expect(layoutGraph(many, 2).cells).toHaveLength(14);
    expect(layoutGraph(many, 2).cells.at(-1)!.day.date).toBe("2026-12-30");
  });

  it("labels a month on the first Sunday within its first 7 days", () => {
    const { months } = layoutGraph(range("2026-11-29", 8), 8);
    expect(months).toEqual([{ label: "Dec", col: 1 }]);
  });

  it("handles an empty year", () => {
    expect(layoutGraph([], 20)).toEqual({ cells: [], columns: 0, months: [] });
  });
});

describe("nextIndex", () => {
  it("moves a week, a day, and to the ends, clamped", () => {
    expect(nextIndex("ArrowRight", 10, 100)).toBe(17);
    expect(nextIndex("ArrowLeft", 10, 100)).toBe(3);
    expect(nextIndex("ArrowDown", 10, 100)).toBe(11);
    expect(nextIndex("ArrowUp", 10, 100)).toBe(9);
    expect(nextIndex("Home", 10, 100)).toBe(0);
    expect(nextIndex("End", 10, 100)).toBe(99);
    expect(nextIndex("ArrowLeft", 3, 100)).toBe(0);
    expect(nextIndex("ArrowRight", 98, 100)).toBe(99);
    expect(nextIndex("a", 10, 100)).toBeNull();
  });
});

describe("response validation", () => {
  const ok = { total: 1, fetchedAt: "x", weeks: [{ days: [day("2026-12-02")] }] };
  it("accepts the API shape and flattens days in order", () => {
    expect(isContributions(ok)).toBe(true);
    expect(flattenDays(ok)).toEqual([day("2026-12-02")]);
  });
  it.each([
    null,
    {},
    { total: "5", weeks: [] },
    { total: 1, weeks: [{ days: [{ date: "Dec 2", count: 1 }] }] },
    { total: 1, weeks: [{ days: [{ date: "2026-12-02", count: -1 }] }] },
    { total: 1, weeks: [{}] },
  ])("rejects %j", (bad) => expect(isContributions(bad)).toBe(false));
});
