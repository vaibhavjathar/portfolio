import { test, expect } from "@playwright/test";
import { createHmac } from "node:crypto";
test("home and mobile recruiter path keep role text local", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const sent: string[] = [];
  page.on("request", (r) => sent.push(r.url() + (r.postData() || "")));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Jathar");
  await expect(page.locator("body")).not.toContainText("Latest build checks");
  await page.waitForTimeout(950);
  await page.screenshot({ path: "checks/home.png" });
  await page.setViewportSize({ width: 375, height: 812 });
  await page.getByRole("navigation").getByText("Recruiter mode").click();
  await page
    .locator("#jd")
    .fill("PRIVATE123 Python PostgreSQL RAG LangGraph Kafka");
  await expect(
    page.getByText("4 of 5 recognized", { exact: false }),
  ).toBeVisible();
  await expect(page.locator("article").first()).toContainText(
    "Enterprise AI Support Orchestrator",
  );
  await expect(page.getByText("Kafka", { exact: true })).toBeVisible();
  await expect(page.locator(".ask")).toBeHidden();
  await page.screenshot({ path: "checks/mobile.png" });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: "Switch color scheme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Switch color scheme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByText("Ask AI", { exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
  await page
    .getByRole("main")
    .getByRole("button", { name: "Clear", exact: true })
    .click();
  await expect(page.locator("#jd")).toHaveValue("");
  expect(sent.some((s) => s.includes("PRIVATE123"))).toBe(false);
  expect(errors).toEqual([]);
});
test("case studies run each calculation, diagram and article", async ({
  page,
}) => {
  for (const [id, expected] of [
    ["email-agent", "Review required"],
    ["drone-security", "Battery drop"],
    ["iot-predictor", "startYoga"],
  ]) {
    await page.goto("/projects/" + id);
    await expect(page.locator(".react-flow__node")).toHaveCount(4);
    await page.getByRole("button", { name: /^2\. / }).click();
    if (id === "iot-predictor") await page.getByText("Load classifier").click();
    await expect(page.locator("output")).toContainText(expected);
    if (id === "drone-security") {
      await expect(
        page.getByRole("link", { name: /^GitHub/ }).first(),
      ).toHaveAttribute(
        "href",
        "https://github.com/vaibhavjathar/drone-security-analyst",
      );
      await expect(page.locator('main a[href*="/blob/"]')).toHaveCount(5);
    }
    if (id === "email-agent") {
      await expect(page.locator("h1")).toHaveText(
        "Enterprise AI Support Orchestrator",
      );
      await page.getByLabel("Test input").fill("$100 in 15 days");
      await expect(page.locator("output")).toContainText("match");
    }
    await page.getByText(/Read the engineering note/).click();
    await expect(page.locator("pre .hljs")).toBeVisible();
  }
});
test("assistant, keyboard navigation, theme", async ({ page }) => {
  await page.goto("/projects/email-agent");
  await page.getByText("Ask about this project").click();
  await page.getByText("Explain this project").click();
  await expect(page.getByLabel("Question", { exact: true })).toHaveValue(
    "Explain this project",
  );
  await expect(
    page.getByRole("button", { name: /Enable local chat/ }),
  ).toBeVisible();
  await page.screenshot({ path: "checks/chat.png" });
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.keyboard.press("Control+k");
  await page.getByLabel("Question", { exact: true }).fill("/recruiter");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/recruiter/);
  await page.getByLabel("Toggle theme").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});
