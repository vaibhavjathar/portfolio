import { PROJECTS, EXPERIENCE, OWNER } from "./data";

export const studies: Record<
  string,
  {
    revision: string;
    files: string[];
    measure: string;
    stages: [string, string][];
    tradeoff: string;
  }
> = {
  "email-agent": {
    revision: "404513dc1428356628e33ea28c064361c2c8282d",
    files: [
      "src/db/jobs.py",
      "deploy/workspace.yaml",
      "src/claims.py",
      "tests/test_parallel_jobs.py",
      "src/services/knowledge_service.py",
    ],
    measure:
      "Four worker threads processed 12 submissions with the same delivery key as one job. The concurrency test used a stub generator to isolate database behavior.",
    stages: [
      [
        "Intake",
        "FastAPI accepts a delivery key. The database associates repeated submissions with the same job.",
      ],
      [
        "Lease",
        "PostgreSQL owns job state. Workers skip locked rows. Optional RabbitMQ notifications wake them, and Redis suppresses duplicate notifications.",
      ],
      [
        "Draft",
        "Reciprocal rank fusion combines lexical and character similarity results for retrieval-augmented generation (RAG). The local Qwen model drafts from the selected articles.",
      ],
      [
        "Review",
        "LangGraph checkpoints let a reviewer resume, edit or reject a draft. Refund terms require human review. The demo does not send email.",
      ],
    ],
    tradeoff:
      "A retry can repeat inference. Deduplicating intake protects the job record, but an external delivery service would need its own idempotency key.",
  },
  "drone-security": {
    revision: "",
    files: [],
    measure:
      "On a 1,501-reading fixture, restoring from a checkpoint replayed 501 rows. That includes a window of prior samples for display and anomaly context.",
    stages: [
      [
        "Sample",
        "OpenCV samples up to eight frames from a recorded clip. Short events between samples can be missed.",
      ],
      [
        "Label",
        "A Swift helper runs Apple Vision on each frame and returns candidate labels.",
      ],
      [
        "Select",
        "Qwen chooses evidence IDs. The application filters unknown IDs and renders observations from the recorded labels.",
      ],
      [
        "Inspect",
        "Reviewers check the cited image. A separate FastAPI service stores telemetry in SQLite and flags unusual readings without issuing flight commands.",
      ],
    ],
    tradeoff:
      "Restricting output to observations prevents the narrator from inventing details. Two labels can describe the same object, so a reviewer still checks the image.",
  },
  "iot-predictor": {
    revision: "976ab96ef016dd8d54c0c5a7db8a9169c945c076",
    files: ["predictor.py", "test_predictor.py"],
    measure:
      "Warm p95 prediction time was 0.302 ms on an Apple Silicon Mac across 140 template queries. This excludes training and startup and says nothing about accuracy on new wording.",
    stages: [
      [
        "Catalog",
        "Generate labeled examples from 70 wearable SDK functions and known action synonyms.",
      ],
      [
        "Encode",
        "Character TF-IDF features capture three- to five-character sequences within word boundaries.",
      ],
      [
        "Rank",
        "A scikit-learn logistic regression model returns the top three candidates locally.",
      ],
      [
        "Decide",
        "Reject negation, competing targets, uncertain actions or a top score below 0.32 or margin below 0.13. The output is a function name only.",
      ],
    ],
    tradeoff:
      "Explicit phrase checks reduce accidental matches but can reject a valid paraphrase. Record abstentions separately from incorrect predictions.",
  },
};

export function source(id: string, file: string) {
  return (
    PROJECTS.find((p) => p.id === id)!.github +
    "/blob/" +
    studies[id].revision +
    "/" +
    file
  );
}
const workSkills = [
  [
    "Gemini",
    "RBAC",
    "Audit logging",
    "Tool calling",
    "Multi-tenant SaaS",
    "Human-in-the-loop",
  ],
  [
    "Python",
    "FastAPI",
    "PyTorch",
    "React",
    "DICOM",
    "CDSS",
    "Multi-agent systems",
    "OHIF",
    "Groq",
    "Computer Vision",
  ],
  ["Next.js", "Tailwind CSS", "Firebase"],
];
export const evidence = [
  ...PROJECTS.map((p) => ({
    title: p.title,
    id: p.id,
    kind: "Project",
    skills: p.tags,
    summary: p.description,
    details:
      (studies[p.id]?.stages.map((s) => s[1]).join(" ") ?? "") +
      (studies[p.id] ? " " + studies[p.id].measure : ""),
    href: p.featured ? "/projects/" + p.id : p.github,
  })),
  ...EXPERIENCE.map((e, i) => ({
    title: e.company,
    id: "job-" + i,
    kind: "Experience",
    skills: workSkills[i],
    summary: e.bullets[0],
    details: [e.role, e.period, ...e.bullets.slice(1)].join(" "),
    href: "/#experience",
  })),
];
export const profile = {
  title: OWNER.name,
  id: "profile",
  kind: "Profile",
  skills: [] as string[],
  summary: [OWNER.title, OWNER.education, OWNER.location, OWNER.email].join(
    " · ",
  ),
  details:
    "Contact LinkedIn GitHub résumé background languages " +
    OWNER.languages +
    " " +
    OWNER.seeking,
  href: "/#contact",
};

const aliases: Record<string, string[]> = {
  "Multi-agent systems": ["multi agent", "multi-agent orchestration"],
  "Human-in-the-loop": ["HITL", "human approval"],
  "Tool calling": ["function calling"],
  Kubernetes: ["k8s"],
  PostgreSQL: ["postgres"],
  React: ["react.js", "reactjs"],
  "Next.js": ["nextjs"],
  "Node.js": ["nodejs"],
  TypeScript: ["ts"],
  JavaScript: ["js"],
  "scikit-learn": ["sklearn", "scikit learn"],
  "Argo CD": ["argocd"],
  RAG: ["retrieval augmented generation", "retrieval-augmented generation"],
  MCP: ["fastmcp", "model context protocol"],
  NLP: ["natural language processing"],
  RBAC: ["role-based access control"],
  "C++": ["cpp"],
  Go: ["golang"],
  AWS: ["amazon web services"],
};
export const vocabulary = [
  ...new Set([
    ...evidence.flatMap((e) => e.skills),
    "Java",
    "Rust",
    "Go",
    "Kubernetes",
    "MCP",
    "Kafka",
    "Argo CD",
    "Helm",
    "AWS",
    "Azure",
    "GCP",
    "Terraform",
    "Spark",
    "Kotlin",
    "C++",
    "C#",
    "Spring Boot",
    "GraphQL",
    "Django",
    "Flask",
    "TensorFlow",
    "Vue",
    "Angular",
    "Snowflake",
    "Databricks",
    "Svelte",
    "Elasticsearch",
  ]),
];
const norm = (s: string) =>
  " " +
  s
    .toLowerCase()
    .replace(/[^a-z0-9+#]+/g, " ")
    .trim() +
  " ";
export function matchRole(text: string) {
  const input = norm(text);
  const skills = vocabulary.filter((skill) =>
    [skill, ...(aliases[skill] ?? [])].some((a) => input.includes(norm(a))),
  );
  const matches = evidence
    .map((item) => ({
      ...item,
      hits: item.skills.filter((s) => skills.includes(s)),
    }))
    .filter((e) => e.hits.length)
    .sort((a, b) => b.hits.length - a.hits.length);
  return {
    skills,
    matches,
    gaps: skills.filter(
      (skill) => !matches.some((e) => e.hits.includes(skill)),
    ),
  };
}
