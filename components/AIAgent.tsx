"use client";
import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";

import type { Turn } from "@/lib/chat";

const commands: Record<string, string> = {
  "/home": "/",
  "/projects": "/#projects",
  "/experience": "/#experience",
  "/about": "/#about",
  "/contact": "/#contact",
  "/recruiter": "/recruiter",
  "/blog": "/blog",
  "/email": "/projects/email-agent",
  "/drone": "/projects/drone-security",
  "/iot": "/projects/iot-predictor",
};
type Message = Turn & {
  sources?: { id: string; title: string; href: string; measure?: string }[];
};
export default function AIAgent({
  useMLX,
  hosted,
}: {
  useMLX: boolean;
  hosted: boolean;
}) {
  const path = usePathname(),
    id = path.split("/")[2],
    project = path.startsWith("/projects/") && id ? id : undefined;
  const [open, toggle] = useState(false),
    [input, setInput] = useState(""),
    [history, setHistory] = useState<Message[]>([]);
  const [offline, setOffline] = useState(false),
    [enabled, enable] = useState(useMLX || hosted),
    [loading, status] = useState(""),
    [error, warn] = useState(""),
    [recording, record] = useState(false);
  const box = useRef<HTMLInputElement>(null),
    feed = useRef<HTMLDivElement>(null),
    worker = useRef<Worker | null>(null);
  const mic = useRef<MediaRecorder | null>(null);
  const launch = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const show = () => {
      if (location.hash === "#ask") {
        toggle(true);
        window.history.replaceState(
          null,
          "",
          location.pathname + location.search,
        );
      }
    };
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        toggle(true);
      }
      if (e.key === "Escape") {
        record(false);
        toggle(false);
      }
    };
    show();
    window.addEventListener("hashchange", show);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("hashchange", show);
      window.removeEventListener("keydown", key);
      worker.current?.terminate();
      mic.current?.stream.getTracks().forEach((t) => t.stop());
    };
  }, []);
  useEffect(() => {
    if (open) box.current?.focus();
    else {
      const r = mic.current;
      if (r) {
        r.onstop = null;
        r.stream.getTracks().forEach((t) => t.stop());
        mic.current = null;
      }
      window.speechSynthesis?.cancel();
    }
  }, [open]);
  useEffect(() => {
    const list = feed.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [history, loading, open]);
  function close() {
    toggle(false);
    record(false);
    launch.current?.focus();
  }
  function infer(data: object, task: string) {
    return new Promise<string>((resolve, reject) => {
      const w = (worker.current ??= new Worker("/inference/worker.js", {
        type: "module",
      }));
      const fail = () => {
        clearTimeout(timer);
        w.terminate();
        worker.current = null;
        reject(
          Error(
            "The local model could not load. Check your connection and available memory, then retry.",
          ),
        );
      };
      const timer = setTimeout(fail, 240000);
      w.onerror = fail;
      w.onmessage = ({ data }) => {
        if (data.error) return fail();
        if (data.progress !== undefined) {
          status(
            data.progress === 100
              ? task
              : "Loading model · " + data.progress + "%",
          );
          return;
        }
        clearTimeout(timer);
        resolve(data.text?.trim() || "");
      };
      w.postMessage(data);
    });
  }
  async function listen() {
    warn("");
    if (mic.current?.state === "recording") {
      mic.current.stop();
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder)
      return warn(
        "Recording needs HTTPS or localhost and a browser with microphone support.",
      );
    status("Requesting microphone…");
    let stream: MediaStream | undefined;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!feed.current) {
        stream.getTracks().forEach((t) => t.stop());
        status("");
        return;
      }
      const r = (mic.current = new MediaRecorder(stream));
      const chunks: Blob[] = [];
      const timer = setTimeout(() => {
        if (r.state === "recording") r.stop();
      }, 20000);
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = async () => {
        clearTimeout(timer);
        r.stream.getTracks().forEach((t) => t.stop());
        mic.current = null;
        record(false);
        status("Transcribing…");
        try {
          const context = new AudioContext({ sampleRate: 16000 });
          const buffer = await context
            .decodeAudioData(
              await new Blob(chunks, { type: r.mimeType }).arrayBuffer(),
            )
            .finally(() => context.close());
          const audio = buffer.getChannelData(0);
          if (!audio.some((n) => Math.abs(n) > 0.005))
            throw Error("No speech detected. Check the selected microphone.");
          const text = await infer({ audio }, "Transcribing…");
          if (text) setInput(text.slice(0, 800));
          else warn("No speech detected. Try again.");
        } catch (e) {
          warn(e instanceof Error ? e.message : "Could not read audio.");
        } finally {
          status("");
          box.current?.focus();
        }
      };
      r.start();
      status("");
      record(true);
    } catch (e) {
      stream?.getTracks().forEach((t) => t.stop());
      status("");
      warn(
        e instanceof DOMException && e.name === "NotAllowedError"
          ? "Microphone blocked. Allow microphone access for this site and retry."
          : "No microphone could be opened. Check your input device.",
      );
    }
  }
  async function send(raw: string) {
    const q = raw.trim();
    if (!q || loading || recording) return;
    if (Object.hasOwn(commands, q)) {
      close();
      location.assign(commands[q]);
      return;
    }
    if (q.startsWith("/")) {
      warn("Commands · " + Object.keys(commands).join(" "));
      setInput("");
      return;
    }
    if (!enabled) {
      setInput(q);
      warn("Your question is ready. Enable the model below, then press Send.");
      return;
    }
    warn("");
    status("Thinking…");
    setInput("");
    const next: Message[] = [...history, { role: "user", content: q }];
    setHistory(next);
    try {
      const turns = next.slice(-6).map(({ role, content }) => ({
        role,
        content: content.slice(0, 1600),
      }));
      let result: { text: string; sources: Message["sources"] };
      if ((useMLX || hosted) && !offline) {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: turns, project }),
        });
        const data = await response.json();
        if (!response.ok) throw Error(data.error);
        result = data;
      } else {
        const { prepare, reviewAnswer } = await import("@/lib/chat");
        const {
          publicReply,
          browserMessages: messages,
          subject,
          sources,
          evidenceText,
        } = prepare(turns, project);
        result = {
          text:
            publicReply ??
            reviewAnswer(
              await infer({ messages, subject }, "Thinking…"),
              evidenceText,
            ),
          sources,
        };
      }
      if (!result.text)
        throw Error(
          "I couldn’t verify that answer against the portfolio. Try asking about a specific project.",
        );
      setHistory([
        ...next,
        { role: "assistant", content: result.text, sources: result.sources },
      ]);
    } catch (e) {
      setHistory(history);
      setInput(q);
      warn(e instanceof Error ? e.message : "Request failed. Try again.");
    } finally {
      status("");
      box.current?.focus();
    }
  }
  return (
    <>
      <button
        className="ask fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
        ref={launch}
        style={{
          background: "var(--accent)",
          color: "var(--ink)",
          boxShadow: "0 0 26px #00ff4130",
        }}

        aria-label={open ? "Minimize AI assistant" : "Open AI assistant"}
        aria-expanded={open}
        onClick={() => (open ? close() : toggle(true))}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d={
              open
                ? "M18 6 6 18M6 6l12 12"
                : "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
            }
          />
        </svg>
      </button>

      {open && (
        <section
          className="vai"
          role="dialog"
          aria-label="V.ai portfolio assistant"
        >
          <header className="vai-bar">
            <span
              className="rounded-full w-2 h-2"
              style={{ background: loading ? "orange" : "var(--accent)" }}
            />
            <div>
              <b>V.ai</b> · <strong>VAIBHAV’S AI</strong>
              <br />
              <small>
                {offline
                  ? "Qwen 0.5B · Browser"
                  : useMLX
                    ? "Qwen3 4B · Mac"
                    : hosted
                      ? "GPT-OSS 120B · Groq"
                      : "Qwen 0.5B · Browser"}
              </small>
            </div>
            <button
              className="ml-auto"
              disabled={!!loading || recording}
              onClick={() => {
                setHistory([]);
                setInput("");
                warn("");
              }}
            >
              Clear
            </button>
            <button aria-label="Close" className="text-xl" onClick={close}>
              ×
            </button>
          </header>
          <div className="vai-feed" ref={feed} aria-live="polite">
            {!history.length && (
              <>
                <p>
                  Hi, I’m V.ai. Ask me about Vaibhav’s experience or how his
                  projects work.
                </p>
                {(project
                  ? ["Explain this project", "How was this tested?"]
                  : [
                      "What did Vaibhav build at Zycus?",
                      "How does the email agent handle retries?",
                      "How did the clinical agents work together?",
                    ]
                ).map((q) => (
                  <button
                    key={q}
                    className="suggestion"
                    onClick={() => send(q)}
                  >
                    {q}
                  </button>
                ))}
              </>
            )}
            {history.map((msg, i) => (
              <div
                key={i}
                className={msg.role === "user" ? "question" : "answer"}
              >
                <span className="message-text">{msg.content}</span>
                {msg.sources?.[0]?.measure && (
                  <blockquote className="mt-3 border-l-2 border-[var(--accent)] pl-3 text-xs leading-relaxed text-[var(--muted)]">
                    <strong>Project test</strong>
                    <br />
                    {msg.sources[0].measure}
                  </blockquote>
                )}
                {msg.sources && (
                  <div className="row mt-3 text-xs">
                    {msg.sources.map((s) => (
                      <a key={s.id} href={s.href} onClick={close}>
                        {s.title} ↗
                      </a>
                    ))}
                    <button
                      onClick={() => {
                        if (!window.speechSynthesis)
                          return warn("Audio playback unavailable.");
                        speechSynthesis.cancel();
                        speechSynthesis.speak(
                          new SpeechSynthesisUtterance(msg.content),
                        );
                      }}
                    >
                      Read aloud
                    </button>
                  </div>
                )}
              </div>
            ))}
            {loading && <p role="status">{loading}</p>}
            {error && <p role="alert">{error}</p>}
          </div>
          {!enabled && (
            <button
              className="action px-4 text-left"
              onClick={() => {
                enable(true);
                warn("");
                box.current?.focus();
              }}
            >
              Enable local chat · ~540 MB on first question
            </button>
          )}
          <div className="vai-notice">
            {hosted && !offline && (
              <>Chat messages go to Groq. Leave private information out. </>
            )}
            {(useMLX || hosted) && (
              <button
                className="action"
                type="button"
                disabled={!!loading || recording}
                onClick={() => {
                  setOffline(!offline);
                  enable(offline);
                  setHistory([]);
                  warn("");
                  setInput("");
                }}
              >
                {offline
                  ? "Return to " + (useMLX ? "Mac" : "Groq")
                  : "Use browser AI"}{" "}
                · clears chat
              </button>
            )}
            <br />
            Voice uses Whisper on this device (~70 MB first use). Review text
            before sending. Type /help for shortcuts.
          </div>
          <form
            className="vai-bar"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <button
              type="button"
              disabled={!!loading}
              onClick={listen}
              className="action"
            >
              {recording ? "Stop" : "Mic"}
            </button>
            <input
              aria-label="Question"
              maxLength={800}
              ref={box}
              placeholder="Ask about Vaibhav…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button
              type="submit"
              disabled={!!loading || recording || !input.trim()}
              aria-label="Send question"
            >
              →
            </button>
          </form>
        </section>
      )}
    </>
  );
}
