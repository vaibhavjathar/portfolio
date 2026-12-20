import { evidence, profile } from "./evidence";
const corpus = [...evidence, profile];
const terms = (s: string) =>
  s
    .toLowerCase()
    .match(/[a-z0-9]+/g)
    ?.filter(
      (t) =>
        t.length > 2 &&
        !" the what how about are for did tell can and does why you with ".includes(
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
export function retrieve(
  question: string,
  project?: string,
  semantic: number[] = [],
) {
  const q = vector(terms(question));
  return corpus
    .map((item, i) => {
      const d = index[i];
      const similarity =
        [...q.counts].reduce((s, [t, v]) => s + v * (d.counts.get(t) ?? 0), 0) /
        q.norm /
        d.norm;
      const score =
        similarity + (semantic[i] ?? 0) + (project === item.id ? 1 : 0);
      return { item, score };
    })
    .filter((x) => x.score > 0.01)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((r) => r.item);
}
let cached: Promise<number[][]> | undefined;
async function embed(input: string[]) {
  const response = await fetch("https://api.openai.com/v1/embeddings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + process.env.OPENAI_API_KEY,
    },
    body: JSON.stringify({ input, model: "text-embedding-3-small" }),
    signal: AbortSignal.timeout(4500),
  });
  if (!response.ok) throw Error("Embedding unavailable");
  const { data } = await response.json();
  return data.map((d: { embedding: number[] }) => d.embedding) as number[][];
}
export async function search(question: string, project?: string) {
  if (process.env.OPENAI_API_KEY) {
    try {
      cached ??= embed(texts).catch((e) => {
        cached = undefined;
        throw e;
      });
      const [vectors, [query]] = await Promise.all([cached, embed([question])]);
      const scores = vectors.map((v) =>
        Math.max(0, v.reduce((s, w, j) => s + w * query[j], 0) - 0.24),
      );
      return retrieve(question, project, scores);
    } catch {
      /* Keep lexical retrieval available during provider outages. */
    }
  }
  return retrieve(question, project);
}
