import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "torob-sanaat",
    compatibilityDate: "2026-12-14",
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "404-page",
      runWorkerFirst: ["/api/*"],
    },
    env: {
      AI: { type: "ai" },
      ASSETS: { type: "assets" },
      DB: {
        type: "d1",
        id: "9d080991-28c6-449b-a22d-63146d381a05",
        name: "torob-sanaat-db",
      },
    },
  },
});
