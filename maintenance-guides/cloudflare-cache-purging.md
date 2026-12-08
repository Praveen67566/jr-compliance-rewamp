# Cloudflare cache purging

Code is developed and committed on the Mac, then pulled and deployed on the
Windows server. No credentials or server configuration belong in Git.

## Behavior

The existing CMS event filtering in `cms/src/revalidation.ts` is unchanged:
publish, unpublish, delete, published creates/updates and the existing media
events still use the signed Strapi-to-Next.js notification. Draft saves and
seed suppression keep their existing behavior. The frontend still verifies
the HMAC and accepts only recognized cache tags, with the same responses.

After a successful revalidation, Next.js runs a post-response task to purge
the configured frontend hostnames. This lets Next.js flush its queued tag
invalidations before the edge purge and keeps Cloudflare latency out of the
CMS response. The shared server helper makes one bounded request (3 seconds)
and requires both an HTTP success status and `success: true` in the response.
Failures appear as `[Cloudflare] FAILED after CMS revalidation` in the
frontend PM2 log; they do not reverse Next.js invalidation or fail publishing.

The deployment hook checks the private frontend origin for HTTP 200 before
running the same purge helper. It prints `SUCCEEDED`, `FAILED` or `SKIPPED`.
An entirely unconfigured purge is skipped; partial/invalid configuration or
an API failure is reported as failed. Deployment failures exit with code 1;
success and an unconfigured skip exit with code 0. A purge failure does not
stop or roll back the already restarted frontend. Fix the cause and rerun
the hook; no rebuild is needed just to retry a purge.

