import { siteConfig } from "@/content/site";

export interface GithubProfile {
  publicRepos: number;
  /** Primary language of each owned, non-fork repository, most common first. */
  languages: { name: string; count: number }[];
}

interface GithubRepo {
  fork: boolean;
  language: string | null;
}

/**
 * One request, cached for a day. V1 made one call per repository plus two
 * search calls on every revalidation; the primary-language count from the
 * repository list is enough for a "supporting evidence" block.
 *
 * Returns null on any failure: the page renders a plain profile link instead
 * of zeros or a broken widget. The token, when set, stays on the server.
 */
export async function getGithubProfile(): Promise<GithubProfile | null> {
  try {
    const res = await fetch(
      // ponytail: first 100 repositories only; paginate if that ever matters.
      `https://api.github.com/users/${siteConfig.githubUsername}/repos?per_page=100&type=owner`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          ...(process.env.GITHUB_TOKEN
            ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
            : {}),
        },
        next: { revalidate: 86_400 },
        signal: AbortSignal.timeout(5_000),
      },
    );
    if (!res.ok) return null;

    const repos = ((await res.json()) as GithubRepo[]).filter((r) => !r.fork);
    if (repos.length === 0) return null;

    const counts = new Map<string, number>();
    for (const repo of repos) {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
      }
    }

    return {
      publicRepos: repos.length,
      languages: [...counts]
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
        .slice(0, 6),
    };
  } catch {
    return null;
  }
}
