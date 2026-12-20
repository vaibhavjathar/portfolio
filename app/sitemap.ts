import { site } from "@/lib/site";
import { studies } from "@/lib/evidence";
import { articles } from "@/lib/articles";
export default function sitemap() {
  return [
    "",
    "/blog",
    "/recruiter",
    ...Object.keys(studies).map((k) => "/projects/" + k),
    ...articles.map((a) => "/blog/" + a.slug),
  ].map((path) => ({ url: site + path }));
}
