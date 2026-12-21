import { env, pipeline } from "@huggingface/transformers";
env.allowLocalModels = false;
env.useBrowserCache = true;
const wasm = env.backends.onnx.wasm;
wasm.numThreads = 1;
const base = new URL("./ort-wasm-simd-threaded.asyncify.", self.location.href)
  .href;
wasm.wasmPaths = { mjs: base + "mjs", wasm: base + "wasm" };
let generator, transcriber;
function progress(info) {
  if (info.status === "progress" && info.total > 5000000)
    self.postMessage({ progress: Math.round(info.progress) });
}
self.onmessage = async ({ data }) => {
  try {
    if (data.audio) {
      transcriber ??= await pipeline(
        "automatic-speech-recognition",
        "onnx-community/whisper-tiny.en",
        {
          revision: "794207fec2761281fe63a23a94b7e9f53a4efbc1",
          device: "wasm",
          dtype: "q8",
          progress_callback: progress,
        },
      );
      self.postMessage({ progress: 100 });
      const result = await transcriber(data.audio);
      self.postMessage({ text: result.text.trim() });
    } else {
      generator ??= await pipeline(
        "text-generation",
        "onnx-community/Qwen2.5-0.5B-Instruct",
        {
          revision: "22942cb7d7ba4cc81bb4673549ca4d4614469b5e",
          device: "wasm",
          dtype: "q8",
          progress_callback: progress,
        },
      );
      self.postMessage({ progress: 100 });
      const prompt =
        data.messages
          .map(
            ({ role, content }) =>
              `<|im_start|>${role}\n${content}<|im_end|>\n`,
          )
          .join("") +
        "<|im_start|>assistant\n" +
        data.subject;
      const result = await generator(prompt, {
        max_new_tokens: 145,
        do_sample: false,
        repetition_penalty: 1.03,
        return_full_text: false,
      });
      const answer = result[0].generated_text;
      self.postMessage({
        text: (data.subject + " " + answer.trim())
          .trim()
          .replace(/^\s*assistant\b\s*:?\s*/i, ""),
      });
    }
  } catch (error) {
    console.warn("Inference failed", error.name);
    self.postMessage({ error: true });
  }
};
