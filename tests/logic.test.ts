import { test } from "node:test";
import assert from "node:assert/strict";
import { matchRole, studies, source } from "../lib/evidence";
import { retrieve } from "../lib/search";
import { flight, quantities, predict, type Model } from "../lib/lab";
import { readFileSync } from "node:fs";
import { limit, raw, equal } from "../lib/server";

test("job skills are exact, deduplicated, and ranked", () => {
  const r = matchRole(
    "RBAC, postgres, Go, PostgreSQL, gopher, JavaScript and RAG",
  );
  assert.deepEqual(r.gaps, ["Go"]);
  assert.equal(r.skills.length, 5);
  assert.ok(r.matches.some((e) => e.title === "Zycus"));
  assert.ok(!r.skills.includes("Java"));
  assert.equal(
    matchRole("RAG FastAPI LangGraph PostgreSQL").matches[0].id,
    "email-agent",
  );
  assert.equal(
    matchRole("OpenCV Apple Vision Swift").matches[0].id,
    "drone-security",
  );
  assert.deepEqual(matchRole("unrelated").matches, []);
});
test("retrieval uses project context and source links", () => {
  assert.equal(retrieve("How does email review work?")[0].id, "email-agent");
  assert.equal(
    retrieve("which model?", "iot-predictor")[0].id,
    "iot-predictor",
  );
  assert.equal(retrieve("unrelatedword").length, 0);
  for (const [id, study] of Object.entries(studies))
    for (const file of study.files)
      assert.match(
        source(id, file),
        /^https:\/\/github.com\/vaibhavjathar\/.+\/blob\/[a-f0-9]{40}\//,
      );
});
test("quantity units, ranges and whole values", () => {
  assert.notDeepEqual(
    quantities("$10 in 5 days"),
    quantities("$100 in 15 days"),
  );
  assert.deepEqual(
    quantities("₹ 1,000 in 5–7 business days and 5 percent"),
    quantities("₹1000 in 5-7 business days and 5%"),
  );
  assert.notDeepEqual(quantities("11 weeks"), quantities("1 week"));
});
test("telemetry thresholds include boundaries", () => {
  assert.match(flight(20, 60, 30, 0), /Low battery · Battery drop/);
  assert.match(
    flight(40, 61, 3000, 4000),
    /Sampling gap · GPS displacement · Altitude change/,
  );
  assert.match(flight(40, 1, 45, 50), /No flags/);
  assert.match(flight(10, 0, 0, 0), /range/);
});
const model: Model = JSON.parse(readFileSync("public/wearable.json", "utf8"));
test("offline model preserves all catalog classes", () => {
  assert.equal(model.names.length, 70);
  model.parts.forEach(([action, label], i) => {
    for (const verb of model.actions[action].slice(0, 2))
      assert.equal(predict(verb + " " + label, model).result, model.names[i]);
  });
});
test("wearable rejects unsafe or ambiguous requests", () => {
  for (const cmd of [
    "don’t start yoga",
    "start yoga if possible",
    "start yoga and swimming",
    "stop and start running",
    "begin yoga in 10 minutes",
    "hello",
  ])
    assert.match(predict(cmd, model).result, /Declined/);
  assert.equal(predict("show my heart rate variability", model).result, "hrv");
});
test("body limits, fixed-window throttling and secret checks", async () => {
  const r = new Request("http://example.com", {
    method: "POST",
    body: "hello",
  });
  assert.equal(await raw(r, 4), null);
  assert.equal(await limit(r, "test", 1), undefined);
  assert.equal((await limit(r, "test", 1))?.status, 429);
  assert.ok(!equal("", "") && !equal("one", "two") && equal("three", "three"));
});

