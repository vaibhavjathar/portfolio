import { evidence, profile } from "./evidence";
const corpus = [...evidence, profile];
export const terms = (s: string) =>
  s
    .toLowerCase()
    .match(/[a-z0-9]+/g)
    ?.filter(
      (t) =>
        t.length > 2 &&
        !" the what how about are for did tell can and does why you with this that project explain vaibhav his from who which built does have experience where tell about what work work at ".includes(
          " " + t + " ",
        ),
    ) ?? [];
const texts = corpus.map((d) =>
  [d.title, d.title, d.id, ...d.skills, d.summary, d.details].join(" "),
);
const docs = texts.map(terms);
function vector(tokens: string[]) {
  const counts = new Map<string, number>();
  tokens.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1));
  let norm = 0;
  for (const [t, f] of counts) {
    const v =
      (1 + Math.log(f)) *
      Math.log(
        (docs.length + 1) / (1 + docs.filter((d) => d.includes(t)).length),
      );
    counts.set(t, v);
    norm += v * v;
  }
  return { counts, norm: Math.sqrt(norm) || 1 };
}
const index = docs.map(vector);
export function retrieve(question: string, project?: string) {
  const q = vector(terms(question));
  return corpus
    .map((item, i) => {
      const d = index[i];
      const similarity =
        [...q.counts].reduce((s, [t, v]) => s + v * (d.counts.get(t) ?? 0), 0) /
        q.norm /
        d.norm;
      const score = similarity + (project === item.id ? 0.26 : 0);
      return { item, score };
    })
    .filter((x) => x.score > 0.01)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((r) => r.item);
}
