
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  getGitHubProfile,
  getGitHubPublicEvents,
  getGitHubCommits,
  type GitHubProfileData,
  type GitHubEvent,
  type GitHubCommit,
} from "../services/github";

interface GitHubContextType {
  username: string;
  profile: GitHubProfileData | null;
  events: GitHubEvent[];
  commits: GitHubCommit[];
  commitTotalCount: number;
  commitsIncomplete: boolean;
  commitsError: string;
  loading: boolean;
  error: string;
  searchProfile: (username: string) => Promise<void>;
}

const GitHubContext = createContext<GitHubContextType | undefined>(undefined);

export function GitHubProvider({ children }: { children: ReactNode }) {
  const [username, setUsername] = useState("");
  const [profile, setProfile] = useState<GitHubProfileData | null>(null);
  const [events, setEvents] = useState<GitHubEvent[]>([]);
  const [commits, setCommits] = useState<GitHubCommit[]>([]);
  const [commitTotalCount, setCommitTotalCount] = useState(0);
  const [commitsIncomplete, setCommitsIncomplete] = useState(false);
  const [commitsError, setCommitsError] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchProfile = useCallback(async (value: string) => {
    const cleanUsername = value.trim();

    if (!cleanUsername) {
      setError("Please enter a GitHub username.");
      return;
    }

    setLoading(true);
    setError("");
    setCommitsError("");

    setCommits([]);
    setCommitTotalCount(0);
    setCommitsIncomplete(false);

    try {
      const [profileResult, activityResult, commitsResult] =
        await Promise.allSettled([
          getGitHubProfile(cleanUsername),
          getGitHubPublicEvents(cleanUsername),
          getGitHubCommits(cleanUsername),
        ]);

      if (profileResult.status === "rejected") {
        throw profileResult.reason;
      }

      setUsername(cleanUsername);
      setProfile(profileResult.value);

      if (activityResult.status === "fulfilled") {
        setEvents(activityResult.value);
      } else {
        setEvents([]);
      }

      if (commitsResult.status === "fulfilled") {
        setCommits(commitsResult.value.commits);
        setCommitTotalCount(commitsResult.value.totalCount);
        setCommitsIncomplete(commitsResult.value.incompleteResults);
      } else {
        setCommits([]);
        setCommitTotalCount(0);
        setCommitsIncomplete(false);

        setCommitsError(
          commitsResult.reason instanceof Error
            ? commitsResult.reason.message
            : "Unable to fetch commit history."
        );
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load GitHub profile."
      );

      setProfile(null);
      setEvents([]);
      setCommits([]);
      setCommitTotalCount(0);
      setCommitsIncomplete(false);
      setCommitsError("");
    } finally {
      setLoading(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      username,
      profile,
      events,
      commits,
      commitTotalCount,
      commitsIncomplete,
      commitsError,
      loading,
      error,
      searchProfile,
    }),
    [
      username,
      profile,
      events,
      commits,
      commitTotalCount,
      commitsIncomplete,
      commitsError,
      loading,
      error,
      searchProfile,
    ]
  );

  return (
    <GitHubContext.Provider value={value}>
      {children}
    </GitHubContext.Provider>
  );
}

export function useGitHub() {
  const context = useContext(GitHubContext);

  if (!context) {
    throw new Error("useGitHub must be used inside GitHubProvider.");
  }

  return context;
}