import { prepare, reviewAnswer } from "../lib/chat";
import { enquiry, summary } from "../lib/enquiry";
test("follow-up retains job evidence and avoids confusing broker hints with intake", () => {
  const query = prepare([
    { role: "user", content: "How are duplicate emails handled?" },
    { role: "assistant", content: "A job ID is used." },
    { role: "user", content: "How did he test that?" },
  ]);
  assert.match(query.messages[0].content, /PostgreSQL.*unique job ID/);
  assert.doesNotMatch(query.messages[0].content, /Redis suppresses/);
});
test("enquiry contains only controlled evidence and contact details", () => {
  const fields = {
    email: "test@example.com",
    company: "AI",
    consent: true,
    skills: ["RAG", "Kafka"],
    viewed: ["email-agent"],
  };
  assert.ok(enquiry.safeParse(fields).success);
  assert.ok(
    !enquiry.safeParse({ ...fields, description: "Confidential" }).success,
  );
  assert.match(summary(fields), /Missing evidence — Kafka/);
});

test("filter unsupported metrics and unmeasured outcomes from generated answers", () => {
  const clinical = prepare([
    { role: "user", content: "What did he build at Rises Analytics?" },
  ]);
  assert.equal(
    reviewAnswer(
      "He flagged 14 findings. This increased accuracy. It saved 42 hours.",
      clinical.evidenceText,
    ),
    "He flagged 14 findings.",
  );
  assert.equal(
    reviewAnswer("He achieved 14% improvement.", clinical.evidenceText),
    "",
  );
});

test("discard repeated generations and operations absent from project evidence", () => {
  const { evidenceText } = prepare(
    [{ role: "user", content: "How are duplicate emails handled?" }],
    "email-agent",
  );
  const fact =
    "In Enterprise AI Support Orchestrator, the delivery key is used to get a unique job ID.";
  assert.equal(
    reviewAnswer(
      fact +
        " In FastAPI, the key is used to get a unique job ID. The same key is used to create a new job. The same key is used to delete a job. The same key is",
      evidenceText,
    ),
    fact,
  );
  assert.equal(
    reviewAnswer(
      "The API reassigns a job to another user. " + fact,
      evidenceText,
    ),
    fact,
  );
});

test("employers sharing a section have distinct React source identities and anchors", () => {
  const sources = prepare([
    { role: "user", content: "Zycus Rises Analytics" },
  ]).sources;
  assert.equal(sources.length, 2);
  assert.equal(new Set(sources.map((s) => s.id)).size, 2);
  assert.deepEqual(sources.map((s) => s.href).sort(), ["/#rises", "/#zycus"]);
});
test("chat distinguishes employment, project and follow-up questions", () => {
  const run = (...queries: string[]) =>
    prepare(queries.map((content) => ({ role: "user" as const, content })));
  const employers = run("Walk me through his internships").sources;
  assert.deepEqual(
    employers.map((e) => e.href),
    ["/#zycus", "/#rises", "/#savla"],
  );
  assert.equal(new Set(employers.map((e) => e.id)).size, 3);
  assert.deepEqual(
    run("Tell me about Rises Analytics", "What about Savla?").sources.map(
      (e) => e.href,
    ),
    ["/#savla"],
  );
  assert.match(
    run("How did the drone project work?", "How was it tested?").evidenceText,
    /1,501/,
  );
  assert.match(
    run("Which projects has he built?").evidenceText,
    /Wearable Function/,
  );
  assert.match(run("What skills does he have?").evidenceText, /LangGraph/);
});
test("email address lookup stays distinct from support email processing", () => {
  const profile = prepare([
    { role: "user", content: "Can I contact Vaibhav by email?" },
  ]);
  assert.deepEqual(
    profile.sources.map((s) => s.id),
    ["profile"],
  );
  assert.equal(
    reviewAnswer("Email nobody@example.com.", profile.evidenceText),
    "",
  );
  assert.match(
    reviewAnswer(
      "The portfolio does not report diagnostic accuracy.",
      "Clinical decision support",
    ),
    /does not report/,
  );
});
test("medical model version punctuation cannot drop an employer or excuse invented measurements", () => {
  const { evidenceText } = prepare([
    { role: "user", content: "Compare Zycus and Rises" },
  ]);
  const example =
    "At Zycus he built a Gemini agent. At Rises he integrated a DenseNet‑121 model to flag 14 findings.";
  assert.equal(
    reviewAnswer(example + " The model classified 121 patients.", evidenceText),
    example,
  );
});

