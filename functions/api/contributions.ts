// GET /api/contributions: daily GitHub contribution counts for the site owner (D-22).
// The token lives only in the Function's environment (Cloudflare secret, or .dev.vars locally).
import type { Contributions } from "../../src/types/contributions";

interface Env {
  GITHUB_TOKEN?: string;
  GITHUB_LOGIN?: string;
}

interface Context {
  request: Request;
  env: Env;
  waitUntil?: (p: Promise<unknown>) => void;
}

const QUERY = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
  }
}`;

const CACHE_SECONDS = 3600;
const UPSTREAM_TIMEOUT_MS = 5000;

function json(body: unknown, status: number, headers: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...headers },
  });
}

// Error bodies are fixed strings on purpose: no upstream text, no token detail.
const unavailable = () =>
  json({ error: "Contribution data is unavailable" }, 503, { "Cache-Control": "no-store" });

export async function fetchContributions(token: string, login: string): Promise<Contributions> {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "portfolio-contributions", // GitHub rejects requests without one
    },
    body: JSON.stringify({ query: QUERY, variables: { login } }),
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error("upstream status");
  const payload = (await res.json()) as {
    errors?: unknown;
    data?: {
      user: {
        contributionsCollection: {
          contributionCalendar: {
            totalContributions: number;
            weeks: { contributionDays: { date: string; contributionCount: number }[] }[];
          };
        };
      } | null;
    };
  };
  const calendar = payload.data?.user?.contributionsCollection.contributionCalendar;
  if (payload.errors || !calendar) throw new Error("upstream payload");
  return {
    total: calendar.totalContributions,
    weeks: calendar.weeks.map((w) => ({
      days: w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount })),
    })),
    fetchedAt: new Date().toISOString(),
  };
}

export const onRequest = async ({ request, env, waitUntil }: Context): Promise<Response> => {
  if (request.method !== "GET") {
    return json({ error: "Method not allowed" }, 405, { Allow: "GET" });
  }
  if (!env.GITHUB_TOKEN || !env.GITHUB_LOGIN) return unavailable();

  // Cache key ignores the query string so it cannot be used to bypass the cache.
  const cache = (caches as unknown as { default: Cache }).default;
  const key = new Request(new URL(new URL(request.url).pathname, request.url).href);
  const hit = await cache.match(key);
  if (hit) return hit;

  let data: Contributions;
  try {
    data = await fetchContributions(env.GITHUB_TOKEN, env.GITHUB_LOGIN); // login comes from config, never from the request
  } catch {
    return unavailable();
  }
  const response = json(data, 200, { "Cache-Control": `public, max-age=${CACHE_SECONDS}` });
  const store = cache.put(key, response.clone());
  if (waitUntil) waitUntil(store);
  else await store;
  return response;
};
