// The hosted runner sends the REST command arrays to its disposable Redis service.
// This exercises the real rate-limit script, expiry and counters without an Upstash account.
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import assert from "node:assert/strict";
import { limit } from "../lib/server";
import { GET, POST } from "../app/api/analytics/route";

test("Redis enforces the limit and stores only aggregate page counts", async (t) => {
  const container = process.env.CI_REDIS_ID;
  assert.ok(container);
  t.mock.method(Date, "now", () => 1234567890000);
  process.env.UPSTASH_REDIS_REST_URL = "https://redis.invalid";
  process.env.UPSTASH_REDIS_REST_TOKEN = "ci-only";
  process.env.ANALYTICS_SECRET = "test-token";
  const cmd = (...args: string[]) =>
    JSON.parse(
      execFileSync(
        "docker",
        ["exec", container, "redis-cli", "--json", ...args],
        { encoding: "utf8" },
      ),
    );
  let lastKey = "";
  t.mock.method(globalThis, "fetch", (url: string, init: RequestInit) => {
    assert.equal(url, "https://redis.invalid");
    const args: string[] = JSON.parse(String(init.body)).map(String);
    if (args[0] === "EVAL") lastKey = args[3];
    return Response.json({ result: cmd(...args) });
  });
  const url = "http://example.org/api/analytics";
  const req = new Request(url);
  assert.equal(await limit(req, "sample", 1), undefined);
  assert.ok(cmd("TTL", lastKey) > 0);
  assert.equal((await limit(req, "sample", 1))?.status, 429);
  const post = (data: object) =>
    POST(
      new Request(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }),
    );
  assert.equal(
    (await post({ page: "recruiter", text: "never store this" })).status,
    400,
  );
  assert.equal((await post({ page: "recruiter" })).status, 204);
  assert.equal((await GET(req)).status, 401);
  const totals = await GET(
    new Request(url, { headers: { Authorization: "Bearer test-token" } }),
  );
  assert.deepEqual(await totals.json(), { counts: [0, 1, 0, 0] });
});
