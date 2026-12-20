import Link from "next/link";
import { articles } from "@/lib/articles";
import { readFile } from "node:fs/promises";
import { notFound } from "next/navigation";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import highlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () =>
  articles.map(({ slug }) => ({ slug }));
async function article({ params }: Props) {
  const { slug } = await params;
  return articles.find((a) => a.slug === slug) ?? notFound();
}
export async function generateMetadata(p: Props) {
  const a = await article(p);
  return {
    title: a.title,
    description: a.intro,
    alternates: { canonical: "/blog/" + a.slug },
  };
}
export default async function Post(p: Props) {
  const a = await article(p);
  // Only version-controlled articles from the manifest can reach the compiler.
  const mdx = await readFile(
    process.cwd() + "/content/" + a.slug + ".mdx",
    "utf8",
  );
  const { default: Body } = await evaluate(mdx, {
    ...runtime,
    rehypePlugins: [highlight],
  });
  return (
    <main className="sheet prose">
      <Link className="eyebrow" href="/blog">
        ← Engineering notes
      </Link>
      <h1>{a.title}</h1>
      <Body />
      <a className="btn" href={"/projects/" + a.project}>
        Explore the project →
      </a>
    </main>
  );
}
