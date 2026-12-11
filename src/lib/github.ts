export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  language: string | null;
  htmlUrl: string;
  updatedAt: string;
  stars: number;
  size: number;
}

export interface GitHubCommitEntry {
  repo: string;
  message: string;
  date: string;
}

export interface GitHubData {
  available: boolean;
  username: string;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  topLanguages: { name: string; count: number }[];
  recentRepos: GitHubRepoSummary[];
  recentCommits: GitHubCommitEntry[];
  /** Normalized 0..1 activity levels derived from real repo sizes/recency for the skyline visual. */
  activityBars: number[];
}

const EXCLUDED_KEYWORDS = ["latke", "vadevale", "movie"];

function isAllowedRepo(name: string): boolean {
  const lower = name.toLowerCase();
  return !EXCLUDED_KEYWORDS.some((kw) => lower.includes(kw));
}

export async function fetchGitHubData(
  username = "Sanket9130"
): Promise<GitHubData> {
  const fallback: GitHubData = {
    available: false,
    username,
    profileUrl: `https://github.com/${username}`,
    publicRepos: 0,
    followers: 0,
    topLanguages: [],
    recentRepos: [],
    recentCommits: [],
    activityBars: [],
  };

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "sanket-shelke-portfolio",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        next: { revalidate: 21600 },
      }),
      fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=20`,
        {
          headers,
          next: { revalidate: 21600 },
        }
      ),
      fetch(`https://api.github.com/users/${username}/events/public?per_page=15`, {
        headers,
        next: { revalidate: 21600 },
      }),
    ]);

    if (!userRes.ok) return fallback;

    const userJson = (await userRes.json()) as {
      public_repos?: number;
      followers?: number;
      html_url?: string;
    };

    const rawRepos = reposRes.ok
      ? ((await reposRes.json()) as Array<{
          name: string;
          description: string | null;
          language: string | null;
          html_url: string;
          updated_at: string;
          stargazers_count: number;
          size: number;
          fork: boolean;
        }>)
      : [];

    const filteredRepos = rawRepos
      .filter((r) => !r.fork && isAllowedRepo(r.name))
      .slice(0, 12);

    const langCounts = new Map<string, number>();
    for (const repo of filteredRepos) {
      if (repo.language) {
        langCounts.set(repo.language, (langCounts.get(repo.language) ?? 0) + 1);
      }
    }

    const topLanguages = Array.from(langCounts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    const recentRepos: GitHubRepoSummary[] = filteredRepos
      .slice(0, 6)
      .map((r) => ({
        name: r.name,
        description: r.description,
        language: r.language,
        htmlUrl: r.html_url,
        updatedAt: r.updated_at.slice(0, 10),
        stars: r.stargazers_count,
        size: r.size,
      }));

    const recentCommits: GitHubCommitEntry[] = [];
    if (eventsRes.ok) {
      const events = (await eventsRes.json()) as Array<{
        type: string;
        repo?: { name?: string };
        created_at?: string;
        payload?: { commits?: Array<{ message?: string }> };
      }>;

      for (const ev of events) {
        if (ev.type !== "PushEvent") continue;
        const repoName = ev.repo?.name?.split("/")[1] ?? ev.repo?.name ?? "";
        if (!isAllowedRepo(repoName)) continue;
        const date = ev.created_at?.slice(0, 10) ?? "";
        for (const c of ev.payload?.commits ?? []) {
          const msg = (c.message ?? "").split("\n")[0].trim();
          if (msg && recentCommits.length < 6) {
            recentCommits.push({ repo: repoName, message: msg, date });
          }
        }
      }
    }

    const maxSize = Math.max(1, ...filteredRepos.map((r) => r.size || 1));
    const activityBars = filteredRepos.map((r) =>
      Math.max(0.18, Math.min(1, Math.log10((r.size || 1) + 10) / Math.log10(maxSize + 10)))
    );

    return {
      available: true,
      username,
      profileUrl: userJson.html_url ?? fallback.profileUrl,
      publicRepos: userJson.public_repos ?? filteredRepos.length,
      followers: userJson.followers ?? 0,
      topLanguages,
      recentRepos,
      recentCommits,
      activityBars,
    };
  } catch {
    return fallback;
  }
}
