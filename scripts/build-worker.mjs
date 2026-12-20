import { build } from "esbuild";
import { mkdir, copyFile } from "node:fs/promises";
const root = "public/inference";
await mkdir(root, { recursive: true });
await build({
  entryPoints: ["scripts/inference.js"],
  outfile: root + "/worker.js",
  bundle: true,
  format: "esm",
  platform: "browser",
  target: "es2022",
  minify: true,
});
for (const ext of ["mjs", "wasm"]) {
  const name = "ort-wasm-simd-threaded.asyncify." + ext;
  await copyFile(
    "node_modules/onnxruntime-web/dist/" + name,
    root + "/" + name,
  );
}
