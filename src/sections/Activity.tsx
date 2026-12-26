
import { useState } from "react";
import {
  Activity as ActivityIcon,
  AlertCircle,
  CalendarDays,
  Check,
  GitCommitHorizontal,
  Clock3,
  ExternalLink,
  GitBranch,
} from "lucide-react";

import { useGitHub } from "../context/GitHubContext";
import type { GitHubCommit } from "../services/github";

function formatCommitDate(date: string) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsedDate);
}

function formatShortDate(date: string) {
  const parsedDate = new Date(`${date}T12:00:00`);

  if (Number.isNaN(parsedDate.getTime())) return date;

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
}

function formatCommitTime(date: string) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Time unavailable";
  }

  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(parsedDate);
}

function getDateKey(date: string) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return null;

  const year = parsedDate.getFullYear();
  const month = String(parsedDate.getMonth() + 1).padStart(2, "0");
  const day = String(parsedDate.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function groupCommitsByDate(commits: GitHubCommit[]) {
  const groups = new Map<string, GitHubCommit[]>();

  for (const commit of commits) {
    const dateKey = getDateKey(commit.date);

    if (!dateKey) continue;

    const existing = groups.get(dateKey) ?? [];
    existing.push(commit);
    groups.set(dateKey, existing);
  }

  return Array.from(groups.entries())
    .map(([date, dateCommits]) => ({
      date,
      commits: dateCommits.sort(
        (a, b) =>
          new Date(b.date).getTime() - new Date(a.date).getTime()
      ),
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

function Activity() {
  const {
    username,
    profile,
    commits,
    commitTotalCount,
    commitsIncomplete,
    commitsError,
    loading,
    error,
  } = useGitHub();

  const [selectedDate, setSelectedDate] = useState("");

  const groupedCommits = groupCommitsByDate(commits);

  const selectedGroup =
    groupedCommits.find((group) => group.date === selectedDate) ??
    groupedCommits[0];

  const lastCommit = commits.length > 0 ? commits[0] : null;

  return (
    <section
      id="activity"
      className="mx-auto max-w-[1540px] px-4 py-20 sm:px-6 lg:px-10"
    >
      {/* Section heading */}
      <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-green-500">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
            Developer insights
          </div>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Activity
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--text-muted)] sm:text-base">
            A closer look at recent commits, development progress
            and repository activity.
          </p>
        </div>

        {profile && (
          <a
            href={profile.user.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-[var(--border-primary)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition hover:border-green-500/40 hover:text-green-500"
          >
            @{username}
            <ExternalLink size={14} />
          </a>
        )}
      </div>

      {/* Loading state */}
      {loading && (
        <div className="space-y-5" aria-label="Loading activity">
          <div className="grid gap-4 sm:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="h-32 animate-pulse rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)]"
              />
            ))}
          </div>

          <div className="h-72 animate-pulse rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)]" />
        </div>
      )}

      {/* Main error */}
      {!loading && error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-red-500/20 bg-red-500/5 p-5 text-sm text-red-500"
        >
          <AlertCircle size={19} className="mt-0.5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {/* Empty profile state */}
      {!loading && !error && !profile && (
        <div className="rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] px-6 py-16 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-green-500/10 text-green-500">
            <ActivityIcon size={25} />
          </div>

          <h3 className="mt-5 text-lg font-semibold">
            Developer activity
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-[var(--text-muted)]">
            Search a GitHub username in the Overview section to
            explore their public commits and development activity.
          </p>
        </div>
      )}

      {/* Activity content */}
      {!loading && !error && profile && (
        <div>
          {/* Stats */}
          <div className="mb-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-5 transition-colors hover:border-green-500/30 sm:p-6">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[var(--text-muted)]">
                  Matching commits
                </p>
                <GitCommitHorizontal
                  size={19}
                  className="text-green-500"
                />
              </div>

              <p className="mt-5 text-3xl font-bold tracking-tight tabular-nums">
                {commitTotalCount.toLocaleString("en-IN")}
              </p>

              <p className="mt-2 text-xs text-[var(--text-muted)]">
                Total results reported by GitHub
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-5 transition-colors hover:border-green-500/30 sm:p-6">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[var(--text-muted)]">
                  Commits retrieved
                </p>
                <GitBranch
                  size={19}
                  className="text-green-500"
                />
              </div>

              <p className="mt-5 text-3xl font-bold tracking-tight tabular-nums">
                {commits.length.toLocaleString("en-IN")}
              </p>

              <p className="mt-2 text-xs text-[var(--text-muted)]">
                Individual commit records loaded
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-5 transition-colors hover:border-green-500/30 sm:p-6">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[var(--text-muted)]">
                  Last commit
                </p>
                <Clock3 size={19} className="text-green-500" />
              </div>

              <p className="mt-5 text-2xl font-bold tracking-tight tabular-nums">
                {lastCommit
                  ? formatCommitTime(lastCommit.date)
                  : "Unavailable"}
              </p>

              <p className="mt-2 text-xs text-[var(--text-muted)]">
                {lastCommit
                  ? formatCommitDate(lastCommit.date)
                  : "No matching commit received"}
              </p>
            </div>
          </div>

          {/* Commit section heading */}
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="text-xl font-bold tracking-tight">
                Commit history
              </h3>
              <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                Select a date to inspect its individual commits.
              </p>
            </div>

            {commits.length > 0 && (
              <p className="text-xs text-[var(--text-muted)]">
                {groupedCommits.length} active{" "}
                {groupedCommits.length === 1 ? "day" : "days"}
              </p>
            )}
          </div>

          {/* Commit API error */}
          {commitsError ? (
            <div
              role="alert"
              className="rounded-2xl border border-red-500/20 bg-red-500/5 p-5"
            >
              <div className="flex items-start gap-3 text-red-500">
                <AlertCircle size={19} className="mt-0.5 shrink-0" />
                <div>
                  <h4 className="font-semibold">
                    Unable to load commit history
                  </h4>
                  <p className="mt-1 text-sm leading-6">
                    {commitsError}
                  </p>
                </div>
              </div>
            </div>
          ) : commits.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] px-6 py-14 text-center">
              <GitCommitHorizontal
                size={30}
                className="mx-auto text-[var(--text-muted)]"
              />

              <h3 className="mt-4 font-semibold">
                No matching public commits
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-[var(--text-muted)]">
                GitHub did not return matching commit records for
                this account. This does not necessarily mean the
                developer has never made a commit.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 lg:grid-cols-[290px_minmax(0,1fr)]">
              {/* Date list */}
              <aside className="h-fit overflow-hidden rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)]">
                <div className="border-b border-[var(--border-primary)] px-5 py-4">
                  <div className="flex items-center gap-2.5">
                    <CalendarDays
                      size={17}
                      className="text-green-500"
                    />
                    <h4 className="font-semibold">
                      Activity dates
                    </h4>
                  </div>

                  <p className="mt-1.5 text-xs text-[var(--text-muted)]">
                    Browse commits by day
                  </p>
                </div>

                <div className="max-h-[560px] space-y-1 overflow-y-auto p-2">
                  {groupedCommits.map((group) => {
                    const isSelected =
                      selectedGroup?.date === group.date;

                    return (
                      <button
                        key={group.date}
                        type="button"
                        onClick={() => setSelectedDate(group.date)}
                        aria-pressed={isSelected}
                        className={`group flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-left transition ${
                          isSelected
                            ? "bg-green-500/10 text-green-500"
                            : "text-[var(--text-secondary)] hover:bg-[var(--bg-primary)]"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`h-2 w-2 shrink-0 rounded-full ${
                              isSelected
                                ? "bg-green-500"
                                : "bg-[var(--border-primary)] group-hover:bg-green-800/60"
                            }`}
                          />

                          <span className="truncate text-sm font-medium">
                            {formatShortDate(group.date)}
                          </span>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <span
                            className={`text-xs tabular-nums ${
                              isSelected
                                ? "font-semibold text-green-500"
                                : "text-[var(--text-muted)]"
                            }`}
                          >
                            {group.commits.length}
                          </span>

                          {isSelected && <Check size={14} />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </aside>

              {/* Selected date panel */}
              <div className="min-w-0 overflow-hidden rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)]">
                {selectedGroup && (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-primary)] px-5 py-5 sm:px-6">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                          Selected activity
                        </p>

                        <h4 className="mt-1.5 text-lg font-bold">
                          {formatCommitDate(
                            selectedGroup.commits[0].date
                          )}
                        </h4>
                      </div>

                      <div className="text-right">
                        <p className="text-2xl font-bold tabular-nums text-green-500">
                          {selectedGroup.commits.length}
                        </p>
                        <p className="text-xs text-[var(--text-muted)]">
                          {selectedGroup.commits.length === 1
                            ? "commit"
                            : "commits"}
                        </p>
                      </div>
                    </div>

                    <div className="divide-y divide-[var(--border-primary)]">
                    {selectedGroup.commits.map((commit) => (
                        <article
                          key={`${commit.repository.full_name}-${commit.sha}`}
                          className="group flex gap-4 px-5 py-5 transition-colors hover:bg-[var(--bg-primary)] sm:px-6"
                        >
                          <div className="relative flex shrink-0 flex-col items-center">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/10 text-green-500">
                              <GitCommitHorizontal size={18} />
                            </div>
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                              <p className="break-words text-sm font-medium leading-6 text-[var(--text-primary)] transition-colors group-hover:text-green-500">
                                {commit.message.split("\n")[0] ||
                                  "Commit message unavailable"}
                              </p>

                              <span className="flex shrink-0 items-center gap-1.5 text-xs text-[var(--text-muted)]">
                                <Clock3 size={13} />
                                {formatCommitTime(commit.date)}
                              </span>
                            </div>

                            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2">
                              <a
                                href={commit.repository.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex max-w-full items-center gap-1.5 break-all text-xs text-[var(--text-muted)] transition hover:text-green-500"
                              >
                                <GitBranch size={12} />
                                {commit.repository.full_name}
                              </a>

                              <a
                                href={commit.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] transition hover:text-green-500"
                              >
                                {commit.sha.slice(0, 7)}
                                <ExternalLink size={11} />
                              </a>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {commitsIncomplete && (
            <p className="mt-4 rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4 text-xs leading-6 text-[var(--text-muted)]">
              GitHub marked these search results as incomplete.
              Some matching commit records may be missing.
            </p>
          )}

          <p className="mt-5 text-xs leading-6 text-[var(--text-muted)]">
            Daily totals are calculated from the actual commit
            records returned by GitHub. Up to 100 matching records
            are currently fetched. Private commits and records not
            associated with this GitHub username may not appear.
            Times are shown in your local timezone.
          </p>
        </div>
      )}
    </section>
  );
}

export default Activity;
