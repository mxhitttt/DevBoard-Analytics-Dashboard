
import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertCircle,
  CalendarDays,
  LoaderCircle,
  TrendingUp,
} from "lucide-react";

import {
  getGitHubContributions,
  type GitHubContribution,
} from "../../services/github";

interface Props {
  username: string;
}

const levels = [
  "bg-[#ebedf0] dark:bg-[#21262d]",
  "bg-[#9be9a8] dark:bg-[#0e4429]",
  "bg-[#40c463] dark:bg-[#006d32]",
  "bg-[#30a14e] dark:bg-[#26a641]",
  "bg-[#216e39] dark:bg-[#39d353]",
];

const weekdayLabels = [
  "",
  "Mon",
  "",
  "Wed",
  "",
  "Fri",
  "",
];

function ContributionGraph({ username }: Props) {
  const [days, setDays] = useState<GitHubContribution[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadContributions() {
      setLoading(true);
      setError("");
      setDays([]);
      setTotal(0);

      try {
        const result = await getGitHubContributions(username);

        if (!active) return;

        setDays(result.contributions);

        setTotal(
          result.total.lastYear ??
           result.contributions.reduce<number>(
  (sum: number, day: GitHubContribution) => sum + day.count,
  0
)
        );
      } catch (err) {
        if (!active) return;

        setError(
          err instanceof Error
            ? err.message
            : "Unable to load contribution data."
        );
      } finally {
        if (active) setLoading(false);
      }
    }

    if (username) {
      loadContributions();
    } else {
      setLoading(false);
    }

    return () => {
      active = false;
    };
  }, [username]);

  const weeks = useMemo(() => {
    if (!days.length) return [];

    const firstDate = new Date(`${days[0].date}T00:00:00Z`);
    const offset = (firstDate.getUTCDay() + 6) % 7;

    const calendar: (GitHubContribution | null)[] = [
      ...Array.from({ length: offset }, () => null),
      ...days,
    ];

    const result: (GitHubContribution | null)[][] = [];

    for (let i = 0; i < calendar.length; i += 7) {
      result.push(calendar.slice(i, i + 7));
    }

    return result;
  }, [days]);

  const monthLabels = useMemo(() => {
    return weeks.map((week, index) => {
      const firstDay = week.find((day) => day !== null);

      if (!firstDay) return "";

      const date = new Date(`${firstDay.date}T00:00:00Z`);

      if (date.getUTCDate() <= 7 || index === 0) {
        return date.toLocaleDateString("en-US", {
          month: "short",
          timeZone: "UTC",
        });
      }

      return "";
    });
  }, [weeks]);

  const activeDays = days.filter((day) => day.count > 0).length;

  const bestDay = days.reduce(
    (best, day) => Math.max(best, day.count),
    0
  );

  const currentYear = new Date().getFullYear();

  return (
    <section className="mt-5 overflow-hidden rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] shadow-sm">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-primary)] p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#238636]/10 text-[#3FB950]">
            <Activity size={20} />
          </div>

          <div>
            <h2 className="text-base font-bold tracking-tight text-[var(--text-primary)]">
              Contribution Activity
            </h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              A visual history of public GitHub contributions.
            </p>
          </div>
        </div>

        <div className="flex w-fit items-center gap-2 rounded-lg border border-[var(--border-primary)] px-3 py-2">
          <CalendarDays size={14} className="text-[#3FB950]" />
          <span className="text-xs font-medium text-[var(--text-secondary)]">
            Last 12 months
          </span>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex min-h-64 flex-col items-center justify-center gap-3">
          <LoaderCircle size={25} className="animate-spin text-[#3FB950]" />
          <p className="text-sm text-[var(--text-muted)]">
            Loading contribution history...
          </p>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="flex min-h-56 flex-col items-center justify-center px-5 text-center">
          <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-red-500/10 text-red-500">
            <AlertCircle size={20} />
          </div>
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            Contribution data unavailable
          </p>
          <p className="mt-2 max-w-sm text-xs leading-5 text-[var(--text-muted)]">
            {error}
          </p>
        </div>
      )}

      {/* Graph */}
      {!loading && !error && days.length > 0 && (
        <div className="p-5 sm:p-6">

          {/* Summary */}
          <div className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] p-4">
              <p className="text-xs text-[var(--text-muted)]">
                Total contributions
              </p>

              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  {total.toLocaleString()}
                </span>
                <span className="text-[10px] text-[var(--text-muted)]">
                  last year
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] p-4">
              <p className="text-xs text-[var(--text-muted)]">
                Active days
              </p>

              <div className="mt-2 flex items-center gap-2">
                <span className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  {activeDays.toLocaleString()}
                </span>
                <TrendingUp size={16} className="text-[#3FB950]" />
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] p-4">
              <p className="text-xs text-[var(--text-muted)]">
                Most contributions in one day
              </p>

              <p className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                {bestDay.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Calendar */}
          <div className="rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-xs font-semibold text-[var(--text-secondary)]">
                Contribution calendar
              </p>
              <span className="text-[10px] text-[var(--text-muted)]">
                {currentYear}
              </span>
            </div>

            <div className="overflow-x-auto pb-3">
              <div className="w-max min-w-full">

                {/* Month labels */}
                <div className="mb-2 flex">
                  <div className="w-8 shrink-0" />

                  <div className="flex gap-[4px]">
                    {monthLabels.map((month, index) => (
                      <div
                        key={index}
                        className="w-[13px] shrink-0 text-[10px] text-[var(--text-muted)]"
                      >
                        {month}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Weekday labels + cells */}
                <div className="flex gap-2">
                  <div className="grid w-6 shrink-0 grid-rows-7 gap-[4px]">
                    {weekdayLabels.map((label, index) => (
                      <span
                        key={index}
                        className="flex h-[12px] items-center text-[9px] text-[var(--text-muted)]"
                      >
                        {label}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-[4px]">
                    {weeks.map((week, weekIndex) => (
                      <div
                        key={weekIndex}
                        className="grid grid-rows-7 gap-[4px]"
                      >
                        {Array.from({ length: 7 }).map((_, dayIndex) => {
                          const day = week[dayIndex];

                          return (
                            <div
                              key={day?.date ?? `empty-${weekIndex}-${dayIndex}`}
                              title={
                                day
                                  ? `${day.count} contributions on ${day.date}`
                                  : undefined
                              }
                              className={`size-[12px] rounded-[3px] transition-all duration-150 ${
                                day
                                  ? `${levels[day.level] ?? levels[0]} hover:ring-2 hover:ring-[#3FB950]/60 hover:ring-offset-1 hover:ring-offset-[var(--bg-primary)]`
                                  : "bg-transparent"
                              }`}
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-primary)] pt-4">
              <p className="text-[10px] text-[var(--text-muted)]">
                Each square represents one day of activity.
              </p>

              <div className="flex items-center gap-1.5">
                <span className="mr-1 text-[10px] text-[var(--text-muted)]">
                  Less
                </span>

                {levels.map((level) => (
                  <span
                    key={level}
                    className={`size-[11px] rounded-[3px] ${level}`}
                  />
                ))}

                <span className="ml-1 text-[10px] text-[var(--text-muted)]">
                  More
                </span>
              </div>
            </div>
          </div>

          {/* Data note */}
          <p className="mt-4 text-[10px] leading-5 text-[var(--text-muted)]">
            Source: Third-party GitHub contribution service.
            Data may be cached and may not include private contributions.
          </p>
        </div>
      )}

      {!loading && !error && days.length === 0 && (
        <div className="flex min-h-48 items-center justify-center text-sm text-[var(--text-muted)]">
          No contribution records are available.
        </div>
      )}
    </section>
  );
}

export default ContributionGraph;
