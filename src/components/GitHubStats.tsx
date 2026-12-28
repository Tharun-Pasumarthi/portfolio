import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ArrowUpRight, Flame, GitCommitHorizontal, FolderGit2, Zap } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContribDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface LangStat {
  name: string;
  count: number;
  pct: number;
  color: string;
}

interface GitHubData {
  publicRepos: number;
  totalLastYear: number;
  currentStreak: number;
  longestStreak: number;
  peakDay: ContribDay | null;
  topLangs: LangStat[];
  contributions: ContribDay[];
  live: boolean;
}

const USERNAME = 'Tharun-Pasumarthi';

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

const FALLBACK_LANGS: LangStat[] = [
  { name: 'HTML', count: 10, pct: 23, color: '#FF5C38' },
  { name: 'TypeScript', count: 9, pct: 20, color: '#3B82F6' },
  { name: 'Python', count: 7, pct: 16, color: '#10B981' },
  { name: 'JavaScript', count: 6, pct: 14, color: '#FFCE00' },
  { name: 'CSS', count: 5, pct: 11, color: '#A78BFA' },
  { name: 'Other', count: 7, pct: 16, color: '#52526B' },
];

function computeStreaks(days: ContribDay[]): { current: number; longest: number; peak: ContribDay | null } {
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

function formatDate(dateStr: string): string {
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

const LEVEL_COLORS: Record<number, string> = {
  0: '#1A1A26',
  1: '#3B159F',
  2: '#5214FF',
  3: '#8B63FF',
  4: '#FFCE00',
};

export function GitHubStats() {
  const [data, setData] = useState<GitHubData>({
    publicRepos: 61,
    totalLastYear: 775,
    currentStreak: 27,
    longestStreak: 27,
    peakDay: null,
    topLangs: FALLBACK_LANGS,
    contributions: [],
    live: false,
  });
  const [hovered, setHovered] = useState<ContribDay | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        // 1. Prefer Cloudflare Worker edge-cached endpoint (zero client rate limits!)
        const edgeRes = await fetch('/api/github');
        if (edgeRes.ok) {
          const contentType = edgeRes.headers.get('content-type') ?? '';
          if (contentType.includes('application/json')) {
            const payload = (await edgeRes.json()) as {
              publicRepos?: number | null;
              totalLastYear?: number | null;
              currentStreak?: number;
              longestStreak?: number;
              peakDay?: ContribDay | null;
              topLangs?: LangStat[];
              contributions?: ContribDay[];
            };
            if (active && Array.isArray(payload.contributions) && payload.contributions.length > 0) {
              setData({
                publicRepos: payload.publicRepos ?? 61,
                totalLastYear: payload.totalLastYear ?? 775,
                currentStreak: payload.currentStreak ?? 0,
                longestStreak: payload.longestStreak ?? 0,
                peakDay: payload.peakDay ?? null,
                topLangs: payload.topLangs && payload.topLangs.length > 0 ? payload.topLangs : FALLBACK_LANGS,
                contributions: payload.contributions,
                live: true,
              });
              return;
            }
          }
        }

        // 2. Fallback to direct public APIs during plain local `vite dev`
        const [userRes, contribRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${USERNAME}`),
          fetch(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`),
          fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100`),
        ]);

        let publicRepos = 61;
        if (userRes.ok) {
          const uj = (await userRes.json()) as { public_repos?: number };
          if (typeof uj.public_repos === 'number') publicRepos = uj.public_repos;
        }

        let topLangs: LangStat[] = FALLBACK_LANGS;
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

            const stats: LangStat[] = top.map(([name, count]) => ({
              name,
              count,
              pct: Math.round((count / totalOwn) * 100),
              color: LANG_COLORS[name] ?? '#C8FF3E',
            }));

            if (otherCount > 0) {
              const topPctSum = stats.reduce((s, x) => s + x.pct, 0);
              const otherPct = Math.max(0, 100 - topPctSum);
              if (otherPct > 0) {
                stats.push({
                  name: 'Other',
                  count: otherCount,
                  pct: otherPct,
                  color: '#52526B',
                });
              }
            } else if (stats.length > 0) {
              // Ensure exact 100% total after rounding
              const diff = 100 - stats.reduce((s, x) => s + x.pct, 0);
              stats[0].pct += diff;
            }

            topLangs = stats;
          }
        }

        let contributions: ContribDay[] = [];
        let totalLastYear = 775;
        let currentStreak = 27;
        let longestStreak = 27;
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
          if (typeof cj.total?.lastYear === 'number') {
            totalLastYear = cj.total.lastYear;
          }
        }

        if (active) {
          setData({
            publicRepos,
            totalLastYear,
            currentStreak,
            longestStreak,
            peakDay,
            topLangs,
            contributions,
            live: contribRes.ok,
          });
        }
      } catch {
        // Keep verified fallback snapshot gracefully
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  // Group contributions into weekly columns (Sun -> Sat)
  const weeks = useMemo(() => {
    if (data.contributions.length === 0) return [];
    const cols: (ContribDay | null)[][] = [];
    const firstDate = new Date(`${data.contributions[0].date}T00:00:00`);
    const leadingBlanks = Number.isNaN(firstDate.getTime()) ? 0 : firstDate.getDay();

    let currentWeek: (ContribDay | null)[] = Array(leadingBlanks).fill(null);

    for (const day of data.contributions) {
      currentWeek.push(day);
      if (currentWeek.length === 7) {
        cols.push(currentWeek);
        currentWeek = [];
      }
    }

    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) currentWeek.push(null);
      cols.push(currentWeek);
    }

    return cols;
  }, [data.contributions]);

  const monthLabels = useMemo(() => {
    const labels: { col: number; text: string }[] = [];
    let lastMonth = -1;
    weeks.forEach((week, col) => {
      const valid = week.find(Boolean);
      if (!valid) return;
      const m = new Date(`${valid.date}T00:00:00`).getMonth();
      if (m !== lastMonth) {
        labels.push({
          col,
          text: new Date(`${valid.date}T00:00:00`).toLocaleDateString('en-US', { month: 'short' }),
        });
        lastMonth = m;
      }
    });
    return labels;
  }, [weeks]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl border border-white/15 bg-white/[0.03] p-6 sm:p-8"
    >
      {/* Top row */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#5214FF] text-white">
            <Github className="w-5 h-5" />
          </span>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFCE00]">
              Live GitHub Activity
            </p>
            <p className="font-sans text-xs text-white/60">
              @{USERNAME} · {data.live ? 'Synced live' : 'Snapshot'}
            </p>
          </div>
        </div>

        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="OPEN ↗"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 hover:border-[#FFCE00] hover:text-[#FFCE00] px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-white transition-colors"
        >
          View Profile
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Key metrics row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <div className="rounded-2xl bg-black/50 border border-white/10 p-4">
          <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-white/55">
            <FolderGit2 className="w-3.5 h-3.5 text-[#5214FF]" />
            Public Repos
          </p>
          <p className="mt-1.5 font-display text-3xl sm:text-4xl text-white">
            {data.publicRepos}
          </p>
        </div>

        <div className="rounded-2xl bg-black/50 border border-white/10 p-4">
          <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-white/55">
            <Flame className="w-3.5 h-3.5 text-[#FFCE00]" />
            Current Streak
          </p>
          <p className="mt-1.5 font-display text-3xl sm:text-4xl text-[#FFCE00]">
            {loading && !data.live ? '—' : `${data.currentStreak}d`}
          </p>
        </div>

        <div className="rounded-2xl bg-black/50 border border-white/10 p-4">
          <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-white/55">
            <Flame className="w-3.5 h-3.5 text-[#FF5C38]" />
            Longest Streak
          </p>
          <p className="mt-1.5 font-display text-3xl sm:text-4xl text-white">
            {loading && !data.live ? '—' : `${data.longestStreak}d`}
          </p>
        </div>

        <div className="rounded-2xl bg-black/50 border border-white/10 p-4">
          <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-white/55">
            <GitCommitHorizontal className="w-3.5 h-3.5 text-[#10B981]" />
            Last 12 Months
          </p>
          <p className="mt-1.5 font-display text-3xl sm:text-4xl text-white">
            {data.totalLastYear}
          </p>
        </div>
      </div>

      {/* Main balanced row: Full-stretch Heatmap + Top Languages & Peak Day panel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        {/* Heatmap column */}
        <div className="xl:col-span-8 rounded-2xl bg-black/45 border border-white/10 p-4 sm:p-5 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-mono text-[11px] text-white/75 min-h-[16px]">
              {hovered
                ? `${hovered.count} contribution${hovered.count === 1 ? '' : 's'} on ${formatDate(hovered.date)}`
                : 'Hover any square to inspect daily activity'}
            </span>
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-white/45">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((lvl) => (
                <span
                  key={lvl}
                  className="h-2.5 w-2.5 rounded-[3px]"
                  style={{ backgroundColor: LEVEL_COLORS[lvl] }}
                />
              ))}
              <span>More</span>
            </div>
          </div>

          <div className="overflow-x-auto pb-1" data-lenis-prevent>
            {weeks.length > 0 ? (
              <div className="min-w-[660px] w-full">
                {/* Month labels */}
                <div
                  className="grid gap-[3px] mb-1.5"
                  style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
                >
                  {weeks.map((_, idx) => {
                    const found = monthLabels.find((m) => m.col === idx);
                    return (
                      <span
                        key={idx}
                        className="font-mono text-[9px] text-white/40 whitespace-nowrap overflow-visible"
                      >
                        {found && idx % 2 === 0 ? found.text : found && idx > 0 ? found.text : ''}
                      </span>
                    );
                  })}
                </div>

                {/* Responsive fluid grid filling full card width */}
                <div
                  className="grid gap-[3px]"
                  style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
                >
                  {weeks.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-[3px]">
                      {week.map((day, dIdx) =>
                        day ? (
                          <button
                            key={day.date}
                            type="button"
                            onMouseEnter={() => setHovered(day)}
                            onMouseLeave={() => setHovered(null)}
                            onFocus={() => setHovered(day)}
                            aria-label={`${day.count} contributions on ${day.date}`}
                            className="w-full aspect-square rounded-[2.5px] transition-transform duration-150 hover:scale-125 focus:scale-125 focus:outline-none cursor-pointer"
                            style={{ backgroundColor: LEVEL_COLORS[day.level] ?? LEVEL_COLORS[0] }}
                          />
                        ) : (
                          <span key={`blank-${wIdx}-${dIdx}`} className="w-full aspect-square" />
                        )
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="h-[112px] flex items-center justify-center font-mono text-xs text-white/50">
                {loading
                  ? 'Loading live contribution heatmap…'
                  : 'Heatmap unavailable offline — visit GitHub profile above.'}
              </div>
            )}
          </div>
        </div>

        {/* Right Companion Panel: Top Languages + Peak Day (fills space cleanly!) */}
        <div className="xl:col-span-4 rounded-2xl bg-black/45 border border-white/10 p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFCE00] mb-3">
              Top Languages (Own Repos)
            </p>
            {/* Stacked bar (always sums cleanly to 100% edge-to-edge) */}
            <div className="flex h-3 w-full overflow-hidden rounded-full bg-white/10 mb-4">
              {data.topLangs.map((lang) => (
                <div
                  key={lang.name}
                  title={`${lang.name}: ${lang.pct}% (${lang.count} repos)`}
                  className="h-full border-r border-black/40 last:border-r-0 transition-all duration-500"
                  style={{ flexGrow: lang.pct, backgroundColor: lang.color }}
                />
              ))}
            </div>
            {/* Language legend pills */}
            <div className="flex flex-wrap gap-x-3 gap-y-2">
              {data.topLangs.map((lang) => (
                <div key={lang.name} className="flex items-center gap-1.5 font-mono text-[11px]">
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: lang.color }}
                  />
                  <span className="text-white/90">{lang.name}</span>
                  <span className="text-white/45">{lang.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFCE00] text-black">
                <Zap className="w-4 h-4 fill-black" />
              </span>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-widest text-white/50">
                  Peak Day
                </p>
                <p className="font-sans text-xs text-white/80">
                  {data.peakDay ? formatDate(data.peakDay.date) : 'Last 12 months'}
                </p>
              </div>
            </div>
            <span className="font-display text-2xl text-[#FFCE00]">
              {data.peakDay ? `${data.peakDay.count}` : '40'}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
