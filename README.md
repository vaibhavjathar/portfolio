# Vaibhav Jathar · Portfolio

Use Node 22. Run `npm ci` and `npm run dev -- --hostname 127.0.0.1` to serve the Next.js UI and API routes together at http://127.0.0.1:3000. The browser labs, recruiter matching and portfolio search work without credentials.

## Explore

- [Recruiter mode](http://127.0.0.1:3000/recruiter) extracts a fixed vocabulary in the browser. Coverage counts documented skills. It cannot assess experience level or qualifications. Job text never enters the chat or metrics payload.
- Open a featured project to inspect its diagram, experiment with a calculation, or read the pinned Python source for the two public repositories. Email and telemetry labs port selected rules. The wearable lab runs the trained model in JavaScript.
- Open the assistant with Cmd/Ctrl + K. Use `/help`, `/projects`, `/email`, `/drone`, `/iot` or `/recruiter`. Voice input requires browser support and microphone permission. A browser may send audio to its speech service.
- Update public facts in `lib/data.ts` and test evidence in `lib/evidence.ts`. Compile only reviewed local MDX sources listed in `lib/articles.ts`.
- Rebuild the wearable weights with `PYTHONPATH=../iot ../iot/.venv/bin/python scripts/export_model.py` using the predictor revision pinned in the study.

## Optional configuration

Set secrets in the deployment environment or an ignored `.env.local` file and restart Next.js.

| Variable | Purpose |
| --- | --- |
| GROQ_API_KEY, GROQ_MODEL | Enable generated answers from public evidence. Model override is optional. Only validated portfolio links are offered for navigation. |
| OPENAI_API_KEY | Add semantic embeddings to local TF-IDF retrieval. Sends chat queries and public records to the embedding provider. |
| RESEND_API_KEY, RESEND_FROM | Enable contact delivery with a verified sender. The direct email link always works. |
| GITHUB_READ_TOKEN | Optional read-only token for public repository stats and Actions. No token is required for anonymous requests. |
| GITHUB_WEBHOOK_SECRET | Configure matching JSON push and workflow_run webhooks on each public featured repository to POST /api/github. A valid signature refreshes the tagged cache on the next request. Otherwise data refreshes after 15 minutes. |
| UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN | Enable shared fixed-window request limits and metrics. Without Redis, throttling is per server process. Use TRUST_PROXY=1 only when the proxy overwrites X-Real-IP. |
| NEXT_PUBLIC_ANALYTICS=1, ANALYTICS_SECRET | Opt into aggregate page counts at build time with Redis configured. Use a long random dashboard token at /analytics. Counts are page views. No visitor ID is assigned. |
| SITE_URL | Override the origin used by sitemap and metadata. |

## Checks

Run `npm run check`, `npm run lint` and `npm test`. GitHub Actions also verifies the Redis script and counters on an isolated instance, builds production assets, runs Playwright against the production server and uploads screenshots with a Lighthouse report. Provider credentials are excluded from CI.
