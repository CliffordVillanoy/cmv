// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { onRequest } from "./contributions";

const env = { GITHUB_TOKEN: "ghp_secret_token_value", GITHUB_LOGIN: "cliffordvillanoy" };
const call = (init?: RequestInit, e: typeof env | Record<string, never> = env, qs = "") =>
  onRequest({ request: new Request(`https://site.test/api/contributions${qs}`, init), env: e });

const githubOk = {
  data: {
    user: {
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: 5,
          weeks: [
            { contributionDays: [{ date: "2026-11-29", contributionCount: 2 }] },
            {
              contributionDays: [
                { date: "2026-12-01", contributionCount: 3 },
                { date: "2026-12-02", contributionCount: 0 },
              ],
            },
          ],
        },
      },
    },
  },
};

let fetchMock: ReturnType<typeof vi.fn>;

beforeEach(() => {
  const store = new Map<string, Response>();
  vi.stubGlobal("caches", {
    default: {
      match: async (req: Request) => store.get(req.url)?.clone(),
      put: async (req: Request, res: Response) => void store.set(req.url, res),
    },
  });
  fetchMock = vi.fn(async () => new Response(JSON.stringify(githubOk), { status: 200 }));
  vi.stubGlobal("fetch", fetchMock);
});
afterEach(() => vi.unstubAllGlobals());

describe("/api/contributions", () => {
  it("rejects non-GET with 405", async () => {
    const res = await call({ method: "POST" });
    expect(res.status).toBe(405);
    expect(res.headers.get("Allow")).toBe("GET");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns 503 without a token and never calls GitHub", async () => {
    const res = await call(undefined, {});
    expect(res.status).toBe(503);
    expect(await res.json()).toEqual({ error: "Contribution data is unavailable" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("maps the GitHub calendar to the shared shape", async () => {
    const res = await call();
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toBe("application/json");
    expect(res.headers.get("Cache-Control")).toBe("public, max-age=3600");
    const body = await res.json();
    expect(body.total).toBe(5);
    expect(body.weeks).toEqual([
      { days: [{ date: "2026-11-29", count: 2 }] },
      {
        days: [
          { date: "2026-12-01", count: 3 },
          { date: "2026-12-02", count: 0 },
        ],
      },
    ]);
    expect(new Date(body.fetchedAt).toString()).not.toBe("Invalid Date");
  });

  it("sends the token to GitHub only, and uses the configured login, not the query string", async () => {
    await call(undefined, env, "?login=someone-else");
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.github.com/graphql");
    expect(init.headers.Authorization).toBe(`Bearer ${env.GITHUB_TOKEN}`);
    expect(JSON.parse(init.body).variables).toEqual({ login: "cliffordvillanoy" });
  });

  it("serves repeat requests from cache without calling GitHub again, even with a new query string", async () => {
    await call();
    await call(undefined, env, "?bust=1");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("never leaks the token or upstream detail on failure", async () => {
    const failures: [string, () => Promise<Response>][] = [
      ["401", async () => new Response("Bad credentials ghp_secret_token_value", { status: 401 })],
      ["500", async () => new Response("boom", { status: 500 })],
      [
        "graphql errors",
        async () => new Response(JSON.stringify({ errors: [{ message: "rate limited" }] })),
      ],
      ["null user", async () => new Response(JSON.stringify({ data: { user: null } }))],
      ["network", async () => Promise.reject(new Error("socket ghp_secret_token_value"))],
    ];
    for (const [name, impl] of failures) {
      fetchMock.mockImplementationOnce(impl);
      const res = await call();
      const text = await res.text();
      expect(res.status, name).toBe(503);
      expect(res.headers.get("Cache-Control"), name).toBe("no-store");
      expect(text, name).toBe(JSON.stringify({ error: "Contribution data is unavailable" }));
    }
  });
});
