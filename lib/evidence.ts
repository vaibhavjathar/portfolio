import { ABOUT, PROJECTS, EXPERIENCE, OWNER } from "./data";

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
    revision: "2f6548d590dafc5b68662f96dad12514fa0cb77a",
    files: [
      "src/db/jobs.py",
      "deploy/workspace.yaml",
      "src/claims.py",
      "tests/test_parallel_jobs.py",
      "src/services/knowledge_service.py",
    ],
    measure:
      "In a PostgreSQL test with 4 worker threads, 12 submissions with the same delivery key created one job. The concurrency test used a stub generator to isolate database behavior.",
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
    revision: "da92045dcb4d4dc4214fbca03012259699f34372",
    files: [
      "src/live_review.py",
      "vision.swift",
      "src/telemetry.py",
      "src/fleet.py",
      "tests/test_fleet_recovery.py",
    ],
    measure:
      "After a restart, the recovery test replayed 501 of 1,501 simulated readings from SQLite, preserved the battery alert and rejected an older duplicate.",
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
    "FastAPI",
    "Kubernetes",
    "Agent evaluation",
    "RBAC",
    "Tool calling",
    "Audit logging",
    "Tenant isolation",
    "Python",
    "Playwright",
    "Shadow evaluation",
    "Regression testing",
    "Multi-tenant SaaS",
    "MCP",
    "A2A",
    "LLMs",
    "REST APIs",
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
    "DenseNet121",
    "Llama",
    "Groq",
    "Computer Vision",
    "Deep Learning",
  ],
  ["Next.js", "Tailwind CSS", "Firebase"],
];
const engineering: Record<string, string[]> = {
  "email-agent": [
    "PostgreSQL ties a delivery key to one job. Repeated requests return that job, while a different payload with the same key triggers a conflict.",
    "Workers claim jobs concurrently with PostgreSQL’s SKIP LOCKED, skipping rows another worker has locked. RabbitMQ can wake workers and Redis suppresses duplicate notifications. The database retains job state.",
    "Reciprocal rank fusion combines keyword and character-trigram search results. Qwen drafts replies using the top policy excerpts. Checks flag unsupported amounts, percentages and deadlines. Refund drafts require human review. LangGraph checkpoints let reviewers resume after a restart. The demo does not send email.",
  ],
  "drone-security": [
    "OpenCV samples up to 8 frames per clip. A Swift helper runs Apple Vision locally to produce labels for each image.",
    "Qwen selects evidence IDs. The application discards unknown IDs and builds observations from the matching labels so reviewers can check each claim against its source.",
    "FastAPI runs 5 telemetry checks independently of video, covering low battery, sudden battery drops, GPS displacement, altitude changes and sampling gaps. SQLite checkpoints restore each drone’s state after a restart.",
  ],
  "iot-predictor": [
    "Character TF-IDF features encode three- to five-character sequences. A scikit-learn logistic regression classifier ranks the three most likely functions.",
    "The classifier rejects negation, competing targets, a top score below 0.32 or a gap below 0.13 between the two best candidates. It returns a function name without executing it.",
  ],
  "federated-rl": [
    "Each client trains locally on its own traffic. Clients share policy updates so the group can learn an anomaly response policy while keeping raw records on each client.",
  ],
  fairshare: [
    "Gemini reads bill photos. The application consolidates who owes whom and uses Convex to keep group balances synchronized as members record expenses.",
  ],
  resumeiq: [
    "A React and TypeScript interface connects a résumé upload to job-specific feedback. Puter.js handles sign-in and storage for the uploaded files.",
  ],
  connective: [
    "Built a React interface for business discovery backed by Node.js and MongoDB. The workflow connects entrepreneurs and vendors with prospective business partners.",
  ],
  "tech-titans": [
    "Used an OpenCV Haar cascade in two Python pipelines, one for individual photos and one for consecutive frames from a webcam. Both support multiple faces.",
  ],
  "stud-studies": [
    "Organized chapter videos by subject and grade in a static HTML and CSS site. Students can go directly to the chapter they need.",
  ],
};
export const evidence = [
  ...PROJECTS.map((p) => ({
    title: p.title,
    id: p.id,
    kind: "Project",
    skills: p.tags,
    attribution: p.onResume
      ? "Résumé project"
      : studies[p.id]
        ? "Featured project"
        : "Project",
    onResume: Boolean(p.onResume),
    points: engineering[p.id] ?? [],
    summary: p.description,
    details:
      (engineering[p.id]?.join(" ") ?? "") +
      (studies[p.id] ? " " + studies[p.id].measure : ""),
    href: p.featured ? "/projects/" + p.id : p.github,
  })),
  ...EXPERIENCE.map((e, i) => ({
    title: e.company,
    id: "job-" + i,
    kind: "Experience",
    skills: workSkills[i],
    onResume: true,
    attribution: e.role + " · " + e.period + " · " + e.location,
    points: e.bullets.slice(1),
    summary: e.bullets[0],
    details: [e.role, e.period, e.location, ...e.bullets.slice(1)].join(" "),
    href: "/#" + e.id,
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
    "Contact " +
    OWNER.email +
    " · LinkedIn " +
    OWNER.linkedin +
    " · GitHub " +
    OWNER.github +
    " · Languages " +
    OWNER.languages +
    " " +
    OWNER.seeking,
  href: "/#contact",
};

const aliases: Record<string, string[]> = {
  "Multi-agent systems": ["multi agent", "multi-agent orchestration"],
  CDSS: ["clinical decision support", "clinical decision support system"],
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
  MCP: ["model context protocol", "Model Context Protocol (MCP)"],
  "Google Antigravity": [
    "antigravity",
    "swarm orchestration",
    "Google Antigravity (Swarm orchestration)",
  ],
  "Agent evaluation": ["agent evaluations", "agent evals", "agent eval"],
  "Regression testing": ["offline regression tests", "regression tests"],
  "Shadow evaluation": ["shadow testing", "shadow mode"],
  "Prompt injection tests": ["prompt injection testing", "prompt injection"],
  OHIF: ["OHIF Viewer", "OHIF Viewer v3"],
  "AWS CodeBuild": ["CodeBuild"],
  Llama: ["Llama 3"],
  A2A: [
    "Agent2Agent Protocol (A2A)",
    "agent2agent",
    "agent2agent protocol",
    "agent-to-agent protocol",
  ],
  LLMs: [
    "Large Language Models (LLMs)",
    "llm",
    "large language models",
    "large language model",
  ],
  "REST APIs": ["rest api", "restful api", "restful apis"],
  NLP: ["natural language processing"],
  RBAC: ["role-based access control"],
  "C++": ["cpp"],
  Go: ["golang"],
  AWS: ["amazon web services"],
};
// Keep résumé-only skills distinct from work examples. A keyword in the
// skills section alone does not establish which employer used it.
const canonical = new Map<string, string>();
for (const skill of [
  ...evidence.flatMap((e) => e.skills),
  ...Object.keys(aliases),
]) {
  for (const name of [skill, ...(aliases[skill] ?? [])])
    canonical.set(name.toLowerCase(), skill);
}
export const resumeSkills = ABOUT.techStack.flatMap(({ items }) =>
  items.split(", ").map((name) => canonical.get(name.toLowerCase()) ?? name),
);
export const vocabulary = [
  ...new Set([
    ...evidence.flatMap((e) => e.skills),
    ...resumeSkills,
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
// Prefer the longest name at each position. "Next.js" alone should not
// also count as "JS", nor "Claude Code" as a separate Claude requirement.
const phrases = vocabulary
  .flatMap((skill) =>
    [skill, ...(aliases[skill] ?? [])].map((name) => ({
      skill,
      phrase: norm(name),
    })),
  )
  .sort((a, b) => b.phrase.length - a.phrase.length);
export function recognizeSkills(text: string) {
  let input = norm(text);
  const found = new Set<string>();
  for (const { skill, phrase } of phrases) {
    if (!input.includes(phrase)) continue;
    found.add(skill);
    input = input.replaceAll(phrase, " | ");
  }
  return vocabulary.filter((skill) => found.has(skill));
}
export function skillCoverage(skills: string[]) {
  const demonstrated = skills.filter((skill) =>
    evidence.some((e) => e.skills.includes(skill)),
  );
  const listed = skills.filter(
    (skill) => !demonstrated.includes(skill) && resumeSkills.includes(skill),
  );
  const gaps = skills.filter(
    (skill) => !demonstrated.includes(skill) && !listed.includes(skill),
  );
  return { demonstrated, listed, gaps };
}
export function matchRole(text: string) {
  const skills = recognizeSkills(text);
  const matches = evidence
    .map((item) => ({
      ...item,
      hits: item.skills.filter((s) => skills.includes(s)),
    }))
    .filter((e) => e.hits.length)
    .sort((a, b) => b.hits.length - a.hits.length);
  return { skills, matches, ...skillCoverage(skills) };
}
