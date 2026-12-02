// Shared by the Pages Function (functions/api/contributions.ts) and the browser.
export interface ContributionDay {
  /** YYYY-MM-DD */
  date: string;
  count: number;
}

export interface Contributions {
  total: number;
  weeks: { days: ContributionDay[] }[];
  /** ISO timestamp of the GitHub call, so cached copies show their age. */
  fetchedAt: string;
}