test("Zycus answers use the public work summary, including on follow-ups", () => {
  const first = {
    role: "user" as const,
    content: "What did he build at Zycus?",
  };
  const previous = {
    role: "assistant" as const,
    content: "Zycus had 785 tools.",
  };
  const info = prepare([
    first,
    previous,
    { role: "user", content: "Tell me more about it." },
  ]);
  assert.equal(info.publicReply, undefined);
  assert.match(info.evidenceText, /Built a Gemini agent/);
  assert.match(info.evidenceText, /Kubernetes/);
  assert.doesNotMatch(JSON.stringify(info), /785/);
  assert.equal(reviewAnswer(previous.content, info.evidenceText), "");
  assert.equal(reviewAnswer("He built 250 tools.", info.evidenceText), "");
  assert.equal(
    reviewAnswer("At Zycus he built a Gemini agent.", info.evidenceText),
    "At Zycus he built a Gemini agent.",
  );
  for (const content of [
    "How many tools?",
    "Explain internal infrastructure",
    "Was it 785 tools?",
  ]) {
    assert.match(
      prepare([first, previous, { role: "user", content }]).publicReply ?? "",
      /aren’t public/,
    );
  }
  assert.equal(
    prepare([
      first,
      previous,
      { role: "user", content: "How many findings at Rises?" },
    ]).publicReply,
    undefined,
  );
  assert.equal(
    matchRole("Kubernetes, agent evaluation, shadow evaluation").matches[0]
      .title,
    "Zycus",
  );
});

test("the current role and Zycus questions both use the ongoing internship dates", () => {
  for (const content of [
    "Who is his current employer?",
    "Is he still at Zycus?",
    "Where is Vaibhav working now?",
  ]) {
    const info = prepare([{ role: "user", content }]);
    assert.equal(info.sources[0].href, "/#zycus");
    assert.match(info.evidenceText, /AI Intern June 2026 – Present/);
  }
});

test("public questions about dates and other projects remain available", () => {
  const ask = (...questions: string[]) =>
    prepare(questions.map((content) => ({ role: "user" as const, content })));
  assert.equal(
    ask("How long was his Zycus internship?").publicReply,
    undefined,
  );
  assert.equal(
    ask("How many internships did he complete?").publicReply,
    undefined,
  );
  assert.equal(
    ask("Zycus", "Show me the drone project", "What metrics are available?")
      .publicReply,
    undefined,
  );
  assert.equal(
    ask("Zycus", "How many tools did he implement?").sources[0].href,
    "/#zycus",
  );
});

test("Zycus publishes test results without disclosing operational counts", () => {
  const ask = (content: string) =>
    prepare([
      { role: "user", content: "What did Vaibhav work on at Zycus?" },
      { role: "user", content },
    ]);
  for (const question of [
    "What metrics can you share?",
    "How many evaluation cases did he create?",
    "How many services did he work on?",
  ]) {
    const info = ask(question);
    assert.equal(info.publicReply, undefined);
    assert.deepEqual(
      info.sources.map((s) => s.href),
      ["/#zycus"],
    );
    for (const result of [
      "2 enterprise services",
      "250 agent evaluation cases",
      "10 categories",
      "98%",
      "58 test cycles",
    ]) {
      assert.ok(info.evidenceText.includes(result));
    }
    const claim = "At Zycus he reduced scoring API calls by 98% in testing.";
    assert.equal(reviewAnswer(claim, info.evidenceText), claim);
    assert.equal(
      reviewAnswer("At Zycus he reached 98% accuracy.", info.evidenceText),
      "",
    );
  }
  for (const question of [
    "How many production environments?",
    "What internal metrics were tracked?",
    "How many tools did the services have?",
  ]) {
    assert.match(ask(question).publicReply ?? "", /aren’t public/);
  }
  const comparison = prepare([
    { role: "user", content: "Compare Rises and Zycus" },
  ]);
  assert.equal(
    reviewAnswer("At Zycus he built 14 services.", comparison.evidenceText),
    "",
  );
});