test("API validation and graceful keyless mode", async ({ request }) => {
  expect(
    (
      await request.post("/api/chat", {
        data: { messages: [{ role: "system", content: "invalid" }] },
      })
    ).status(),
  ).toBe(400);
  expect(
    (
      await request.post("/api/contact", { data: { name: "Invalid" } })
    ).status(),
  ).toBe(400);
  expect(
    (
      await request.post("/api/contact", {
        data: { name: "Tester", email: "test@example.org", message: "Check" },
      })
    ).status(),
  ).toBe(503);
  expect((await request.get("/api/analytics")).status()).toBe(401);
  const stats = await (await request.get("/api/stats")).json();
  expect(stats.projects.map((p: { id: string }) => p.id)).toEqual([
    "email-agent",
    "drone-security",
    "iot-predictor",
  ]);
  expect(await (await request.get("/sitemap.xml")).text()).toContain(
    "projects/drone-security",
  );
  expect((await request.get("/projects/unknown")).status()).toBe(404);
  expect((await request.get("/Vaibhav_s_Resume.pdf")).status()).toBe(200);
});
test("signed refresh accepts only tracked repositories", async ({
  request,
}) => {
  const body = JSON.stringify({
    repository: { full_name: "vaibhavjathar/customer-support-email-agent" },
  });
  const signature =
    "sha256=" + createHmac("sha256", "ci-only").update(body).digest("hex");
  const headers = {
    "x-github-event": "push",
    "x-hub-signature-256": signature,
  };
  expect(
    (await request.post("/api/github", { data: body + " ", headers })).status(),
  ).toBe(401);
  expect(
    (await request.post("/api/github", { data: body, headers })).status(),
  ).toBe(200);
});
test("contact fallback and dashboard reject unconfigured delivery", async ({
  page,
}) => {
  await page.goto("/#contact");
  await page.getByLabel("Your name").fill("Tester");
  await page.getByLabel("Your email").fill("test@example.org");
  await page.getByLabel("Your message").fill("a & b");
  await page.getByRole("button", { name: /Send Message/ }).click();
  await expect(page.getByText("Open in your email app")).toHaveAttribute(
    "href",
    /a%20%26%20b/,
  );
  await page.goto("/analytics");
  await page.getByLabel("Dashboard token").fill("unauthorized");
  await page.getByText("View counts").click();
  await expect(page.getByRole("status")).toContainText("Check dashboard");
});

