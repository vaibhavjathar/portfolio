import { featured, github, account, health } from "@/lib/github";
export async function GET(request: Request) {
  const summary = new URL(request.url).searchParams.get("summary") === "1";
  const [user, projects] = await Promise.all([
    github("users/" + account),
    summary ? undefined : Promise.all(featured.map((_, i) => health(i))),
  ]);
  return Response.json(
    {
      repos: user?.public_repos ?? null,
      followers: user?.followers ?? null,
      projects,
    },
    { headers: { "Cache-Control": "private, max-age=60" } },
  );
}
