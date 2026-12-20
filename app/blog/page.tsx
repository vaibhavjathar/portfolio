import { articles } from "@/lib/articles";
export const metadata = { title: "Engineering notes" };
export default function Blog() {
  return (
    <main className="sheet">
      <p className="eyebrow">Writing</p>
      <h1>Engineering notes</h1>
      {articles.map((a) => (
        <article className="panel" key={a.slug}>
          <h3>
            <a href={"/blog/" + a.slug}>{a.title} ↗</a>
          </h3>
          <p>{a.intro}</p>
        </article>
      ))}
    </main>
  );
}