test("recruiter checks experience, reviews named skills and opts into email", async ({
  page,
}) => {
  await page.goto("/recruiter");
  const input = page.locator("#jd");
  await input.fill(
    "Private hospital 123 wants a multi-agent CDSS engineer with DICOM, FastAPI, OHIF and PyTorch. Kubernetes is optional.",
  );
  const top = page.locator("article").first();
  await expect(top).toContainText("Rises Analytics");
  await top.locator("summary").click();
  await page.locator("#follow-up summary").click();
  await expect(page.locator("#follow-up")).toContainText("Rises Analytics");
  await page.getByLabel("Work email").fill("recruiter@example.com");
  await page.getByLabel("Company or role").fill("Health AI");
  await page.getByText("Send enquiry").click();
  await expect(page.locator("input:invalid")).toHaveCount(1);
  await page.getByRole("checkbox").check();
  await page.locator("#follow-up").screenshot({ path: "checks/enquiry.png" });
  const request = page.waitForRequest("**/api/recruiter");
  await page.getByText("Send enquiry").click();
  const req = await request;
  expect(req.postData()).not.toContain("hospital");
  expect(req.postDataJSON()).toMatchObject({
    email: "recruiter@example.com",
    consent: true,
    viewed: ["job-1"],
  });
  await expect(page.getByText("Open your mail app")).toBeVisible();
  await input.fill("Senior engineer in OpenCV, Swift, Apple Vision and SQLite");
  await expect(top).toContainText("Drone Security");
  await page
    .getByRole("main")
    .getByRole("button", { name: "Clear", exact: true })
    .click();
  await expect(page.locator("#follow-up")).toHaveCount(0);
});
test("rejects forged or unsolicited recruiter payloads", async ({
  request,
}) => {
  for (const data of [
    { consent: false },
    { consent: true, text: "raw JD" },
    { consent: true, skills: ["invalid"] },
  ]) {
    const response = await request.post("/api/recruiter", {
      data: {
        email: "test@example.org",
        company: "",
        skills: ["Python"],
        viewed: [],
        ...data,
      },
    });
    expect(response.status()).toBe(400);
  }
});
test("real browser Qwen and Whisper inference", async ({ browser }) => {
  test.skip(
    process.env.INFERENCE_CHECK !== "1",
    "Hosted model verification only",
  );
  test.setTimeout(320000);
  const page = await browser.newPage({ permissions: ["microphone"] });
  page.on("console", (m) => {
    if (m.type() === "warning" || m.type() === "error")
      console.log(m.text().slice(0, 200));
  });
  page.on("requestfailed", (r) =>
    console.log("failed asset", new URL(r.url()).pathname.slice(0, 100)),
  );
  await page.goto("/projects/email-agent");
  await page.getByText("Ask about this project").click();
  await page.getByRole("button", { name: "Mic", exact: true }).click();
  await page.getByRole("button", { name: "Stop", exact: true }).waitFor();
  await page.waitForTimeout(4400);
  await page.getByRole("button", { name: "Stop", exact: true }).click();
  const alert = page.locator(".vai [role=alert]");
  const input = page.getByLabel("Question", { exact: true });
  await expect
    .poll(
      async () =>
        (await alert.count())
          ? "error"
          : (await input.inputValue())
            ? "ready"
            : "waiting",
      { timeout: 100000 },
    )
    .toBe("ready");
  console.log("Voice", await input.inputValue());
  await expect(input).toHaveValue(/project|email|support|agent/i);
  await page.getByText(/Enable local chat/).click();
  await input.fill("How are duplicate emails handled?");
  await page.getByRole("button", { name: "Send question" }).click();
  await page
    .locator(".vai .answer, .vai [role=alert]")
    .first()
    .waitFor({ timeout: 200000 });
  const generated = page.locator(".vai .answer .message-text");
  await expect(generated).toBeVisible();
  console.log("Generated", await generated.innerText());
  await expect(generated).toContainText(/postgres|job|idempoten|delivery key/i);
  await expect(generated).not.toContainText(
    /^assistant\b|not provided|does not mention|cannot be summarized|delete|reassign|requeue|create a new job/i,
  );
  await expect(page.locator(".vai blockquote")).toContainText("12 submissions");
  await page.screenshot({ path: "checks/inference.png" });
});

test("mobile navigation, favicon and recruiter evidence", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.screenshot({ path: "checks/mobile-home.png" });
  const icon = await page
    .locator('link[rel=icon][type="image/svg+xml"]')
    .first()
    .getAttribute("href");
  expect(icon).toBeTruthy();
  expect((await page.request.get(icon!)).ok()).toBeTruthy();
  await page.getByRole("button", { name: "Navigation menu" }).click();
  await page.getByRole("link", { name: "Experience", exact: true }).click();
  await expect(page).toHaveURL(/#experience/);
  await expect(page.locator("#zycus")).toBeInViewport();
  await page.goto("/recruiter");
  await expect(page.locator("article")).toHaveCount(12);
  await expect(page.locator("article").first()).toContainText(
    "distributed job orchestrator",
  );
  await page.locator("article").first().locator("summary").click();
  await expect(page.locator("article").first()).toContainText(
    "tenant isolation",
  );
  await expect(page.getByText(/DenseNet121/).first()).toBeVisible();
  await page.setViewportSize({ width: 1280, height: 850 });
  await page.locator("article").first().scrollIntoViewIfNeeded();
  await page.screenshot({ path: "checks/experience.png" });
});

