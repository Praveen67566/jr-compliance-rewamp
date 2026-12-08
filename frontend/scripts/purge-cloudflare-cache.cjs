const path = require("node:path");
const { loadEnvConfig } = require("@next/env");
const { purgeCloudflareCache } = require("../lib/cloudflare-cache.cjs");

async function main() {
  // Use the same production env-file precedence as `next start`, regardless
  // of the caller's working directory. Existing process variables win.
  process.env.NODE_ENV = "production";
  loadEnvConfig(path.resolve(__dirname, ".."), false);

  const result = await purgeCloudflareCache();
  const label = { success: "SUCCEEDED", skipped: "SKIPPED", failed: "FAILED" }[result.status];
  const log = result.status === "failed" ? console.error : console.log;
  log(`[Cloudflare] ${label}: ${result.message}`);
  process.exitCode = result.status === "failed" ? 1 : 0;
}

main().catch(() => {
  console.error("[Cloudflare] FAILED: Could not initialize the purge command. Check the frontend installation and environment file.");
  process.exitCode = 1;
});
