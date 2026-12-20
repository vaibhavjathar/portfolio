// Browser ports of the public routines pinned in lib/evidence.ts.
export function quantities(text: string) {
  const n = String.raw`\d+(?:,\d{3})*(?:\.\d+)?`;
  const re = new RegExp(
    String.raw`(?<![\w.,])(?:[$₹€£]\s*${n}|(?:USD|EUR|INR|GBP)\s*${n}|${n}(?:\s*(?:-|–|—|to)\s*${n})?\s*(?:%|(?:business\s+|working\s+)?(?:minutes?|hours?|days?|weeks?|months?|years?)\b|(?:USD|EUR|INR|GBP|percent)\b))`,
    "gi",
  );
  return (text.normalize("NFKC").toLowerCase().match(re) ?? []).map((x) =>
    x
      .replace(/(?<=\d)\s*(?:-|–|—|to)\s*(?=\d)/g, "-")
      .replace(/percent$/, "%")
      .replace(/(minute|hour|day|week|month|year)s$/, "$1")
      .replace(/[,\s]/g, ""),
  );
}
export function policy(draft: string, reference: string) {
  const allowed = new Set(quantities(reference));
  const claims = quantities(draft);
  const flagged = claims.filter((c) => !allowed.has(c));
  return flagged.length
    ? "Review required for " + flagged.join(", ")
    : claims.length
      ? "Quantities match. A reviewer still checks the wording."
      : "No policy quantities detected.";
}

export function flight(
  battery: number,
  seconds: number,
  altitude: number,
  meters: number,
) {
  if (
    seconds <= 0 ||
    battery < 0 ||
    battery > 100 ||
    meters < 0 ||
    ![battery, seconds, altitude, meters].every(Number.isFinite)
  )
    return "Check the input range.";
  const warnings = [];
  if (battery <= 20) warnings.push("Low battery");
  if (seconds > 60) warnings.push("Sampling gap");
  if (meters / seconds > 50) warnings.push("GPS displacement");
  if (Math.abs(altitude - 30) / seconds > 15) warnings.push("Altitude change");
  if (40 - battery >= 10 && seconds <= 60) warnings.push("Battery drop");
  return warnings.join(" · ") || "No flags for this pair of samples.";
}

export type Model = {
  names: string[];
  parts: [string, string][];
  terms: Record<string, string>;
  actions: Record<string, string[]>;
  vocab: Record<string, number>;
  idf: number[];
  bias: number[];
  weights: number[][];
};
function features(query: string, m: Model) {
  const counts = new Map<number, number>();
  for (const token of query.split(" ").filter(Boolean)) {
    const word = " " + token + " ";
    for (let length = 3; length <= 5; length++) {
      for (let i = 0; i + length <= word.length; i++) {
        const index = m.vocab[word.slice(i, i + length)];
        if (typeof index === "number")
          counts.set(index, (counts.get(index) ?? 0) + 1);
      }
      if (length >= word.length) break;
    }
  }
  const values = [...counts].map(([i, n]) => [i, (1 + Math.log(n)) * m.idf[i]]);
  const norm = Math.sqrt(values.reduce((s, [, v]) => s + v * v, 0)) || 1;
  return values.map(([i, v]) => [i, v / norm]);
}
export function predict(command: string, m: Model) {
  const q = command
    .normalize("NFKC")
    .replace(/[’‘]/g, "'")
    .toLowerCase()
    .replace(/[^a-z0-9']+/g, " ")
    .trim();
  const x = features(q, m);
  const logits = m.weights.map((row, i) =>
    x.reduce((s, [j, v]) => s + row[j] * v, m.bias[i]),
  );
  const max = Math.max(...logits);
  const total = logits.reduce((s, v) => s + Math.exp(v - max), 0);
  const top = logits
    .map((v, i) => ({ i, score: Math.exp(v - max) / total }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  const { score, i } = top[0],
    [action, label] = m.parts[i];
  const verbs = Object.keys(m.actions).filter((k) =>
    m.actions[k].some((v) => (" " + q + " ").includes(" " + v + " ")),
  );
  const re = new RegExp(
    "\\b(?:" +
      Object.keys(m.terms)
        .sort((a, b) => b.length - a.length)
        .join("|") +
      ")\\b",
    "g",
  );
  const targets = new Set(
    Array.from(q.matchAll(re), (match) => m.terms[match[0]]),
  );
  let reason = "";
  if (
    /\b(no|not|never|don't|dont|cancel|instead|except|if|unless|without|avoid|when|after|before|until|later|tomorrow|tonight)\b/.test(
      q,
    )
  )
    reason = "Negated or conditional command";
  else if (/\b(?:in|at|every)\s+(?:\d+|one|two|three|four|five|ten)\b/.test(q))
    reason = "Scheduled commands are unsupported";
  else if (targets.size > 1) reason = "Multiple targets";
  else if (!targets.has(label)) reason = "No matching target";
  else if (
    verbs.filter((a) => ["start", "stop", "enable", "disable"].includes(a))
      .length > 1
  )
    reason = "Conflicting actions";
  else if (
    !verbs.includes(action) ||
    score < 0.32 ||
    score - top[1].score < 0.13
  )
    reason = "Unclear intent or low score";
  return {
    result: reason ? "Declined · " + reason : m.names[i],
    ranking: top
      .map((t) => m.names[t.i] + " " + (100 * t.score).toFixed(1) + "%")
      .join(" · "),
  };
}
