import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, OWNER } from "@/lib/data";
import { studies, source } from "@/lib/evidence";
import { articles } from "@/lib/articles";
import Diagram from "@/components/Diagram";
import Lab from "@/components/Lab";
import Stats from "@/components/Stats";
type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () =>
  Object.keys(studies).map((id) => ({ id }));
async function getProject({ params }: Props) {
  const { id } = await params;
  return PROJECTS.find((p) => p.featured && p.id === id) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await getProject(props);
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: "/projects/" + p.id },
  };
}
export default async function Study(props: Props) {
  const p = await getProject(props),
    study = studies[p.id],
    article = articles.find((a) => a.project === p.id)!;
  return (
    <main className="sheet">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareSourceCode",
            name: p.title,
            codeRepository: p.github || undefined,
            description: p.description,
            author: { "@type": "Person", name: OWNER.name },
          }),
        }}
      />
      <Link href="/#projects" className="eyebrow">
        ← All projects
      </Link>
      <h1>{p.title}</h1>
      <p className="lead">{p.description}</p>
      <div className="row my-5">
        <a className="btn primary" href="#lab">
          Try the demo ↓
        </a>
        {p.github ? (
          <a href={p.github}>GitHub ↗</a>
        ) : (
          <span className="muted">Private repository</span>
        )}
        <a href="#ask">Ask about this project</a>
      </div>
      {p.github && <Stats id={p.id} />}
      <Diagram stages={study.stages} />
      <h2>What I tested</h2>
      <p>{study.measure}</p>
      <p>{study.tradeoff}</p>
      <Lab id={p.id} />
      {p.github && <h2>Inspect the implementation</h2>}
      <div className="row">
        {study.files.map((file) => (
          <a key={file} href={source(p.id, file)}>
            {file} ↗
          </a>
        ))}
      </div>
      <a className="panel block" href={"/blog/" + article.slug}>
        Read the engineering note · {article.title} →
      </a>
    </main>
  );
}
