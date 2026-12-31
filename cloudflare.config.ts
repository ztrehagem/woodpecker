import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "woodpecker",
    compatibilityDate: "2026-08-02",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "worker/index.ts",
    observability: {
      logs: {
        enabled: true,
        invocationLogs: true,
      },
      traces: {
        enabled: true,
      },
    },
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
});
