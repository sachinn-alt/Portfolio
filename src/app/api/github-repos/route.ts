import { NextResponse } from "next/server";
import { PROJECTS } from "@/data/portfolio";
import {
  filterUnregisteredGitHubRepos,
  GITHUB_USERNAME,
  mapGitHubRepoToProject,
  type GitHubRepoApiItem,
} from "@/lib/github-sync";

export async function GET() {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "iamsachin-portfolio-sync",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`,
      {
        headers,
        next: { revalidate: 1800 },
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        {
          synced: false,
          error: `GitHub API returned ${response.status}`,
          newProjects: [],
          totalCurated: PROJECTS.length,
        },
        { status: 200 }
      );
    }

    const repos = (await response.json()) as GitHubRepoApiItem[];
    const unregistered = filterUnregisteredGitHubRepos(repos, PROJECTS);
    const newProjects = unregistered.map((repo) => mapGitHubRepoToProject(repo));

    return NextResponse.json(
      {
        synced: true,
        username: GITHUB_USERNAME,
        totalCurated: PROJECTS.length,
        discoveredCount: newProjects.length,
        newProjects,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=86400",
        },
      }
    );
  } catch {
    return NextResponse.json(
      {
        synced: false,
        error: "Unable to reach GitHub API right now",
        newProjects: [],
        totalCurated: PROJECTS.length,
      },
      { status: 200 }
    );
  }
}
