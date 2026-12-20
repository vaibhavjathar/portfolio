import { PROJECTS } from "./data";
export const featured = PROJECTS.filter((p) => p.featured && p.github);
export const tag = "portfolio-github";
export const account = "vaibhavjathar";
export const repositories = featured.map((p) =>
  p.github.slice("https://github.com/".length),
);
export async function github(path: string) {
  try {
    const res = await fetch("https://api.github.com/" + path, {
      headers: {
        Accept: "application/vnd.github+json",
        ...(process.env.GITHUB_READ_TOKEN
          ? { Authorization: "Bearer " + process.env.GITHUB_READ_TOKEN }
          : {}),
      },
      next: { revalidate: 900, tags: [tag] },
      signal: AbortSignal.timeout(4000),
    });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}
export type Health = {
  id: string;
  name: string;
  stars: number | null;
  status: string;
  url: string;
  commit: string;
  updated: string;
};
export async function health(i: number): Promise<Health> {
  const p = featured[i],
    path = "repos/" + repositories[i];
  const [repo, runs] = await Promise.all([
    github(path),
    github(path + "/actions/runs?event=push&per_page=1"),
  ]);
  const run = runs?.workflow_runs?.[0];
  return {
    id: p.id,
    name: p.title,
    stars: repo?.stargazers_count ?? null,
    status: run?.conclusion || run?.status || "unavailable",
    url: run?.html_url || p.github + "/actions",
    commit: run?.head_sha?.slice(0, 7) || "",
    updated: run?.updated_at?.slice(0, 10) || "",
  };
}
