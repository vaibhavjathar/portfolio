import { site } from "@/lib/site";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/analytics"] },
    sitemap: site + "/sitemap.xml",
  };
}
