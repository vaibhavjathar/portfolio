"use client";
import { useState } from "react";
import { policy, flight, predict, type Model } from "@/lib/lab";

export default function Lab({ id }: { id: string }) {
  const [text, set] = useState(
    id === "iot-predictor" ? "begin my yoga session" : "Expect $10 in 5 days.",
  );
  const [reference, change] = useState("Expect $100 in 15 days.");
  const [numbers, update] = useState(["18", "10", "35", "10"]);
  const [model, save] = useState<Model>();
  const [status, statusTo] = useState("");
  const prediction = model && predict(text, model);
  const input = (
    <input
      aria-label="Test input"
      maxLength={320}
      value={text}
      onChange={(e) => set(e.target.value)}
    />
  );
  return (
    <section className="panel" id="lab">
      <p className="eyebrow">Browser playground</p>
      {id === "email-agent" ? (
        <>
          <h3>Can this draft pass the quantity check?</h3>
          <p>
            Try changing 5 to 15. The check compares complete amounts and time
            periods.
          </p>
          <label>
            Policy
            <input
              maxLength={320}
              value={reference}
              onChange={(e) => change(e.target.value)}
            />
          </label>
          <label>Draft{input}</label>
          <output>{policy(text, reference)}</output>
        </>
      ) : id === "drone-security" ? (
        <>
          <h3>Check a telemetry sample</h3>
          <p>
            The previous reading had 40% battery at 30 m. Vary the next reading
            to trigger any of five rules.
          </p>
          <div className="grid grid-cols-2 gap-3">
            {[
              "Battery (%)",
              "Elapsed time (s)",
              "Altitude (m)",
              "Distance moved (m)",
            ].map((label, i) => (
              <label key={label}>
                {label}
                <input
                  type="number"
                  value={numbers[i]}
                  onChange={(e) =>
                    update(
                      numbers.map((n, j) => (j === i ? e.target.value : n)),
                    )
                  }
                />
              </label>
            ))}
          </div>
          <output>
            {numbers.includes("")
              ? "Complete each field."
              : flight(+numbers[0], +numbers[1], +numbers[2], +numbers[3])}
          </output>
        </>
      ) : (
        <>
          <h3>Predict a wearable function</h3>
          <p>
            The trained model runs in this browser. Try “stop swimming” or “do
            not start yoga”. No device is connected.
          </p>
          <label>Command{input}</label>
          {prediction ? (
            <>
              <output>{prediction.result}</output>
              <p className="muted">Top candidates · {prediction.ranking}</p>
            </>
          ) : (
            <button
              disabled={status === "Loading…"}
              className="btn"
              onClick={async () => {
                statusTo("Loading…");
                try {
                  const res = await fetch("/wearable.json");
                  if (!res.ok) throw Error();
                  save(await res.json());
                } catch {
                  statusTo("Load failed. Retry");
                }
              }}
            >
              {status || "Load classifier"}
            </button>
          )}
        </>
      )}
      <p className="muted">
        This runs the selected calculation locally.{" "}
        {id !== "drone-security" && "The full Python workflow is linked below."}
      </p>
    </section>
  );
}
