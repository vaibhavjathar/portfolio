import { featured, github, account, health } from "@/lib/github";
export async function GET() {
  const [user, projects] = await Promise.all([
    github("users/" + account),
    Promise.all(featured.map((_, i) => health(i))),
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
