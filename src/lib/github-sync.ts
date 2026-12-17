import type { PortfolioProject, ProjectCategory } from "@/data/portfolio";

export const GITHUB_USERNAME = "sachinn-alt";

export const IGNORED_GITHUB_REPOS = new Set<string>([
  "sachinn-alt",
  "portfolio",
  "demo",
  "skills-introduction-to-repository-management",
  "skills-getting-started-with-github-copilot",
]);

export interface GitHubRepoApiItem {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  fork: boolean;
  archived?: boolean;
  pushed_at: string;
  created_at: string;
  default_branch?: string;
}

export interface SyncedGitHubProject extends PortfolioProject {
  syncedFromGitHub: true;
  stars: number;
  pushedAt: string;
}

const CATEGORY_HINTS: Array<{
  category: ProjectCategory;
  keywords: string[];
}> = [
  {
    category: "AI & Agents",
    keywords: [
      "ai",
      "llm",
      "agent",
      "genai",
      "gemini",
      "openai",
      "groq",
      "rag",
      "langgraph",
      "ml",
      "pitch",
      "gemma",
    ],
  },
  {
    category: "Systems & Infra",
    keywords: [
      "postgres",
      "cache",
      "docker",
      "auth",
      "security",
      "rfc",
      "compiler",
      "cli",
      "infra",
      "benchmark",
      "eval",
      "gateway",
    ],
  },
  {
    category: "Civic & Applied",
    keywords: [
      "civic",
      "climate",
      "carbon",
      "smog",
      "disaster",
      "farmer",
      "kisan",
      "waste",
      "sustainability",
      "sleep",
      "esg",
    ],
  },
];

export function extractRepoKey(url?: string | null): string | null {
  if (!url) return null;
  const match = url.match(/github\.com\/([^/\s]+)\/([^/\s#?]+)/i);
  if (!match) return null;
  const owner = match[1].toLowerCase();
  const repo = match[2].replace(/\.git$/i, "").toLowerCase();
  return `${owner}/${repo}`;
}

export function slugifyRepoName(repoName: string): string {
  return repoName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatRepoTitle(repoName: string): string {
  return repoName
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export function inferCategoryFromRepo(repo: GitHubRepoApiItem): ProjectCategory {
  const haystack = [
    repo.name,
    repo.description ?? "",
    repo.language ?? "",
    ...(repo.topics ?? []),
  ]
    .join(" ")
    .toLowerCase();

  for (const rule of CATEGORY_HINTS) {
    if (rule.keywords.some((kw) => haystack.includes(kw))) {
      return rule.category;
    }
  }
  return "Full-Stack";
}

function detectHostLabel(liveUrl: string | undefined, language: string | null): string {
  if (!liveUrl) {
    return language ? `GitHub · ${language}` : "GitHub Repository";
  }
  const lower = liveUrl.toLowerCase();
  if (lower.includes("vercel.app")) return "Vercel Edge";
  if (lower.includes("github.io")) return "GitHub Pages";
  if (lower.includes("onrender.com")) return "Render Cloud";
  if (lower.includes("run.app")) return "Google Cloud Run";
  if (lower.includes("elasticbeanstalk") || lower.includes("aws")) return "AWS Cloud";
  return "Live Web Deployment";
}

function detectCnameTarget(liveUrl: string | undefined): string {
  if (!liveUrl) return "Pending deployment host";
  try {
    const host = new URL(liveUrl).hostname;
    if (host.endsWith(".vercel.app")) return "cname.vercel-dns.com";
    if (host.endsWith(".github.io")) return `${GITHUB_USERNAME}.github.io`;
    return host;
  } catch {
    return "Pending deployment host";
  }
}

export function mapGitHubRepoToProject(
  repo: GitHubRepoApiItem,
  rootDomain = "iamsachin.tech",
  summaryOverride?: string
): SyncedGitHubProject {
  const slug = slugifyRepoName(repo.name);
  const cleanHomepage = repo.homepage?.trim();
  const liveUrl =
    cleanHomepage &&
    /^https?:\/\//i.test(cleanHomepage) &&
    !cleanHomepage.toLowerCase().includes("github.com/")
      ? cleanHomepage
      : undefined;

  const topics = (repo.topics ?? [])
    .filter((t) => t.length <= 28)
    .slice(0, 5);

  const stack = Array.from(
    new Set([repo.language, ...topics].filter((v): v is string => Boolean(v)))
  );

  const year = (repo.pushed_at || repo.created_at || "2026").slice(0, 4);
  const title = formatRepoTitle(repo.name);
  const description =
    summaryOverride?.trim() ||
    repo.description?.trim() ||
    `${title} — open-source ${repo.language ?? "software"} repository engineered under @${GITHUB_USERNAME}.`;

  const hostLabel = detectHostLabel(liveUrl, repo.language);

  return {
    slug,
    name: title,
    subdomain: `${slug}.${rootDomain}`,
    hostLabel,
    cnameTarget: detectCnameTarget(liveUrl),
    status: liveUrl ? "live" : "staged",
    featured: false,
    year,
    category: inferCategoryFromRepo(repo),
    tags: topics.slice(0, 3).length > 0 ? topics.slice(0, 3) : ["GitHub Sync", repo.language ?? "Open Source"],
    tagline: description,
    summary: description,
    impactMetric: `${repo.language ?? "Code"} · Auto-synced from GitHub (${year})`,
    architectureHighlights: [
      `Automatically discovered and synced from ${repo.full_name} via GitHub API.`,
      ...(liveUrl ? [`Live upstream endpoint configured at ${liveUrl}.`] : []),
      ...(topics.length > 0 ? [`Tagged across: ${topics.join(", ")}.`] : []),
    ],
    stack: stack.length > 0 ? stack : ["GitHub"],
    liveUrl,
    githubUrl: repo.html_url,
    dnsNote: `Point CNAME ${slug} -> ${detectCnameTarget(liveUrl)} when wiring ${slug}.${rootDomain}.`,
    syncedFromGitHub: true,
    stars: repo.stargazers_count,
    pushedAt: repo.pushed_at,
  };
}

export function filterUnregisteredGitHubRepos(
  repos: GitHubRepoApiItem[],
  existingProjects: PortfolioProject[]
): GitHubRepoApiItem[] {
  const existingKeys = new Set(
    existingProjects
      .map((p) => extractRepoKey(p.githubUrl))
      .filter((v): v is string => Boolean(v))
  );

  return repos.filter((repo) => {
    if (repo.fork || repo.archived) return false;
    const normalizedName = repo.name.toLowerCase();
    if (IGNORED_GITHUB_REPOS.has(normalizedName)) return false;
    const key = repo.full_name.toLowerCase();
    return !existingKeys.has(key);
  });
}
