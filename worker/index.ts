interface Env {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
}

interface ContribDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const USERNAME = 'Tharun-Pasumarthi';
const CACHE_TTL_SECONDS = 3600; // Refresh edge cache every hour

const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3B82F6',
  JavaScript: '#FFCE00',
  Python: '#10B981',
  HTML: '#FF5C38',
  CSS: '#A78BFA',
  Kotlin: '#F472B6',
  Java: '#FB923C',
  Rust: '#F87171',
  Dart: '#38BDF8',
};

function computeStreaks(days: ContribDay[]) {
  let longest = 0;
  let running = 0;
  let peak: ContribDay | null = null;

  for (const d of days) {
    if (!peak || d.count > peak.count) peak = d;
    if (d.count > 0) {
      running += 1;
      if (running > longest) longest = running;
    } else {
      running = 0;
    }
  }

  let current = 0;
  let idx = days.length - 1;
  if (idx >= 0 && days[idx].count === 0) idx -= 1;
  while (idx >= 0 && days[idx].count > 0) {
    current += 1;
    idx -= 1;
  }

  return { current, longest, peak };
}

async function fetchLiveGitHub() {
  const headers = { 'User-Agent': 'imtharun-portfolio-worker' };

  const [userRes, contribRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${USERNAME}`, { headers }),
    fetch(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`, { headers }),
    fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100`, { headers }),
  ]);

  let publicRepos: number | null = null;
  if (userRes.ok) {
    const uj = (await userRes.json()) as { public_repos?: number };
    if (typeof uj.public_repos === 'number') publicRepos = uj.public_repos;
  }

  let topLangs: { name: string; count: number; pct: number; color: string }[] = [];
  if (reposRes.ok) {
    const rj = (await reposRes.json()) as { fork?: boolean; language?: string | null }[];
    const counts: Record<string, number> = {};
    let totalOwn = 0;
    for (const repo of rj) {
      if (!repo.fork && repo.language) {
        counts[repo.language] = (counts[repo.language] || 0) + 1;
        totalOwn += 1;
      }
    }
    if (totalOwn > 0) {
      const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
      const top = sorted.slice(0, 5);
      const otherCount = sorted.slice(5).reduce((sum, [, c]) => sum + c, 0);

      topLangs = top.map(([name, count]) => ({
        name,
        count,
        pct: Math.round((count / totalOwn) * 100),
        color: LANG_COLORS[name] ?? '#C8FF3E',
      }));

      if (otherCount > 0) {
        const otherPct = Math.max(0, 100 - topLangs.reduce((s, x) => s + x.pct, 0));
        if (otherPct > 0) {
          topLangs.push({ name: 'Other', count: otherCount, pct: otherPct, color: '#52526B' });
        }
      } else if (topLangs.length > 0) {
        topLangs[0].pct += 100 - topLangs.reduce((s, x) => s + x.pct, 0);
      }
    }
  }

  let contributions: ContribDay[] = [];
  let totalLastYear: number | null = null;
  let currentStreak = 0;
  let longestStreak = 0;
  let peakDay: ContribDay | null = null;

  if (contribRes.ok) {
    const cj = (await contribRes.json()) as {
      total?: { lastYear?: number };
      contributions?: ContribDay[];
    };
    if (Array.isArray(cj.contributions)) {
      contributions = cj.contributions;
      const res = computeStreaks(contributions);
      currentStreak = res.current;
      longestStreak = res.longest;
      peakDay = res.peak;
    }
    if (typeof cj.total?.lastYear === 'number') totalLastYear = cj.total.lastYear;
  }

  return {
    username: USERNAME,
    publicRepos,
    totalLastYear,
    currentStreak,
    longestStreak,
    peakDay,
    topLangs,
    contributions,
    fetchedAt: new Date().toISOString(),
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/github') {
      const cacheKey = new Request(url.toString(), { method: 'GET' });
      const cache = (caches as unknown as { default: Cache }).default;

      const cached = await cache.match(cacheKey);
      if (cached) return cached;

      try {
        const payload = await fetchLiveGitHub();
        const response = Response.json(payload, {
          headers: {
            'Cache-Control': `public, max-age=${CACHE_TTL_SECONDS}, s-maxage=${CACHE_TTL_SECONDS}`,
          },
        });
        await cache.put(cacheKey, response.clone());
        return response;
      } catch (err) {
        console.log(JSON.stringify({ level: 'error', msg: 'github_fetch_failed', error: String(err) }));
        return Response.json({ error: 'Unable to fetch GitHub activity' }, { status: 502 });
      }
    }

    return env.ASSETS.fetch(request);
  },
};
