import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  workers: 1,
  use: {
    baseURL: "http://127.0.0.1:3000",
    screenshot: "only-on-failure",
    launchOptions: {
      args:
        process.env.INFERENCE_CHECK === "1"
          ? [
              "--use-fake-device-for-media-stream",
              "--use-fake-ui-for-media-stream",
              "--use-file-for-fake-audio-capture=/tmp/test-question.wav",
            ]
          : [],
    },
  },
  reporter: "list",
});
