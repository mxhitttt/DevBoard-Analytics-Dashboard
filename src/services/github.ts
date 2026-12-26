
const GITHUB_API = "/api/github";

export interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  html_url: string;
  location: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  fork: boolean;
}

export interface GitHubProfileData {
  user: GitHubUser;
  repositories: GitHubRepository[];
  totalStars: number;
  totalForks: number;
}

export interface GitHubEvent {
  id: string;
  type: string;
  created_at: string;
  repo: {
    id: number;
    name: string;
    url: string;
  };
  payload: {
    action?: string;
    ref?: string;
    ref_type?: string;
    commits?: {
      sha: string;
      message: string;
    }[];
    size?: number;
    distinct_size?: number;
    pull_request?: {
      title: string;
      html_url: string;
      number: number;
    };
    issue?: {
      title: string;
      html_url: string;
      number: number;
    };
  };
  public: boolean;
}

export interface GitHubCommit {
  sha: string;
  message: string;
  html_url: string;
  repository: {
    full_name: string;
    html_url: string;
  };
  author_date: string | null;
  committer_date: string | null;
  date: string;
}

interface GitHubCommitSearchResponse {
  total_count: number;
  incomplete_results: boolean;
  items: {
    sha: string;
    html_url: string;
    commit: {
      message: string;
      author: {
        date: string | null;
      } | null;
      committer: {
        date: string | null;
      } | null;
    };
    repository: {
      full_name: string;
      html_url: string;
    };
  }[];
}

async function githubFetch<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${GITHUB_API}${endpoint}`, {
    headers: {
      Accept: "application/vnd.github+json",
    },
  });

  if (response.status === 404) {
    throw new Error(
      "GitHub username or resource not found. Please check and try again."
    );
  }

  if (response.status === 401) {
    throw new Error(
      "GitHub authentication failed. Check your local GitHub token."
    );
  }

  if (response.status === 403 || response.status === 429) {
    const remaining = response.headers.get("x-ratelimit-remaining");

    if (remaining === "0" || response.status === 429) {
      const reset = response.headers.get("x-ratelimit-reset");
      const resetTime = reset
        ? new Date(Number(reset) * 1000).toLocaleTimeString()
        : null;

      throw new Error(
        resetTime
          ? `GitHub API rate limit reached. Try again after ${resetTime}.`
          : "GitHub API rate limit reached. Please try again later."
      );
    }

    throw new Error(
      "GitHub API access denied. Check your token permissions."
    );
  }

  if (!response.ok) {
    throw new Error(
      `Unable to fetch GitHub data. Error: ${response.status}.`
    );
  }

  return response.json() as Promise<T>;
}

export async function getGitHubProfile(
  username: string
): Promise<GitHubProfileData> {
  const cleanUsername = username.trim();

  if (!cleanUsername) {
    throw new Error("Please enter a GitHub username.");
  }

  const encodedUsername = encodeURIComponent(cleanUsername);

  const [user, repositories] = await Promise.all([
    githubFetch<GitHubUser>(`/users/${encodedUsername}`),
    githubFetch<GitHubRepository[]>(
      `/users/${encodedUsername}/repos?per_page=100&sort=updated&type=owner`
    ),
  ]);

  const ownedRepositories = repositories.filter((repo) => !repo.fork);

  const totalStars = ownedRepositories.reduce(
    (total, repo) => total + repo.stargazers_count,
    0
  );

  const totalForks = ownedRepositories.reduce(
    (total, repo) => total + repo.forks_count,
    0
  );

  return {
    user,
    repositories: ownedRepositories,
    totalStars,
    totalForks,
  };
}

export async function getGitHubPublicEvents(
  username: string
): Promise<GitHubEvent[]> {
  const cleanUsername = username.trim();

  if (!cleanUsername) {
    throw new Error("Please enter a GitHub username.");
  }

  const encodedUsername = encodeURIComponent(cleanUsername);

  const events = await githubFetch<GitHubEvent[]>(
    `/users/${encodedUsername}/events/public?per_page=30`
  );

  return events.filter((event) => event.public);
}

// Fetch actual public commits associated with a GitHub username.
export async function getGitHubCommits(
  username: string
): Promise<{
  commits: GitHubCommit[];
  totalCount: number;
  incompleteResults: boolean;
}> {
  const cleanUsername = username.trim();

  if (!cleanUsername) {
    throw new Error("Please enter a GitHub username.");
  }

  const query = encodeURIComponent(`author:${cleanUsername}`);

  const result = await githubFetch<GitHubCommitSearchResponse>(
    `/search/commits?q=${query}&sort=committer-date&order=desc&per_page=100`
  );

  const commits: GitHubCommit[] = result.items
    .map((item) => {
      const authorDate = item.commit.author?.date ?? null;
      const committerDate = item.commit.committer?.date ?? null;

      return {
        sha: item.sha,
        message: item.commit.message,
        html_url: item.html_url,
        repository: {
          full_name: item.repository.full_name,
          html_url: item.repository.html_url,
        },
        author_date: authorDate,
        committer_date: committerDate,
        date: committerDate ?? authorDate ?? "",
      };
    })
    .filter((commit) => commit.date !== "")
    .sort(
      (a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
    );

  return {
    commits,
    totalCount: result.total_count,
    incompleteResults: result.incomplete_results,
  };
}

export interface GitHubContribution {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubContributionResponse {
  total: Record<string, number>;
  contributions: GitHubContribution[];
}

export async function getGitHubContributions(
  username: string
): Promise<GitHubContributionResponse> {
  const cleanUsername = username.trim();

  if (!cleanUsername) {
    throw new Error("Please enter a GitHub username.");
  }

  const response = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(cleanUsername)}?y=last`,
    {
      headers: {
        Accept: "application/json",
      },
    }
  );

  if (response.status === 404) {
    throw new Error("GitHub contribution profile not found.");
  }

  if (!response.ok) {
    throw new Error("Unable to fetch contribution data.");
  }

  const data: GitHubContributionResponse = await response.json();

  if (!Array.isArray(data.contributions)) {
    throw new Error("Invalid contribution data received.");
  }

  return data;
}