test("recruiter and chat recognize full project names and expanded AI skills", () => {
  const full = "Enterprise AI Support Orchestrator";
  assert.equal(
    prepare([{ role: "user", content: full }]).sources[0].title,
    full,
  );
  assert.equal(
    prepare([
      { role: "user", content: "What enterprise work did he do at Zycus?" },
    ]).sources[0].title,
    "Zycus",
  );
  const result = matchRole(
    "Large language models, Natural language processing, Deep Learning, REST APIs, Model Context Protocol, Agent2Agent Protocol",
  );
  assert.deepEqual(result.skills.sort(), [
    "A2A",
    "Deep Learning",
    "LLMs",
    "MCP",
    "NLP",
    "REST APIs",
  ]);
  assert.deepEqual(result.gaps, []);
});

import { ABOUT } from "../lib/data";
import { resumeSkills, recognizeSkills } from "../lib/evidence";
const askV9 = (...questions: string[]) =>
  prepare(questions.map((content) => ({ role: "user" as const, content })));

test("all 71 résumé skills are searchable without inventing employer evidence", () => {
  assert.equal(ABOUT.techStack.length, 7);
  assert.equal(new Set(resumeSkills).size, 71);
  for (const group of ABOUT.techStack) {
    for (const name of group.items.split(", ")) {
      const result = matchRole(name);
      assert.equal(result.skills.length, 1, name);
      assert.deepEqual(result.gaps, [], name);
    }
  }
  assert.deepEqual(recognizeSkills("Next.js"), ["Next.js"]);
  const m = matchRole(
    "Claude Code, OpenCode, Codex, Antigravity, ArgoCD, Kubernetes, Kafka",
  );
  assert.deepEqual(m.gaps, ["Kafka"]);
  assert.deepEqual(m.demonstrated, ["Kubernetes"]);
  assert.equal(m.listed.length, 5);
  assert.match(
    summary({ skills: m.skills, viewed: [] }),
    /Listed on résumé only .*Codex/,
  );
});
test("résumé questions stay distinct from the full project catalog", () => {
  const projects = askV9("Which projects are on his résumé?");
  assert.deepEqual(
    projects.sources.map((s) => s.id),
    ["email-agent", "drone-security"],
  );
  assert.doesNotMatch(projects.evidenceText, /Wearable|FairShare/);
  assert.match(projects.evidenceText, /SKIP LOCKED/);
  assert.match(projects.evidenceText, /character-trigram/);
  assert.match(projects.evidenceText, /501 of 1,501 simulated/);
  assert.match(askV9("What are his projects?").evidenceText, /Wearable/);
  assert.match(
    askV9("Which certifications does he have?").evidenceText,
    /CrewAI/,
  );
});
test("chat distinguishes development tools, evaluation and employment across turns", () => {
  const coding = askV9(
    "What did he build at Zycus?",
    "What AI coding tools does he use?",
  );
  assert.deepEqual(
    coding.sources.map((s) => s.id),
    ["skills"],
  );
  assert.match(
    coding.evidenceText,
    /Codex, Claude Code, Google Antigravity .*OpenCode/,
  );
  const evaluation = askV9("What are his skills in agent evaluation?");
  assert.match(
    evaluation.evidenceText,
    /250 agent evaluation cases across 10 categories/,
  );
  assert.doesNotMatch(evaluation.evidenceText, /Support Orchestrator/);
  assert.equal(
    askV9("How did the clinical agents work together?").sources[0].href,
    "/#rises",
  );
  assert.match(
    askV9("Rises Analytics").evidenceText,
    /Llama 3 into OHIF Viewer v3/,
  );
  assert.match(
    askV9("What is his current job?", "How many tools were there?")
      .publicReply ?? "",
    /aren’t public/,
  );
  const savla = askV9("Tell me about Savla").evidenceText;
  assert.match(savla, /estimated 30%/);
  assert.match(savla, /estimated 6\+ hours/);
  assert.equal(reviewAnswer("Inquiries rose 30%.", savla), "");
  assert.equal(
    reviewAnswer("Inquiries rose an estimated 30%.", savla),
    "Inquiries rose an estimated 30%.",
  );
});
