// Live GitHub intelligence. Fetches public profile + repo data server-side,
// aggregates language usage and stars, and returns a compact payload for the
// dashboard. Falls back to curated stats if GitHub is unreachable or rate-limited.

export const runtime = "edge";
// Cache the computed result for an hour at the edge to avoid hammering the API.
export const revalidate = 3600;

const USER = "rishikmora";

type RepoLite = {
  name: string;
  language: string | null;
  stars: number;
  forks: number;
  url: string;
  updatedAt: string;
  description: string | null;
};

type GithubPayload = {
  source: "live" | "curated";
  profile: {
    publicRepos: number;
    followers: number;
    following: number;
    avatarUrl: string | null;
    createdAt: string | null;
  };
  totals: { stars: number; forks: number };
  languages: { name: string; percent: number }[];
  topRepos: RepoLite[];
};

// Curated snapshot — used only if the live calls fail. Kept realistic & on-brand.
const CURATED: GithubPayload = {
  source: "curated",
  profile: {
    publicRepos: 19,
    followers: 12,
    following: 20,
    avatarUrl: null,
    createdAt: "2022-01-01T00:00:00Z",
  },
  totals: { stars: 24, forks: 8 },
  languages: [
    { name: "Python", percent: 41 },
    { name: "TypeScript", percent: 19 },
    { name: "JavaScript", percent: 15 },
    { name: "C++", percent: 11 },
    { name: "HTML", percent: 8 },
    { name: "Go", percent: 6 },
  ],
  topRepos: [
    { name: "RiMo---An-autonomous-AI-software", language: "Python", stars: 0, forks: 0, url: "https://github.com/rishikmora/RiMo---An-autonomous-AI-software", updatedAt: "2025-12-01T00:00:00Z", description: "Autonomous AI software engineering org" },
    { name: "Compiler-for-mini-language", language: "C++", stars: 0, forks: 0, url: "https://github.com/rishikmora/Compiler-for-mini-language", updatedAt: "2025-10-01T00:00:00Z", description: "Research-grade C++17 compiler" },
    { name: "LLM-EVAL", language: "Python", stars: 0, forks: 0, url: "https://github.com/rishikmora/LLM-EVAL", updatedAt: "2025-09-01T00:00:00Z", description: "LLM evaluation & red-teaming" },
    { name: "multi-agent-research-assistant", language: "Python", stars: 0, forks: 0, url: "https://github.com/rishikmora/multi-agent-research-assistant", updatedAt: "2025-08-01T00:00:00Z", description: "6-agent research & debate system" },
    { name: "Github-Analyzer", language: "JavaScript", stars: 0, forks: 0, url: "https://github.com/rishikmora/Github-Analyzer", updatedAt: "2025-07-01T00:00:00Z", description: "Developer intelligence platform" },
    { name: "Distributed-Key-Value-Store", language: "Go", stars: 0, forks: 0, url: "https://github.com/rishikmora/Distributed-Key-Value-Store", updatedAt: "2025-06-01T00:00:00Z", description: "Distributed systems lab" },
  ],
};

function ghHeaders(): HeadersInit {
  const h: HeadersInit = {
    accept: "application/vnd.github+json",
    "user-agent": "rishik-portfolio",
  };
  // Optional token lifts rate limits from 60/hr to 5000/hr if provided.
  if (process.env.GITHUB_TOKEN) {
    (h as Record<string, string>).authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return h;
}

export async function GET() {
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${USER}`, {
        headers: ghHeaders(),
        next: { revalidate: 3600 },
      }),
      fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`, {
        headers: ghHeaders(),
        next: { revalidate: 3600 },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return Response.json(CURATED, { status: 200 });
    }

    const user = await userRes.json();
    const repos = (await reposRes.json()) as Array<{
      name: string;
      language: string | null;
      stargazers_count: number;
      forks_count: number;
      html_url: string;
      updated_at: string;
      description: string | null;
      fork: boolean;
    }>;

    const owned = repos.filter((r) => !r.fork);

    const langBytes = new Map<string, number>();
    let stars = 0;
    let forks = 0;
    for (const r of owned) {
      stars += r.stargazers_count ?? 0;
      forks += r.forks_count ?? 0;
      if (r.language) langBytes.set(r.language, (langBytes.get(r.language) ?? 0) + 1);
    }

    const totalLang = Array.from(langBytes.values()).reduce((a, b) => a + b, 0) || 1;
    const languages = Array.from(langBytes.entries())
      .map(([name, count]) => ({ name, percent: Math.round((count / totalLang) * 100) }))
      .sort((a, b) => b.percent - a.percent)
      .slice(0, 6);

    const topRepos: RepoLite[] = [...owned]
      .sort((a, b) => (b.stargazers_count ?? 0) - (a.stargazers_count ?? 0))
      .slice(0, 6)
      .map((r) => ({
        name: r.name,
        language: r.language,
        stars: r.stargazers_count ?? 0,
        forks: r.forks_count ?? 0,
        url: r.html_url,
        updatedAt: r.updated_at,
        description: r.description,
      }));

    const payload: GithubPayload = {
      source: "live",
      profile: {
        publicRepos: user.public_repos ?? owned.length,
        followers: user.followers ?? 0,
        following: user.following ?? 0,
        avatarUrl: user.avatar_url ?? null,
        createdAt: user.created_at ?? null,
      },
      totals: { stars, forks },
      languages: languages.length ? languages : CURATED.languages,
      topRepos: topRepos.length ? topRepos : CURATED.topRepos,
    };

    return Response.json(payload, { status: 200 });
  } catch {
    return Response.json(CURATED, { status: 200 });
  }
}
