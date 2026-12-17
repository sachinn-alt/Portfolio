#!/usr/bin/env node
/**
 * Syncs newly created public GitHub repositories for @sachinn-alt
 * into src/data/github-synced.json without overwriting curated entries.
 *
 * Usage:
 *   npm run sync:github
 *   GITHUB_TOKEN=... npm run sync:github
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const USERNAME = "sachinn-alt";
const ROOT_DOMAIN = "iamsachin.tech";
const IGNORED = new Set([
  "sachinn-alt",
  "portfolio",
  "demo",
  "skills-introduction-to-repository-management",
  "skills-getting-started-with-github-copilot",
]);

const PORTFOLIO_TS_PATH = resolve(process.cwd(), "src/data/portfolio.ts");
const SYNCED_JSON_PATH = resolve(process.cwd(), "src/data/github-synced.json");

function extractRepoKey(url) {
  if (!url) return null;
  const match = url.match(/github\.com\/([^/\s"']+)\/([^/\s#?"']+)/i);
  if (!match) return null;
  return `${match[1].toLowerCase()}/${match[2].replace(/\.git$/i, "").toLowerCase()}`;
}

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function formatTitle(name) {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function inferCategory(repo) {
  const text = [repo.name, repo.description ?? "", repo.language ?? "", ...(repo.topics ?? [])]
    .join(" ")
    .toLowerCase();

  if (/(ai|llm|agent|genai|gemini|openai|groq|rag|ml|pitch|gemma)/.test(text)) {
    return "AI & Agents";
  }
  if (/(postgres|cache|docker|auth|security|rfc|compiler|cli|infra|benchmark|eval|gateway)/.test(text)) {
    return "Systems & Infra";
  }
  if (/(civic|climate|carbon|smog|disaster|farmer|kisan|waste|sustainability|sleep|esg)/.test(text)) {
    return "Civic & Applied";
  }
  return "Full-Stack";
}

function detectHostLabel(liveUrl, language) {
  if (!liveUrl) return language ? `GitHub · ${language}` : "GitHub Repository";
  const lower = liveUrl.toLowerCase();
  if (lower.includes("vercel.app")) return "Vercel Edge";
  if (lower.includes("github.io")) return "GitHub Pages";
  if (lower.includes("onrender.com")) return "Render Cloud";
  if (lower.includes("run.app")) return "Google Cloud Run";
  return "Live Web Deployment";
}

async function fetchReadmeSummary(repo) {
  const branch = repo.default_branch || "main";
  const url = `https://raw.githubusercontent.com/${repo.full_name}/${branch}/README.md`;
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const text = await res.text();
    const lines = text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(
        (line) =>
          line.length > 25 &&
          !line.startsWith("#") &&
          !line.startsWith("!") &&
          !line.startsWith("[!") &&
          !line.startsWith("<") &&
          !line.startsWith("|") &&
          !line.startsWith("---") &&
          !line.startsWith("```")
      );
    if (!lines.length) return null;
    const cleaned = lines[0].replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_`>#]/g, "").trim();
    if (cleaned.length <= 240) return cleaned;
    const clipped = cleaned.slice(0, 240);
    const lastSpace = clipped.lastIndexOf(" ");
    return `${(lastSpace > 120 ? clipped.slice(0, lastSpace) : clipped).trim()}...`;
  } catch {
    return null;
  }
}

async function main() {
  const portfolioSrc = readFileSync(PORTFOLIO_TS_PATH, "utf8");
  const curatedBlock = portfolioSrc.split("const syncedProjects")[0] ?? portfolioSrc;
  const curatedKeys = new Set();

  for (const m of curatedBlock.matchAll(/githubUrl:\s*["']([^"']+)["']/g)) {
    const key = extractRepoKey(m[1]);
    if (key) curatedKeys.add(key);
  }

  let existingSynced = [];
  try {
    existingSynced = JSON.parse(readFileSync(SYNCED_JSON_PATH, "utf8"));
  } catch {
    existingSynced = [];
  }
  const existingBySlug = new Map(existingSynced.map((p) => [p.slug, p]));

  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "iamsachin-portfolio-sync-cli",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const res = await fetch(
    `https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=100`,
    { headers }
  );
  if (!res.ok) {
    throw new Error(`GitHub API request failed (${res.status} ${res.statusText})`);
  }

  const repos = await res.json();
  const discovered = [];

  for (const repo of repos) {
    if (repo.fork || repo.archived) continue;
    if (IGNORED.has(repo.name.toLowerCase())) continue;
    if (curatedKeys.has(repo.full_name.toLowerCase())) continue;

    const slug = slugify(repo.name);
    const prev = existingBySlug.get(slug);
    const cleanHome = repo.homepage?.trim();
    const liveUrl =
      cleanHome && /^https?:\/\//i.test(cleanHome) && !cleanHome.toLowerCase().includes("github.com/")
        ? cleanHome
        : prev?.liveUrl;

    const readmeSummary = repo.description?.trim()
      ? null
      : prev?.tagline || (await fetchReadmeSummary(repo));

    const title = prev?.name || formatTitle(repo.name);
    const tagline =
      repo.description?.trim() ||
      readmeSummary ||
      `${title} — open-source ${repo.language ?? "software"} repository built under @${USERNAME}.`;

    const topics = (repo.topics ?? []).filter((t) => t.length <= 28).slice(0, 5);
    const stack = Array.from(
      new Set([repo.language, ...topics].filter(Boolean))
    );
    const year = (repo.pushed_at || repo.created_at || "2026").slice(0, 4);

    discovered.push({
      slug,
      name: title,
      subdomain: `${slug}.${ROOT_DOMAIN}`,
      hostLabel: detectHostLabel(liveUrl, repo.language),
      cnameTarget: liveUrl ? new URL(liveUrl).hostname : "Pending deployment host",
      status: liveUrl ? "live" : "staged",
      featured: false,
      year,
      category: inferCategory(repo),
      tags: topics.slice(0, 3).length > 0 ? topics.slice(0, 3) : ["GitHub Sync", repo.language ?? "Repo"],
      tagline,
      summary: tagline,
      impactMetric: `${repo.language ?? "Code"} · Synced from GitHub (${year})`,
      architectureHighlights: [
        `Synced automatically from ${repo.full_name} via npm run sync:github.`,
        ...(liveUrl ? [`Live upstream deployment available at ${liveUrl}.`] : []),
      ],
      stack: stack.length > 0 ? stack : ["GitHub"],
      ...(liveUrl ? { liveUrl } : {}),
      githubUrl: repo.html_url,
      dnsNote: `Point CNAME ${slug} -> target host when attaching ${slug}.${ROOT_DOMAIN}.`,
    });
  }

  writeFileSync(SYNCED_JSON_PATH, `${JSON.stringify(discovered, null, 2)}\n`, "utf8");
  console.log(`Synced ${discovered.length} additional GitHub repo(s) into src/data/github-synced.json.`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
