import fs from "node:fs/promises";
import path from "node:path";
import { loadAndParseConfig } from "@cloudflare/config";
import {
  cleanBuildOutputDir,
  getWorkerBundleDir,
  writeAssets,
  writeRootConfig,
  writeWorkerConfig,
} from "@cloudflare/build-output-utils";

const root = process.cwd();
const configPath = path.join(root, "cloudflare.config.ts");
const buildContext = { isPreview: false, mode: "production" };

const { result } = await loadAndParseConfig(configPath, buildContext);
if (!result.success) {
  console.error("Invalid cloudflare.config.ts:", result.error.format());
  process.exit(1);
}

const { accountId, complianceRegion, worker } = result.data;
if (!worker) {
  console.error("cloudflare.config.ts must define a worker.");
  process.exit(1);
}

await cleanBuildOutputDir(root);
await writeRootConfig(root, { accountId, complianceRegion }, buildContext);

// Copy Worker ESM entrypoint into the Cloudflare build output bundle directory
const bundleDir = getWorkerBundleDir(root);
await fs.mkdir(bundleDir, { recursive: true });
await fs.copyFile(
  path.join(root, "worker", "index.mjs"),
  path.join(bundleDir, "index.mjs")
);

await writeWorkerConfig({
  root,
  config: worker,
  manifest: {
    type: "complete",
    mainModule: "index.mjs",
    modules: {
      "index.mjs": { type: "esm" },
    },
  },
});

await writeAssets({
  root,
  sourceDirectory: path.join(root, "out"),
});

console.log("Prepared Cloudflare Workers + AI API + static assets output at .cloudflare/output/");
