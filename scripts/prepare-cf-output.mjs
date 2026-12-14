import path from "node:path";
import { loadAndParseConfig } from "@cloudflare/config";
import {
  cleanBuildOutputDir,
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
await writeWorkerConfig({ root, config: worker });
await writeAssets({
  root,
  sourceDirectory: path.join(root, "out"),
});

console.log("Prepared Cloudflare Workers static assets output at .cloudflare/output/");
