import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { it } from "node:test";
import { fileURLToPath } from "node:url";

const frontendDirectory = fileURLToPath(new URL("..", import.meta.url));
const repositoryDirectory = dirname(frontendDirectory);

for (const mode of ["success", "unconfigured", "partial", "API failure", "environment override"] as const) {
  it(`deployment CLI reports ${mode} with the expected exit status`, () => {
    const fixture = mkdtempSync(join(tmpdir(), "jr-cloudflare-cli-"));
    try {
      mkdirSync(join(fixture, "scripts"));
      mkdirSync(join(fixture, "lib"));
      for (const file of ["scripts/purge-cloudflare-cache.cjs", "lib/cloudflare-cache.cjs"]) {
        copyFileSync(join(frontendDirectory, file), join(fixture, file));
      }
      // Isolated production files: never read the developer's env files or token.
      writeFileSync(join(fixture, ".env.production.local"), mode === "unconfigured" ? "" : [
        `CLOUDFLARE_ZONE_ID=${"a".repeat(32)}`,
        `CLOUDFLARE_API_TOKEN=${mode === "partial" ? "" : "fixture-token"}`,
        "CLOUDFLARE_PURGE_HOSTNAMES=www.example.com,example.com",
      ].join("\n"));
      const preload = join(fixture, "mock-fetch.cjs");
      writeFileSync(preload, `
        const assert = require('node:assert/strict');
        globalThis.fetch = async (url, init) => {
          assert.equal(url, 'https://api.cloudflare.com/client/v4/zones/${"a".repeat(32)}/purge_cache');
          assert.equal(init.headers.Authorization, 'Bearer fixture-token');
          assert.deepEqual(JSON.parse(init.body), { hosts: ${JSON.stringify(mode === "environment override" ? ["override.example.com"] : ["www.example.com", "example.com"])} });
          console.log('MOCK_PURGE_CALLED');
          return Response.json({ success: ${mode !== "API failure"} });
        };
      `);
      const env: NodeJS.ProcessEnv = { ...process.env, NODE_PATH: join(frontendDirectory, "node_modules"), NODE_ENV: "development" };
      for (const key of ["CLOUDFLARE_ZONE_ID", "CLOUDFLARE_API_TOKEN", "CLOUDFLARE_PURGE_HOSTNAMES", "__NEXT_PROCESSED_ENV", "NODE_OPTIONS"]) delete env[key];
      if (mode === "environment override") env.CLOUDFLARE_PURGE_HOSTNAMES = "override.example.com";
      const result = spawnSync(process.execPath, ["--require", preload, join(fixture, "scripts/purge-cloudflare-cache.cjs")], {
        cwd: tmpdir(), env, encoding: "utf8", timeout: 10_000,
      });
      const output = result.stdout + result.stderr;
      const failed = mode === "partial" || mode === "API failure";
      assert.equal(result.status, failed ? 1 : 0, output);
      assert.match(output, new RegExp(mode === "unconfigured" ? "SKIPPED" : failed ? "FAILED" : "SUCCEEDED"));
      assert.equal(output.includes("MOCK_PURGE_CALLED"), mode !== "unconfigured" && mode !== "partial", output);
      assert.doesNotMatch(output, /fixture-token/);
    } finally {
      rmSync(fixture, { recursive: true, force: true });
    }
  });
}

const pwsh = process.env.PWSH;
for (const mode of ["healthy", "retry then healthy", "unhealthy", "redirect", "purge failure", "unconfigured", "public health URL"] as const) {
  it(`PowerShell deployment hook: ${mode}`, { skip: !pwsh && "Set PWSH to a local pwsh binary to run hook tests." }, () => {
    const scriptPath = resolve(repositoryDirectory, "scripts/purge-cloudflare-cache.ps1").replaceAll("'", "''");
    const command = `
      $global:healthCalls = 0
      function Invoke-WebRequest {
        $global:healthCalls += 1
        if ('${mode}' -eq 'unhealthy') { throw 'Mock origin unavailable' }
        if ('${mode}' -eq 'retry then healthy' -and $global:healthCalls -eq 1) { throw 'Mock starting' }
        if ('${mode}' -eq 'redirect') { return @{ StatusCode = 302 } }
        return @{ StatusCode = 200 }
      }
      function Start-Sleep { }
      function node {
        if ($global:healthCalls -lt 1) { throw 'Purge ran before health check' }
        if (-not $args[0].EndsWith('purge-cloudflare-cache.cjs')) { throw 'Wrong purge helper' }
        Write-Output 'MOCK_NODE_CALLED'
        if ('${mode}' -eq 'purge failure') { Write-Output '[Cloudflare] FAILED'; $global:LASTEXITCODE = 1 }
        elseif ('${mode}' -eq 'unconfigured') { Write-Output '[Cloudflare] SKIPPED'; $global:LASTEXITCODE = 0 }
        else { Write-Output '[Cloudflare] SUCCEEDED'; $global:LASTEXITCODE = 0 }
      }
      & '${scriptPath}' -HealthCheckAttempts 2 ${mode === "public health URL" ? "-HealthCheckUrl 'https://www.example.com/'" : ""}
    `;
    const result = spawnSync(pwsh!, ["-NoLogo", "-NoProfile", "-NonInteractive", "-Command", command], { encoding: "utf8", timeout: 15_000 });
    const output = result.stdout + result.stderr;
    const failed = ["unhealthy", "redirect", "purge failure", "public health URL"].includes(mode);
    assert.equal(result.status, failed ? 1 : 0, output);
    assert.equal(output.includes("MOCK_NODE_CALLED"), !["unhealthy", "redirect", "public health URL"].includes(mode), output);
    assert.match(output, new RegExp(mode === "unconfigured" ? "SKIPPED" : failed ? "FAILED" : "SUCCEEDED"));
  });
}
