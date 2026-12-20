"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { studies } from "@/lib/evidence";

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
type Msg = {
  role: "assistant" | "user";
  content: string;
  sources?: { title: string; href: string }[];
  mode?: string;
};
type Recognition = {
  start: () => void;
  abort: () => void;
  onresult: (e: { results: { transcript: string }[][] }) => void;
  onerror: () => void;
  onend: () => void;
};
export default function AIAgent() {
  const path = usePathname();
  const id = path.split("/")[2];
  const project = Object.hasOwn(studies, id) ? id : undefined;
  const dialog = useRef<HTMLDialogElement>(null),
    input = useRef<HTMLInputElement>(null),
    end = useRef<HTMLDivElement>(null);
  const mic = useRef<Recognition | null>(null);
  const [text, set] = useState(""),
    [messages, update] = useState<Msg[]>([]),
    [busy, wait] = useState(false),
    [voice, status] = useState("");
  useEffect(() => {
    const open = () => {
      if (location.hash === "#ask") dialog.current?.showModal();
    };
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        dialog.current?.showModal();
      }
    };
    open();
    window.addEventListener("hashchange", open);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("hashchange", open);
      window.removeEventListener("keydown", key);
      mic.current?.abort();
      window.speechSynthesis?.cancel();
    };
  }, []);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [messages, busy]);
  function listen() {
    const w = window as Window & {
      SpeechRecognition?: new () => Recognition;
      webkitSpeechRecognition?: new () => Recognition;
    };
    const Api = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Api) return status("Voice input unavailable. Type your question.");
    if (mic.current) {
      mic.current.abort();
      return;
    }
    const m = (mic.current = new Api());
    m.onresult = (e) => set(e.results[0][0].transcript.slice(0, 800));
    m.onerror = () =>
      status("Voice input unavailable. Check microphone permission.");
    m.onend = () => {
      mic.current = null;
      status((old) => (old === "Listening…" ? "" : old));
    };
    status("Listening…");
    m.start();
  }
  async function ask(value: string) {
    const q = value.trim();
    if (!q || busy) return;
    if (Object.hasOwn(commands, q)) {
      location.assign(commands[q]);
      dialog.current?.close();
      return;
    }
    set("");
    status("");
    if (q.startsWith("/")) {
      update([
        ...messages,
        {
          role: "assistant",
          content: "Available commands · " + Object.keys(commands).join(" "),
        },
      ]);
      return;
    }
    const history: Msg[] = [...messages, { role: "user", content: q }];
    update(history);
    wait(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          project,
          messages: history
            .slice(-7)
            .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) })),
        }),
      });
      const data = await response.json();
      update([
        ...history,
        {
          role: "assistant",
          content: data.text || data.error,
          sources: data.sources,
          mode: data.mode,
        },
      ]);
    } catch {
      update([
        ...history,
        {
          role: "assistant",
          content: "Couldn’t reach the assistant. Try /projects.",
        },
      ]);
    } finally {
      wait(false);
      input.current?.focus();
    }
  }
  return (
    <>
      <button className="ask" onClick={() => dialog.current?.showModal()}>
        Ask Vaibhav’s AI <kbd>⌘ K</kbd>
      </button>
      <dialog
        className="assistant"
        ref={dialog}
        aria-label="Portfolio assistant"
        onClose={() => {
          mic.current?.abort();
          window.speechSynthesis?.cancel();
          if (location.hash === "#ask")
            history.replaceState(null, "", location.pathname + location.search);
        }}
      >
        <div className="row justify-between">
          <strong>Portfolio assistant</strong>
          <button onClick={() => dialog.current?.close()}>Close ×</button>
        </div>
        <p className="muted">
          Public work only. Questions may go to AI providers. Dictation uses
          browser speech services. Type /help for commands.
        </p>
        <div className="chat" aria-live="polite">
          {!messages.length && (
            <div className="row">
              {(project
                ? ["Explain this project", "How was this tested?"]
                : [
                    "How does email review work?",
                    "Show drone evidence",
                    "/recruiter",
                    "/help",
                  ]
              ).map((q) => (
                <button className="btn" key={q} onClick={() => ask(q)}>
                  {q}
                </button>
              ))}
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={"bubble " + m.role}>
              <small>{m.mode || m.role}</small>
              <p>{m.content}</p>
              <div className="row">
                {m.sources?.map((s) => (
                  <a
                    key={s.href}
                    href={s.href}
                    onClick={() => dialog.current?.close()}
                  >
                    {s.title} ↗
                  </a>
                ))}
                {m.role === "assistant" && (
                  <button
                    onClick={() => {
                      if (!window.speechSynthesis)
                        return status("Speech unavailable");
                      speechSynthesis.cancel();
                      speechSynthesis.speak(
                        new SpeechSynthesisUtterance(m.content),
                      );
                    }}
                  >
                    Read aloud
                  </button>
                )}
              </div>
            </div>
          ))}
          {busy && <p>Searching…</p>}
          <div ref={end} />
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(text);
          }}
        >
          <input
            ref={input}
            aria-label="Question"
            maxLength={800}
            value={text}
            onChange={(e) => set(e.target.value)}
            placeholder="Ask a question or enter /help"
          />
          <div className="row">
            <button type="button" onClick={listen}>
              Dictate
            </button>
            <span role="status">{voice}</span>
            <button
              className="btn primary ml-auto"
              disabled={busy || !text.trim()}
            >
              Send
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