The Cloudflare request is `POST /client/v4/zones/{zone_id}/purge_cache` with
`Authorization: Bearer <token>` and `{"hosts":["host.example.com"]}`. It
purges all cached URLs on those hosts, including static assets. Only list
frontend hosts in this environment and zone. There is no zone-wide fallback.
See Cloudflare's [purge API](https://developers.cloudflare.com/api/resources/cache/methods/purge/)
and [hostname purge limits](https://developers.cloudflare.com/cache/how-to/purge-cache/#availability-and-limits).
Cloudflare accepting a request does not prove a particular URL was cached or
evicted; inspect its `CF-Cache-Status` and published content to verify live behavior.

This retains the repository's single frontend process/cache design. The
60-second Next.js ISR fallback alone does not evict a stale Cloudflare object
if an edge purge fails. The helper logs failures without automatic retries;
after fixing a token, configuration, outage or rate limit, rerun the hook.

## One-time Windows setup

1. In Cloudflare, copy the **Zone ID** for the frontend's zone. Create a
   custom API token with **Zone → Cache Purge → Purge**, restricted to that
   specific zone. Do not use the Global API Key.
2. Use the Windows account that owns the existing PM2 processes. Confirm
   `node --version`, `pm2 list` and the existing frontend process name. The
   commands below use `jr-compliance-frontend` from this repository; replace
   that name if your existing PM2 process has a different name. Node 22 or
   newer is the baseline for the existing frontend tests.
3. In the server checkout, edit the ignored frontend file:

   ```powershell
   Set-Location 'C:\path\to\jr-compliance-rewamp'
   notepad .\frontend\.env.production.local
   ```

   Keep its existing values and add these, replacing placeholders locally:

   ```dotenv
   CLOUDFLARE_ZONE_ID=<32-character-zone-id>
   CLOUDFLARE_API_TOKEN=<zone-scoped-cache-purge-token>
   CLOUDFLARE_PURGE_HOSTNAMES=test.jrcompliance.com
   ```

   For a future production environment, use only its actual frontend hosts,
   for example `jrcompliance.com,www.jrcompliance.com`. Use bare hostnames,
   separated by commas: no `https://`, paths, ports or wildcards. Up to 100
   unique hosts are accepted. Do not include `cms.jrcompliance.com`.
4. The **Windows Next.js process and deployment helper need all three values**.
   Both load `frontend/.env.production.local`; the deployment CLI uses
   Next.js's own production env loader, independent of the current directory.
   Existing process variables take precedence over env files, just as in
   Next.js. Avoid conflicting copies in PM2/the service account environment.
   Restrict file access to the deploy/service account and administrators.
   These variables are server-only and must never use `NEXT_PUBLIC_*`.
5. The **CMS needs no Cloudflare credentials**. Keep its existing
   `NEXT_REVALIDATE_URL=http://127.0.0.1:8123/api/revalidate` and the matching
   `STRAPI_REVALIDATE_SECRET` in both apps. If the frontend uses another port,
   update that URL and the health-check URL together. The revalidation route
   should remain private to the CMS.
6. In your existing server deployment script, immediately after the successful
   frontend restart, add the hook below. It contains the origin health check:

   ```powershell
   pm2 restart jr-compliance-frontend --update-env
   if ($LASTEXITCODE -ne 0) { throw 'Frontend restart failed; purge was not attempted.' }
   powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\purge-cloudflare-cache.ps1
   if ($LASTEXITCODE -ne 0) { throw 'Health check or Cloudflare purge failed; review the output above.' }
   ```

   Run this from the repository root. `-ExecutionPolicy Bypass` applies only
   to that invocation. If local policy requires signing scripts, follow that
   policy. No permanent execution-policy change is required.

## Post-pull Windows deployment

Commit/review on the Mac first. On Windows, review `git status --short` and
the commits to pull; resolve local changes without overwriting protected env
files. This repository has no Windows deployment workflow to modify; its
ecosystem file and existing production runbook target Linux.

For your existing Windows PM2 checkout, the following uses a short maintenance
window: stop the frontend before replacing its dependencies/build. Use your
existing release-directory mechanism instead if you already build separately.
No CMS build or restart is required for this change.

```powershell
Set-Location 'C:\path\to\jr-compliance-rewamp'
$ErrorActionPreference = 'Stop'

pm2 stop jr-compliance-frontend
if ($LASTEXITCODE -ne 0) { throw 'Could not stop the frontend.' }

git pull --ff-only
if ($LASTEXITCODE -ne 0) { throw 'Pull failed; resolve it before deploying.' }

Push-Location .\frontend
try {
    npm ci
    if ($LASTEXITCODE -ne 0) { throw 'Dependency installation failed.' }
    npm run typecheck
    if ($LASTEXITCODE -ne 0) { throw 'Frontend typecheck failed.' }
    npm run build
    if ($LASTEXITCODE -ne 0) { throw 'Frontend build failed.' }
} finally {
    Pop-Location
}

pm2 restart jr-compliance-frontend --update-env
if ($LASTEXITCODE -ne 0) { throw 'Frontend restart failed; purge was not attempted.' }

powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\purge-cloudflare-cache.ps1
if ($LASTEXITCODE -ne 0) { throw 'Health check or Cloudflare purge failed; frontend may already be running. Review the output.' }

pm2 save
```

The health check goes directly to `http://127.0.0.1:8123/`, requires HTTP 200
without redirects and retries up to 15 times. For a different frontend port:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\purge-cloudflare-cache.ps1 -HealthCheckUrl 'http://127.0.0.1:YOUR_PORT/'
```

After deployment, publish a small approved CMS edit and check
`pm2 logs jr-compliance-frontend --lines 50 --nostream` for the purge result.
Confirm the published page through Cloudflare. Leave all three Cloudflare
settings blank to disable purging while retaining Next.js revalidation.

## Local verification

From `frontend/`, run `npm test` and `npm run typecheck`. The Cloudflare tests
use local mock responses/HTTP servers with dummy credentials; no real purge
is performed. They cover request/auth/body, host normalization, configuration,
API/JSON/network failures, timeouts, signed webhook filtering and failure
isolation. The deployment CLI is exercised in isolated temporary env files.

The PowerShell hook can be tested with `PWSH` pointing to a local `pwsh` binary;
the optional hook tests otherwise skip. Those tests mock health checks and
the Node command, so a Windows/PM2 deployment remains a server-side check.
