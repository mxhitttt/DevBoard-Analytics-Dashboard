
import { useRef, useState, type FormEvent } from "react";
import {
  Search,
  Users,
  ExternalLink,
  LoaderCircle,
  AlertCircle,
  Code2,
  ArrowUpRight,
  X,
  MapPin,
} from "lucide-react";

interface GitHubDeveloper {
  login: string;
  avatar_url: string;
  html_url: string;
  type: string;
}

interface GitHubSearchResponse {
  total_count: number;
  incomplete_results: boolean;
  items: GitHubDeveloper[];
}

const discoveryOptions = [
  { label: "JavaScript", query: "language:JavaScript" },
  { label: "TypeScript", query: "language:TypeScript" },
  { label: "React", query: "React" },
  { label: "Python", query: "language:Python" },
  { label: "Java", query: "language:Java" },
  { label: "India", query: "location:India" },
];

export default function Explore() {
  const [searchInput, setSearchInput] = useState("");
  const [developers, setDevelopers] = useState<GitHubDeveloper[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [activeFilter, setActiveFilter] = useState("");
  const [totalCount, setTotalCount] = useState(0);
  const [incompleteResults, setIncompleteResults] = useState(false);

  const controllerRef = useRef<AbortController | null>(null);

  const searchDevelopers = async (query: string) => {
    const cleanQuery = query.trim();

    if (!cleanQuery) {
      setError("Please enter a developer name or technology.");
      return;
    }

    controllerRef.current?.abort();

    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setError("");
    setHasSearched(true);
    setDevelopers([]);
    setTotalCount(0);
    setIncompleteResults(false);

    try {
      const searchParams = new URLSearchParams({
        q: cleanQuery,
        per_page: "12",
        sort: "followers",
        order: "desc",
      });

      const response = await fetch(
        `/api/github/search/users?${searchParams.toString()}`,
        {
          headers: {
            Accept: "application/vnd.github+json",
          },
          signal: controller.signal,
        }
      );

      if (response.status === 401) {
        throw new Error(
          "GitHub authentication failed. Check your local GitHub token."
        );
      }

      if (response.status === 403 || response.status === 429) {
        const remaining = response.headers.get("x-ratelimit-remaining");
        const reset = response.headers.get("x-ratelimit-reset");

        if (remaining === "0" || response.status === 429) {
          const resetTime = reset
            ? new Date(Number(reset) * 1000).toLocaleTimeString()
            : null;

          throw new Error(
            resetTime
              ? `GitHub search rate limit reached. Try again after ${resetTime}.`
              : "GitHub search rate limit reached. Please try again later."
          );
        }

        throw new Error(
          "GitHub denied the search request. Check your token and permissions."
        );
      }

      if (!response.ok) {
        throw new Error(
          `Unable to search GitHub developers. Error: ${response.status}.`
        );
      }

      const data: GitHubSearchResponse = await response.json();

      if (controller.signal.aborted) return;

      setDevelopers(data.items ?? []);
      setTotalCount(data.total_count ?? 0);
      setIncompleteResults(data.incomplete_results ?? false);

      if (!data.items?.length) {
        setError("");
      }
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setActiveFilter("");
    void searchDevelopers(searchInput);
  };

  const handleFilter = (label: string, query: string) => {
    setSearchInput(query);
    setActiveFilter(label);
    void searchDevelopers(query);
  };

  const clearSearch = () => {
    controllerRef.current?.abort();
    controllerRef.current = null;
    setSearchInput("");
    setDevelopers([]);
    setError("");
    setHasSearched(false);
    setActiveFilter("");
    setLoading(false);
    setTotalCount(0);
    setIncompleteResults(false);
  };

  return (
    <section
      id="explore"
      className="mx-auto w-full max-w-[1600px] px-3 py-16 sm:px-4 lg:px-6"
    >
      <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#3FB950]">
            Developer Discovery
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Explore Developers
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--text-muted)]">
            Discover developers across the GitHub community. Explore
            public profiles, technologies and developer accounts.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <span className="size-2 rounded-full bg-[#3FB950]" />
          Powered by GitHub Public API
        </div>
      </div>

      <div className="mb-7 rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-4 sm:p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-[#238636]/10 text-[#3FB950]">
            <Search size={19} />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              Find your developer community
            </h3>

            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Search by username, technology or location.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative min-w-0 flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />

            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Try JavaScript, React, Python, India..."
              aria-label="Search GitHub developers"
              className="h-12 w-full rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] pl-11 pr-11 text-sm text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-muted)] focus:border-[#238636] focus:ring-2 focus:ring-[#238636]/20"
            />

            {searchInput && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-[var(--text-muted)] hover:bg-[var(--bg-hover)]"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || !searchInput.trim()}
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#238636] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#2ea043] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <LoaderCircle size={17} className="animate-spin" />
            ) : (
              <Search size={17} />
            )}
            {loading ? "Searching..." : "Discover"}
          </button>
        </form>

        <div className="mt-5">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Explore by category
          </p>

          <div className="flex flex-wrap gap-2">
            {discoveryOptions.map((option) => (
              <button
                key={option.label}
                type="button"
                disabled={loading}
                onClick={() => handleFilter(option.label, option.query)}
                className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors disabled:opacity-50 ${
                  activeFilter === option.label
                    ? "border-[#238636] bg-[#238636]/10 text-[#3FB950]"
                    : "border-[var(--border-primary)] text-[var(--text-secondary)] hover:border-[#238636]/60 hover:text-[#3FB950]"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-[var(--text-primary)]">
            {hasSearched ? "Search Results" : "Developer Directory"}
          </h3>

          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {loading
              ? "Finding matching developers..."
              : hasSearched
                ? `${developers.length} profiles loaded${
                    totalCount
                      ? ` · ${totalCount.toLocaleString()} matching accounts`
                      : ""
                  }`
                : "Choose a technology or search to discover developers."}
          </p>
        </div>

        {hasSearched && (
          <button
            type="button"
            onClick={clearSearch}
            className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[#3FB950]"
          >
            <X size={14} />
            Clear results
          </button>
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-500"
        >
          <AlertCircle size={17} className="mt-0.5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {loading && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-5"
            >
              <div className="flex items-center gap-3">
                <div className="size-14 rounded-full bg-[var(--bg-hover)]" />

                <div className="flex-1 space-y-2">
                  <div className="h-3 w-28 rounded bg-[var(--bg-hover)]" />
                  <div className="h-2.5 w-20 rounded bg-[var(--bg-hover)]" />
                </div>
              </div>

              <div className="mt-5 h-3 w-full rounded bg-[var(--bg-hover)]" />
              <div className="mt-2 h-3 w-2/3 rounded bg-[var(--bg-hover)]" />
              <div className="mt-6 h-9 rounded-lg bg-[var(--bg-hover)]" />
            </div>
          ))}
        </div>
      )}

      {!loading && developers.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {developers.map((developer) => (
            <article
              key={developer.login}
              className="group flex min-w-0 flex-col rounded-xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#238636]/70 hover:shadow-lg hover:shadow-black/5"
            >
              <div className="flex items-center gap-3">
                <img
                  src={developer.avatar_url}
                  alt={`${developer.login}'s avatar`}
                  width={56}
                  height={56}
                  loading="lazy"
                  className="size-14 shrink-0 rounded-full border border-[var(--border-primary)] object-cover"
                />

                <div className="min-w-0 flex-1">
                  <h4 className="truncate text-sm font-bold text-[var(--text-primary)] transition-colors group-hover:text-[#3FB950]">
                    {developer.login}
                  </h4>

                  <p className="mt-1 truncate text-xs text-[#3FB950]">
                    @{developer.login}
                  </p>

                  <span className="mt-2 inline-flex rounded-md border border-[var(--border-primary)] px-2 py-0.5 text-[10px] text-[var(--text-muted)]">
                    {developer.type}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex min-h-[68px] items-start gap-2 border-t border-[var(--border-primary)] pt-4">
                <MapPin size={14} className="mt-0.5 shrink-0 text-[var(--text-muted)]" />
                <p className="text-xs leading-5 text-[var(--text-muted)]">
                  Open this public GitHub profile to explore repositories,
                  contributions and developer information.
                </p>
              </div>

              <a
                href={developer.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto flex items-center justify-center gap-2 rounded-lg border border-[var(--border-primary)] py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[#238636] hover:bg-[#238636]/10 hover:text-[#3FB950]"
              >
                View GitHub Profile
                <ArrowUpRight size={15} />
              </a>
            </article>
          ))}
        </div>
      )}

      {!loading && hasSearched && developers.length === 0 && !error && (
        <div className="rounded-xl border border-dashed border-[var(--border-primary)] bg-[var(--bg-secondary)] px-5 py-14 text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[var(--bg-hover)] text-[var(--text-muted)]">
            <Users size={25} />
          </div>

          <h3 className="mt-4 text-base font-semibold text-[var(--text-primary)]">
            No developers found
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-[var(--text-muted)]">
            Try another username, programming language or location.
          </p>
        </div>
      )}

      {!loading && !hasSearched && (
        <div className="rounded-xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-primary)] text-[#3FB950]">
              <Code2 size={27} />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                Discover the GitHub community
              </h3>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--text-muted)]">
                Find developers working with your favourite technologies,
                explore their public profiles and connect with their work.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <Users size={15} className="text-[#3FB950]" />
              Search public accounts
            </div>
          </div>
        </div>
      )}

      {incompleteResults && (
        <p className="mt-4 text-xs text-[var(--text-muted)]">
          GitHub marked these search results as incomplete. Some matching
          accounts may not be included.
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-primary)] pt-4">
        <p className="text-[11px] leading-5 text-[var(--text-muted)]">
          Source: GitHub REST API · Public account search results
        </p>

        <a
          href="https://docs.github.com/en/rest/search/search"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-[11px] text-[var(--text-muted)] transition-colors hover:text-[#3FB950]"
        >
          API documentation
          <ExternalLink size={11} />
        </a>
      </div>
    </section>
  );
}
