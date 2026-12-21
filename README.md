# Vaibhav Jathar · Portfolio

Use Node 22. Run `npm ci` and `npm run dev -- --hostname 127.0.0.1` to serve the Next.js UI and API routes together at http://127.0.0.1:3000. The browser labs, recruiter matching and browser AI work without credentials.

## Explore

- [Recruiter mode](http://127.0.0.1:3000/recruiter) extracts a fixed vocabulary in the browser. Coverage counts documented skills. It cannot assess experience level or qualifications. Job text stays in this tab. The optional enquiry form sends the contact address, optional company or role, recognized skills, gaps and opened items only after explicit consent. Anonymous visits cannot provide email addresses.
- Open a featured project to inspect its diagram, experiment with a calculation, or read the pinned Python source for the two public repositories. Email and telemetry labs port selected rules. The wearable lab runs the trained model in JavaScript.
- Open the assistant with Cmd/Ctrl + K. Use `/help`, `/projects`, `/email`, `/drone`, `/iot` or `/recruiter`. Allow microphone access on localhost or HTTPS for up to 20 seconds of dictation. Whisper transcribes audio on device (~70 MB on first use). Review the text before sending.
- Update public facts in `lib/data.ts` and test evidence in `lib/evidence.ts`. Compile only reviewed local MDX sources listed in `lib/articles.ts`.
- Rebuild the wearable weights with `PYTHONPATH=../iot ../iot/.venv/bin/python scripts/export_model.py` using the predictor revision pinned in the study.

## Assistant models

On Vercel, the server sends up to six turns and public portfolio evidence to Groq using GPT-OSS 120B when configured. Switching to browser mode clears the previous conversation. Browser users can enable Qwen2.5 0.5B in a browser worker. First use downloads about 540 MB from Hugging Face and this site, and may require a repeat download if browser storage is limited. In browser mode questions and audio stay on the device. On a configured Mac, chat uses the local Next.js API with MLX instead. Responses can contain errors. Check the linked work for evidence.

Both npm development and production build scripts bundle the worker and its WebAssembly runtime. GitHub browser checks on the upgrade branch use a synthesized microphone sample and run both models with real weights.

## Optional configuration

Set secrets in the deployment environment or an ignored `.env.local` file and restart Next.js.

| Variable | Purpose |
| --- | --- |
| GROQ_API_KEY | Sensitive server-side Vercel variable for hosted chat. Redeploy after rotation. Never use a public prefix. |
| PORTFOLIO_MLX_PYTHON, PORTFOLIO_MLX_CACHE | Optional on macOS. Set the absolute Python path in an environment with mlx-lm and the HF_HOME folder containing mlx-community/Qwen3-4B-Instruct-2507-4bit. Inference runs offline per request. Bind the local server to loopback. |
| RESEND_API_KEY, RESEND_FROM | Enable contact and recruiter enquiry delivery with a verified sender. The direct email link always works. |
| GITHUB_READ_TOKEN | Optional read-only token for public repository stats and Actions. No token is required for anonymous requests. |
| GITHUB_WEBHOOK_SECRET | Configure matching JSON push and workflow_run webhooks on each public featured repository to POST /api/github. A valid signature refreshes the tagged cache on the next request. Otherwise data refreshes after 15 minutes. |
| UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN | Enable shared fixed-window request limits and metrics. Without Redis, throttling is per server process. Use TRUST_PROXY=1 only when the proxy overwrites X-Real-IP. |
| NEXT_PUBLIC_ANALYTICS=1, ANALYTICS_SECRET | Opt into aggregate page counts at build time with Redis configured. Use a long random dashboard token at /analytics. Counts are page views. No visitor ID is assigned. |
| SITE_URL | Override the origin used by sitemap and metadata. |

## Checks

Run `npm run check`, `npm run lint` and `npm test`. GitHub Actions also verifies the Redis script and counters on an isolated instance, builds production assets, runs Playwright against the production server and uploads screenshots with three Lighthouse reports. Provider credentials are excluded from CI.
