// Shared by the server-only revalidation route and the plain Node deployment CLI.
// Keeping this in CommonJS lets Windows deployments run without tsx or a build.
const PURGE_TIMEOUT_MS = 3_000;
const HOSTNAME = /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;

async function purgeCloudflareCache() {
  const zoneId = (process.env.CLOUDFLARE_ZONE_ID || "").trim();
  const token = (process.env.CLOUDFLARE_API_TOKEN || "").trim();
  const configuredHosts = (process.env.CLOUDFLARE_PURGE_HOSTNAMES || "").trim();

  if (!zoneId && !token && !configuredHosts) {
    return { status: "skipped", message: "Cloudflare purge is not configured." };
  }

  if (!zoneId || !token || !configuredHosts) {
    return {
      status: "failed",
      message: "Set all of CLOUDFLARE_ZONE_ID, CLOUDFLARE_API_TOKEN and CLOUDFLARE_PURGE_HOSTNAMES to enable purging.",
    };
  }

  const hosts = [...new Set(configuredHosts.split(",").map((host) => host.trim().toLowerCase()).filter(Boolean))];
  if (!/^[a-f0-9]{32}$/i.test(zoneId) || !hosts.length || hosts.length > 100 || hosts.some((host) => !HOSTNAME.test(host))) {
    return {
      status: "failed",
      message: "Invalid Cloudflare configuration: use a 32-character hexadecimal zone ID and 1–100 bare hostnames (no scheme, path, port or wildcard).",
    };
  }

  try {
    const response = await fetch(`https://api.cloudflare.com/client/v4/zones/${zoneId}/purge_cache`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ hosts }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(PURGE_TIMEOUT_MS),
    });

    if (!response.ok) {
      return { status: "failed", message: `Cloudflare purge returned HTTP ${response.status}.` };
    }

    const result = await response.json();
    if (!result || result.success !== true) {
      return { status: "failed", message: "Cloudflare did not confirm purge success (success was not true)." };
    }

    return { status: "success", message: `Cloudflare accepted the hostname purge for ${hosts.join(", ")}.` };
  } catch (error) {
    // Do not log request headers, provider bodies or arbitrary error messages:
    // these can contain credentials. Every failure stays best-effort for CMS.
    const timedOut = error && (error.name === "TimeoutError" || error.name === "AbortError");
    return {
      status: "failed",
      message: timedOut
        ? `Cloudflare purge timed out after ${PURGE_TIMEOUT_MS}ms.`
        : "Cloudflare purge failed (network error or invalid JSON response).",
    };
  }
}

module.exports = { purgeCloudflareCache };
