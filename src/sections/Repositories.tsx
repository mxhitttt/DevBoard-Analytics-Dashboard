
import { useMemo, useState } from "react";
import {
  Search,
  Star,
  GitFork,
  ExternalLink,
  BookOpen,
  LoaderCircle,
  AlertCircle,
  Code2,
  FolderGit2,
} from "lucide-react";

import { useGitHub } from "../context/GitHubContext";

export default function Repositories() {
  const {
    username,
    profile,
    loading,
    error,
    searchProfile,
  } = useGitHub();

  const [searchInput, setSearchInput] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("All");

  const repositories = profile?.repositories ?? [];

  const languages = useMemo(
    () =>
      Array.from(
        new Set(
          repositories
            .map((repo) => repo.language)
            .filter((language): language is string => Boolean(language))
        )
      ).sort(),
    [repositories]
  );

  const filteredRepositories = useMemo(
    () =>
      selectedLanguage === "All"
        ? repositories
        : repositories.filter(
            (repo) => repo.language === selectedLanguage
          ),
    [repositories, selectedLanguage]
  );

  const handleSearch = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!searchInput.trim()) {
      return;
    }

    setSelectedLanguage("All");
    await searchProfile(searchInput);
  };

  return (
    <section
      id="repositories"
      className="mx-auto min-h-[70vh] w-full max-w-[1600px] px-3 py-12 sm:px-4 lg:px-6"
    >
      <div className="mb-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#3FB950]">
          Project Discovery
        </p>

        <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          Repository Explorer
        </h2>

        <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--text-muted)]">
          Explore public repositories, discover technologies and inspect
          developer projects.
        </p>
      </div>

      <form
        onSubmit={handleSearch}
        className="mb-6 flex flex-col gap-3 sm:flex-row"
      >
        <label className="relative flex-1">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
          />

          <input
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search another GitHub username..."
            aria-label="GitHub username for repository search"
            className="h-12 w-full rounded-lg border border-[var(--border-primary)] bg-[var(--bg-secondary)] pl-11 pr-4 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] focus:border-[#238636] focus:ring-2 focus:ring-[#238636]/20"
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
            <Search size={17} />
          )}
          {loading ? "Loading..." : "Search Developer"}
        </button>
      </form>

      {error && (
        <p
          role="alert"
          className="mb-5 flex items-center gap-2 text-sm text-red-500"
        >
          <AlertCircle size={16} />
          {error}
        </p>
      )}

      {profile && (
        <>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-semibold text-[var(--text-primary)]">
                Public Repositories
              </h3>

              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {repositories.length} repositories found for @{username}
              </p>
            </div>

            <span className="rounded-lg border border-[var(--border-primary)] px-3 py-2 text-xs text-[var(--text-secondary)]">
              {filteredRepositories.length} shown
            </span>
          </div>

          {languages.length > 0 && (
            <div className="mb-6 flex flex-wrap gap-2">
              {["All", ...languages].map((language) => (
                <button
                  key={language}
                  type="button"
                  onClick={() => setSelectedLanguage(language)}
                  aria-pressed={selectedLanguage === language}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                    selectedLanguage === language
                      ? "border-[#238636] bg-[#238636]/10 text-[#3FB950]"
                      : "border-[var(--border-primary)] text-[var(--text-secondary)] hover:border-[#238636]"
                  }`}
                >
                  {language}
                </button>
              ))}
            </div>
          )}

          {filteredRepositories.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredRepositories.map((repo) => (
                <article
                  key={repo.id}
                  className="flex min-w-0 flex-col rounded-xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-5 transition-colors hover:border-[#238636]/60"
                >
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2">
                      <BookOpen
                        size={17}
                        className="shrink-0 text-[#3FB950]"
                      />

                      <h3 className="truncate text-sm font-semibold text-[var(--text-primary)]">
                        {repo.name}
                      </h3>
                    </div>

                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${repo.name} on GitHub`}
                      className="shrink-0 text-[var(--text-muted)] transition-colors hover:text-[#3FB950]"
                    >
                      <ExternalLink size={16} />
                    </a>
                  </div>

                  <p className="mb-5 line-clamp-2 min-h-10 text-xs leading-5 text-[var(--text-muted)]">
                    {repo.description ||
                      "No description provided for this repository."}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-[var(--border-primary)] pt-4 text-xs text-[var(--text-secondary)]">
                    {repo.language && (
                      <span className="flex items-center gap-1.5">
                        <Code2 size={14} className="text-[#3FB950]" />
                        {repo.language}
                      </span>
                    )}

                    <span className="flex items-center gap-1">
                      <Star size={14} />
                      {repo.stargazers_count}
                    </span>

                    <span className="flex items-center gap-1">
                      <GitFork size={14} />
                      {repo.forks_count}
                    </span>

                    <span className="ml-auto text-[10px] text-[var(--text-muted)]">
                      {new Date(repo.updated_at).toLocaleDateString()}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-[var(--border-primary)] px-5 py-12 text-center">
              <BookOpen
                size={28}
                className="mx-auto text-[var(--text-muted)]"
              />

              <p className="mt-3 text-sm font-medium text-[var(--text-primary)]">
                No repositories found
              </p>

              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Try another language filter or GitHub username.
              </p>
            </div>
          )}
        </>
      )}

      {!profile && !loading && !error && (
        <div className="rounded-xl border border-dashed border-[var(--border-primary)] px-5 py-14 text-center">
          <FolderGit2
            size={30}
            className="mx-auto text-[var(--text-muted)]"
          />

          <p className="mt-3 text-sm font-medium text-[var(--text-primary)]">
            Your repository explorer is ready
          </p>

          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Search a GitHub username in the Overview section to discover
            public repositories.
          </p>
        </div>
      )}
    </section>
  );
}
