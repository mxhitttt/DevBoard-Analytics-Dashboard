
import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Globe,
  Mail,
  Search,
  Users,
  GitFork,
  Star,
  BookOpen,
  MapPin,
  ExternalLink,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import { useGitHub } from "../context/GitHubContext";
import ContributionGraph from "../components/common/ContributionGraph";

const stats = [
  { label: "Public Repositories", key: "repositories", icon: BookOpen },
  { label: "Followers", key: "followers", icon: Users },
  { label: "Following", key: "following", icon: GitFork },
  { label: "Total Stars", key: "stars", icon: Star },
] as const;

export default function Overview() {
  const {
    username,
    profile,
    loading,
    error,
    searchProfile,
  } = useGitHub();

  const [searchInput, setSearchInput] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSearch = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await searchProfile(searchInput);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("mxhitttt.09@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:mxhitttt.09@gmail.com";
    }
  };

  const metricValues = profile
    ? {
        repositories: profile.user.public_repos.toLocaleString(),
        followers: profile.user.followers.toLocaleString(),
        following: profile.user.following.toLocaleString(),
        stars: profile.totalStars.toLocaleString(),
      }
    : null;

  return (
    <section
      id="overview"
      className="mx-auto w-full max-w-[1600px] px-3 py-10 sm:px-4 lg:px-6"
    >
      <div className="mb-9 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#3FB950]">
            Developer Analytics
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            GitHub Overview
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--text-muted)]">
            Explore developer profiles, track repository activity and
            understand coding performance in one place.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <span className="size-2 rounded-full bg-[#3FB950]" />
          GitHub Developer Dashboard
        </div>
      </div>

      {/* Developer Search */}
      <div className="mb-8 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-4 sm:p-5">
        <div className="mb-3">
          <h2 className="text-sm font-semibold text-[var(--text-primary)]">
            Find a GitHub Developer
          </h2>

          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Search any public GitHub profile by username.
          </p>
        </div>

        <form
          onSubmit={handleSearch}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <label className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />

            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Enter GitHub username..."
              aria-label="GitHub username"
              className="h-12 w-full rounded-lg border border-[var(--border-primary)] bg-[var(--bg-primary)] pl-11 pr-4 text-sm text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-muted)] focus:border-[#238636] focus:ring-2 focus:ring-[#238636]/20"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="flex h-12 items-center justify-center gap-2 rounded-lg bg-[#238636] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#2ea043] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <LoaderCircle size={17} className="animate-spin" />
            ) : (
              <Search size={16} />
            )}

            {loading ? "Searching..." : "Search Profile"}
          </button>
        </form>

        {error && (
          <p
            role="alert"
            className="mt-3 flex items-center gap-2 text-xs text-red-500"
          >
            <AlertCircle size={15} />
            {error}
          </p>
        )}

        {username && profile && (
          <p className="mt-3 text-xs text-[var(--text-muted)]">
            Currently exploring{" "}
            <span className="font-semibold text-[#3FB950]">
              @{username}
            </span>
          </p>
        )}
      </div>

      {/* Selected Developer Profile */}
      {profile && (
        <div className="mb-8 flex flex-col gap-4 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-5 sm:flex-row sm:items-center">
          <img
            src={profile.user.avatar_url}
            alt={`${profile.user.login}'s GitHub avatar`}
            width={76}
            height={76}
            loading="lazy"
            className="size-[76px] rounded-full border border-[var(--border-primary)] object-cover"
          />

          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              {profile.user.name || profile.user.login}
            </h2>

            <p className="mt-1 text-sm text-[#3FB950]">
              @{profile.user.login}
            </p>

            {profile.user.bio && (
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--text-secondary)]">
                {profile.user.bio}
              </p>
            )}

            {profile.user.location && (
              <p className="mt-2 flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                <MapPin size={13} />
                {profile.user.location}
              </p>
            )}
          </div>

          <a
            href={profile.user.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center justify-center gap-2 rounded-lg border border-[var(--border-primary)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[#238636] hover:text-[#3FB950]"
          >
            View GitHub
            <ExternalLink size={14} />
          </a>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">
          {/* Statistics */}
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                Developer Statistics
              </h2>

              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {profile
                  ? `Live metrics for @${profile.user.login}`
                  : "Search a GitHub username to see statistics"}
              </p>
            </div>

            <span className="rounded-md border border-[var(--border-primary)] px-2.5 py-1 text-[10px] font-medium text-[var(--text-muted)]">
              OVERVIEW
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.key}
                  className="rounded-xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-5 transition-colors hover:border-[#238636]/60"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-sm text-[var(--text-secondary)]">
                      {stat.label}
                    </span>

                    <span className="flex size-9 items-center justify-center rounded-lg bg-[#238636]/10 text-[#3FB950]">
                      <Icon size={18} />
                    </span>
                  </div>

                  <p className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                    {metricValues ? metricValues[stat.key] : "--"}
                  </p>

                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    {profile ? "GitHub profile data" : "Awaiting profile"}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Real Contribution Graph */}
          {profile ? (
            <div className="mt-5">
              <ContributionGraph username={profile.user.login} />
            </div>
          ) : (
            <div className="mt-5 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-5">
              <h2 className="font-semibold text-[var(--text-primary)]">
                Contribution Activity
              </h2>

              <p className="mt-2 text-xs text-[var(--text-muted)]">
                Search a GitHub username to view contribution activity.
              </p>
            </div>
          )}

          {/* Recent Repositories */}
          {profile && (
            <div className="mt-5 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="font-semibold text-[var(--text-primary)]">
                    Recent Repositories
                  </h2>

                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Latest updated public repositories
                  </p>
                </div>

                <span className="text-xs text-[var(--text-muted)]">
                  {profile.repositories.length} projects
                </span>
              </div>

              <div className="divide-y divide-[var(--border-primary)]">
                {profile.repositories.slice(0, 4).map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-4 first:pt-0 last:pb-0"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[var(--text-primary)] hover:text-[#3FB950]">
                        {repo.name}
                      </span>

                      <ExternalLink
                        size={13}
                        className="text-[var(--text-muted)]"
                      />
                    </div>

                    {repo.description && (
                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-[var(--text-muted)]">
                        {repo.description}
                      </p>
                    )}

                    <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[var(--text-muted)]">
                      {repo.language && (
                        <span className="flex items-center gap-1.5">
                          <span className="size-2 rounded-full bg-[#3FB950]" />
                          {repo.language}
                        </span>
                      )}

                      <span className="flex items-center gap-1">
                        <Star size={13} />
                        {repo.stargazers_count}
                      </span>

                      <span className="flex items-center gap-1">
                        <GitFork size={13} />
                        {repo.forks_count}
                      </span>
                    </div>
                  </a>
                ))}

                {profile.repositories.length === 0 && (
                  <p className="py-5 text-center text-xs text-[var(--text-muted)]">
                    No public repositories found.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* About Developer */}
        <aside className="h-fit rounded-xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-5">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">
              About Developer
            </h2>

            <span className="rounded-md bg-[#238636]/10 px-2 py-1 text-[10px] font-semibold text-[#3FB950]">
              AVAILABLE
            </span>
          </div>

          <div className="flex flex-col items-center border-b border-[var(--border-primary)] pb-5 text-center">
            <div className="mb-3 flex size-20 items-center justify-center rounded-full border-2 border-[#238636] bg-[var(--bg-primary)] text-2xl font-bold text-[#3FB950]">
              M
            </div>

            <h3 className="text-lg font-bold text-[var(--text-primary)]">
              Mohit
            </h3>

            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Frontend Developer
            </p>

            <p className="mt-3 flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <MapPin size={13} />
              New Delhi, India
            </p>
          </div>

          <div className="space-y-3 py-5">
            <button
              type="button"
              onClick={copyEmail}
              className="flex w-full items-center gap-3 text-left text-xs text-[var(--text-secondary)] transition-colors hover:text-[#3FB950]"
            >
              <Mail size={15} className="shrink-0 text-[var(--text-muted)]" />

              <span className="min-w-0 flex-1 truncate">
                {copied ? "Email copied!" : "mxhitttt.09@gmail.com"}
              </span>

              <span className="text-[10px] text-[#3FB950]">
                {copied ? "COPIED" : "COPY"}
              </span>
            </button>

            <a
              href="https://github.com/mxhitttt"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-xs text-[var(--text-secondary)] transition-colors hover:text-[#3FB950]"
            >
              <svg
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="currentColor"
                aria-hidden="true"
                className="shrink-0 text-[var(--text-muted)]"
              >
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3.01 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.02.75 2.06v3.08c0 .3.2.65.76.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>

              GitHub Profile

              <ExternalLink size={12} className="ml-auto" />
            </a>

            <a
              href="https://mohitttt.site.je"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-xs text-[var(--text-secondary)] transition-colors hover:text-[#3FB950]"
            >
              <Globe size={15} className="shrink-0 text-[var(--text-muted)]" />

              Personal Portfolio

              <ExternalLink size={12} className="ml-auto" />
            </a>
          </div>

          <a
            href="https://github.com/mxhitttt"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--border-primary)] py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[#238636] hover:text-[#3FB950]"
          >
            View GitHub Profile
            <ArrowUpRight size={15} />
          </a>
        </aside>
      </div>
    </section>
  );
}