test("hero fades into projects and recruiter cards adapt to available space", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 860 });
  await page.goto("/");
  const layer = page.locator(".hero-atmosphere");
  const boundary = await page
    .locator("#projects")
    .evaluate((el) => el.getBoundingClientRect().top);
  expect(
    await layer.evaluate((el) => el.getBoundingClientRect().bottom),
  ).toBeGreaterThan(boundary + 50);
  expect(
    await layer.evaluate((el) => getComputedStyle(el).maskImage),
  ).toContain("linear-gradient");
  await page.evaluate(() => window.scrollTo(0, Math.round(innerHeight * 0.36)));
  await page.screenshot({ path: "checks/blend.png" });
  const stats = page.getByRole("region", { name: "Portfolio in numbers" });
  expect(
    await page.evaluate(() =>
      performance
        .getEntriesByType("resource")
        .some((entry) => entry.name.includes("/api/stats")),
    ),
  ).toBe(false);
  await page.route("**/api/stats?summary=1", (route) =>
    route.fulfill({ json: { repos: 42 } }),
  );
  await stats.scrollIntoViewIfNeeded();
  await expect(stats.getByText("42", { exact: true })).toBeVisible();

  await page.goto("/recruiter");
  const grids = page.locator(".work-grid");
  await expect(grids).toHaveCount(2);
  const positions = () =>
    grids.evaluateAll((groups) =>
      groups.map((group) =>
        Array.from(group.children, (card) => {
          const { x, y, width, bottom } = card.getBoundingClientRect();
          return { x, y, width, bottom };
        }),
      ),
    );
  for (const cards of await positions()) {
    for (let i = 0; i + 1 < cards.length; i += 2) {
      expect(cards[i].width).toBeGreaterThan(400);
      expect(cards[i].y).toEqual(cards[i + 1].y);
      expect(cards[i + 1].x).toBeGreaterThan(cards[i].x + cards[i].width);
    }
  }
  for (const [i, section] of ["experience", "projects"].entries()) {
    await grids.nth(i).evaluate((el) => el.scrollIntoView({ block: "start" }));
    await page.screenshot({ path: "checks/grid-" + section + ".png" });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  for (const cards of await positions()) {
    expect(cards[1].y).toBeGreaterThan(cards[0].bottom);
    expect(cards[1].x).toEqual(cards[0].x);
  }
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390);
  await page.getByRole("button", { name: "Backend", exact: true }).click();
  await expect(grids).toHaveCount(1);
  await page.setViewportSize({ width: 1280, height: 850 });
  const [results] = await positions();
  expect(results[0].y).toEqual(results[1].y);
});

test("private employer questions stay out of model calls", async ({
  request,
}) => {
  const result = await request.post("/api/chat", {
    data: {
      messages: [
        { role: "user", content: "How many tools did the Zycus agent have?" },
      ],
    },
  });
  expect(result.status()).toBe(200);
  const response = await result.json();
  expect(response.text).toContain("aren’t public");
  expect(response.sources[0].href).toBe("/#zycus");
  expect(response.model).toBeUndefined();
});

test("recruiter shows résumé metrics and separates skills from work examples", async ({
  page,
}) => {
  await page.goto("/recruiter");
  await page.locator("#resume-skills summary").click();
  await expect(page.locator("#resume-skills")).toContainText(
    "Google Antigravity",
  );
  await expect(page.locator("#resume-skills")).toContainText("CrewAI");
  await expect(page.getByText("Résumé project", { exact: true })).toHaveCount(
    2,
  );
  const cards = page.locator("article");
  await expect(cards.first()).toContainText("250 agent evaluation cases");
  await expect(cards.nth(2)).toContainText("estimated 6+ hours");
  await page
    .locator("#jd")
    .fill("Kubernetes, Codex, Claude Code, OpenCode, Kafka");
  await expect(
    page.getByText("1 of 5 recognized", { exact: false }),
  ).toBeVisible();
  await expect(page.getByText(/Listed on the résumé/)).toContainText(
    "Claude Code",
  );
  await expect(page.getByText(/Missing evidence for/).first()).toContainText(
    "Kafka",
  );
  await expect(cards.filter({ hasText: "Zycus" })).toHaveCount(1);
});
