import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import { afterEach, beforeEach, it, mock } from "node:test";

import { purgeCloudflareCache } from "@/lib/cloudflare-cache.cjs";

const zoneId = "a".repeat(32);
const originalEnv = process.env;
const realFetch = globalThis.fetch;

beforeEach(() => {
  process.env = {
    ...originalEnv,
    CLOUDFLARE_ZONE_ID: zoneId,
    CLOUDFLARE_API_TOKEN: "test-token-never-use-live",
    CLOUDFLARE_PURGE_HOSTNAMES: " www.example.com,EXAMPLE.com,www.example.com, ",
  };
  // Fail closed in tests: no request can accidentally reach Cloudflare.
  mock.method(globalThis, "fetch", async () => { throw new Error("Unexpected outbound request"); });
});

afterEach(() => {
  process.env = originalEnv;
  mock.restoreAll();
});

it("sends a real HTTP request to a local Cloudflare stand-in with only configured hosts", async () => {
  const requests: { url?: string; authorization?: string; body: unknown }[] = [];
  const server = createServer(async (request, response) => {
    const chunks = [];
    for await (const chunk of request) chunks.push(chunk);
    requests.push({ url: request.url, authorization: request.headers.authorization, body: JSON.parse(Buffer.concat(chunks).toString()) });
    response.writeHead(200, { "content-type": "application/json" });
    response.end(JSON.stringify({ success: true, errors: [], result: { id: "mock-purge" } }));
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  mock.method(globalThis, "fetch", (input: RequestInfo | URL, init?: RequestInit) => {
    const url = new URL(String(input));
    assert.equal(url.origin, "https://api.cloudflare.com");
    assert.equal(init?.method, "POST");
    assert.equal(init?.cache, "no-store");
    assert.equal(init?.redirect, "error");
    assert.ok(init?.signal);
    return realFetch(`http://127.0.0.1:${address.port}${url.pathname}`, init);
  });
  try {
    assert.equal((await purgeCloudflareCache()).status, "success");
    assert.deepEqual(requests, [{
      url: `/client/v4/zones/${zoneId}/purge_cache`,
      authorization: "Bearer test-token-never-use-live",
      body: { hosts: ["www.example.com", "example.com"] },
    }]);
  } finally {
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

it("skips only when all Cloudflare settings are blank", async () => {
  delete process.env.CLOUDFLARE_ZONE_ID;
  delete process.env.CLOUDFLARE_API_TOKEN;
  delete process.env.CLOUDFLARE_PURGE_HOSTNAMES;
  assert.equal((await purgeCloudflareCache()).status, "skipped");
});

for (const [key, value] of [
  ["CLOUDFLARE_ZONE_ID", ""],
  ["CLOUDFLARE_ZONE_ID", "bad-zone"],
  ["CLOUDFLARE_API_TOKEN", ""],
  ["CLOUDFLARE_PURGE_HOSTNAMES", ""],
  ["CLOUDFLARE_PURGE_HOSTNAMES", ", ,"],
  ["CLOUDFLARE_PURGE_HOSTNAMES", "https://www.example.com"],
  ["CLOUDFLARE_PURGE_HOSTNAMES", "www.example.com/path"],
  ["CLOUDFLARE_PURGE_HOSTNAMES", "www.example.com:443"],
  ["CLOUDFLARE_PURGE_HOSTNAMES", "*.example.com"],
  ["CLOUDFLARE_PURGE_HOSTNAMES", Array.from({ length: 101 }, (_, i) => `host${i}.example.com`).join(",")],
]) {
  it(`reports invalid or partial configuration for ${key}=${value.slice(0,40)}`, async () => {
    process.env[key] = value;
    const fetchMock = mock.method(globalThis, "fetch");
    assert.equal((await purgeCloudflareCache()).status, "failed");
    assert.equal(fetchMock.mock.callCount(), 0);
  });
}

for (const [name, response] of [
  ["permission failure", () => Response.json({ success: false }, { status: 403 })],
  ["rate limit", () => Response.json({ success: false }, { status: 429 })],
  ["provider outage", () => new Response("unavailable", { status: 503 })],
  ["HTTP 200 with success false", () => Response.json({ success: false })],
  ["missing success flag", () => Response.json({})],
  ["null response", () => Response.json(null)],
  ["malformed JSON", () => new Response("<html>proxy error</html>")],
] as const) {
  it(`contains ${name} without throwing or retrying`, async () => {
    const fetchMock = mock.method(globalThis, "fetch", async () => response());
    const result = await purgeCloudflareCache();
    assert.equal(result.status, "failed");
    assert.equal(fetchMock.mock.callCount(), 1);
  });
}

it("keeps credentials and arbitrary exception details out of failure messages", async () => {
  mock.method(globalThis, "fetch", async () => { throw new Error(`secret: ${process.env.CLOUDFLARE_API_TOKEN}`); });
  const result = await purgeCloudflareCache();
  assert.equal(result.status, "failed");
  assert.doesNotMatch(result.message, /test-token|secret/);
});

it("aborts a hanging real HTTP dependency within the purge timeout", async () => {
  let received = false;
  const server = createServer(() => { received = true; });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  mock.method(globalThis, "fetch", (_input: RequestInfo | URL, init?: RequestInit) => realFetch(`http://127.0.0.1:${address.port}`, init));
  try {
    const result = await purgeCloudflareCache();
    assert.ok(received);
    assert.equal(result.status, "failed");
    assert.match(result.message, /timed out after 3000ms/);
  } finally {
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});
