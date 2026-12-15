import fs from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";

const root = process.cwd();
const workshopsTs = await fs.readFile(path.join(root, "src/lib/workshops.ts"), "utf8");

// Extract the DEMO_WORKSHOPS array literal cleanly using a tiny sandboxed evaluation
const startMarker = "export const DEMO_WORKSHOPS: Workshop[] = [";
const endMarker = "/** City group label derived";
const startIdx = workshopsTs.indexOf(startMarker);
const endIdx = workshopsTs.indexOf(endMarker);
if (startIdx === -1 || endIdx === -1) {
  throw new Error("Could not locate DEMO_WORKSHOPS in src/lib/workshops.ts");
}

const arrayCode = workshopsTs
  .slice(startIdx + startMarker.length - 1, endIdx)
  .trim()
  .replace(/;\s*$/, "");

const workshops = vm.runInNewContext(`(${arrayCode})`);
if (!Array.isArray(workshops) || workshops.length === 0) {
  throw new Error("Parsed workshops array is empty");
}

function sqlStr(val) {
  if (val === null || val === undefined) return "NULL";
  return `'${String(val).replace(/'/g, "''")}'`;
}

const lines = [
  "-- Auto-generated seed for Cloudflare D1 (torob-sanaat-db)",
  "DELETE FROM workshops;",
];

for (const ws of workshops) {
  lines.push(
    `INSERT INTO workshops (id, name_fa, zone_id, address_fa, owner_name_fa, phone, website_url, about_fa, methods_json, machines_json, materials_json, min_moq, lead_time_min, lead_time_max, capacity, verified) VALUES (${[
      sqlStr(ws.id),
      sqlStr(ws.nameFa),
      sqlStr(ws.zoneId),
      sqlStr(ws.addressFa),
      sqlStr(ws.ownerNameFa),
      sqlStr(ws.phone),
      sqlStr(ws.websiteUrl ?? null),
      sqlStr(ws.aboutFa),
      sqlStr(JSON.stringify(ws.methods)),
      sqlStr(JSON.stringify(ws.machines)),
      sqlStr(JSON.stringify(ws.materialsFa)),
      Number(ws.minMoq ?? 1),
      Number(ws.leadTimeDays?.[0] ?? 3),
      Number(ws.leadTimeDays?.[1] ?? 10),
      sqlStr(ws.capacity ?? "normal"),
      ws.verified ? 1 : 0,
    ].join(", ")});`
  );
}

const seedSql = lines.join("\n") + "\n";
await fs.writeFile(path.join(root, "db/seed.sql"), seedSql, "utf8");
console.log(`Generated db/seed.sql with ${workshops.length} real Iranian workshops.`);
