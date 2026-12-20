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
  await page.screenshot({ path: "checks/home.png" });
  await page.setViewportSize({ width: 375, height: 812 });
  await page.getByRole("navigation").getByText("Recruiter mode").click();
  await page
    .locator("#jd")
    .fill("PRIVATE123 Python PostgreSQL RAG LangGraph Kafka");
  await expect(
    page.getByText("4 of 5 recognized", { exact: false }),
  ).toBeVisible();
  await expect(page.locator("article").first()).toContainText("AI Support");
  await expect(page.getByText("Kafka", { exact: true })).toBeVisible();
  await expect(page.locator(".ask")).toBeHidden();
  await page.screenshot({ path: "checks/mobile.png" });
  await page.getByText("Ask AI", { exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
  await page.getByText("Clear", { exact: true }).click();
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
      await expect(page.getByText("Private repository")).toBeVisible();
      await expect(page.locator('main a[href*="github.com"]')).toHaveCount(0);
    }
    if (id === "email-agent") {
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
  await expect(page.locator(".bubble.assistant")).toContainText("PostgreSQL");
  await page.keyboard.press("Escape");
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
  expect(stats.projects).toHaveLength(2);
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
