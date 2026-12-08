import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { createRequire, registerHooks } from "node:module";
import { afterEach, before, beforeEach, it, mock } from "node:test";

const require = createRequire(import.meta.url);
const nextCache = require("next/cache") as typeof import("next/cache");
const nextServer = require("next/server") as typeof import("next/server");
const originalEnv = process.env;
let invalidatedTags: string[];
let afterResponse: (() => void | Promise<void>)[];
let POST: typeof import("@/app/api/revalidate/route").POST;
let strapiCacheTagBySlug: typeof import("@/lib/strapi").strapiCacheTagBySlug;

before(async () => {
  const hooks = registerHooks({
    resolve(specifier, context, nextResolve) {
      return nextResolve(specifier === "server-only" ? "next/dist/compiled/server-only/empty.js" : specifier, context);
    },
  });
  try {
    POST = (await import("@/app/api/revalidate/route")).POST;
    strapiCacheTagBySlug = (await import("@/lib/strapi")).strapiCacheTagBySlug;
  } finally {
    hooks.deregister();
  }
});

function request(payload: unknown, signature?: string) {
  const body = typeof payload === "string" ? payload : JSON.stringify(payload);
  return new Request("http://localhost/api/revalidate", {
    method: "POST",
    headers: { "x-strapi-signature": signature ?? `sha256=${createHmac("sha256", "test-signing-secret").update(body).digest("hex")}` },
    body,
  });
}

beforeEach(() => {
  process.env = { ...originalEnv, STRAPI_REVALIDATE_SECRET: "test-signing-secret", CLOUDFLARE_ZONE_ID: "a".repeat(32), CLOUDFLARE_API_TOKEN: "mock-token", CLOUDFLARE_PURGE_HOSTNAMES: "www.example.com" };
  invalidatedTags = [];
  afterResponse = [];
  mock.method(nextCache, "revalidateTag", (tag: string, profile: unknown) => {
    assert.deepEqual(profile, { expire: 0 });
    invalidatedTags.push(tag);
  });
  mock.method(nextServer, "after", (callback: () => void | Promise<void>) => { afterResponse.push(callback); });
  mock.method(console, "info", () => {});
  mock.method(console, "warn", () => {});
  mock.method(globalThis, "fetch", async () => { throw new Error("Unexpected outbound request"); });
});

afterEach(() => {
  process.env = originalEnv;
  mock.restoreAll();
});

it("returns the existing signed publish response before calling Cloudflare", async () => {
  const fetchMock = mock.method(globalThis, "fetch", async () => {
    assert.deepEqual(invalidatedTags, ["jr-homepage"]);
    return Response.json({ success: true });
  });
  const response = await POST(request({ event: "entry.publish", model: "api::home-page.home-page" }));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { revalidated: true, tags: ["jr-homepage"] });
  assert.equal(fetchMock.mock.callCount(), 0);
  assert.equal(afterResponse.length, 1);
  await afterResponse[0]();
  assert.equal(fetchMock.mock.callCount(), 1);
});

for (const event of ["entry.publish", "entry.unpublish", "entry.delete", "media.update"]) {
  it(`preserves ${event} with known collection/media tags`, async () => {
    const response = await POST(request({ event, model: "plugin::upload.file", tags: ["jr-homepage", "jr-legal-pages", "unknown-tag", "jr-homepage"] }));
    assert.deepEqual(await response.json(), { revalidated: true, tags: ["jr-homepage", "jr-legal-pages"] });
    assert.equal(afterResponse.length, 1);
  });
}

it("preserves site-setting fan-out to every frontend page tag", async () => {
  await POST(request({ event: "entry.publish", model: "api::site-setting.site-setting" }));
  assert.deepEqual(invalidatedTags, Object.values(strapiCacheTagBySlug));
});

for (const [name, payload, signature, status] of [
  ["invalid signature", { event: "entry.publish", model: "home-page" }, "sha256=bad", 401],
  ["invalid JSON", "{broken", undefined, 400],
  ["draft event without known payload tags", { event: "entry.update", model: "home-page" }, undefined, 200],
  ["unknown content", { event: "entry.publish", model: "unknown", tags: ["unknown"] }, undefined, 202],
] as const) {
  it(`does not invalidate or purge for ${name}`, async () => {
    assert.equal((await POST(request(payload, signature))).status, status);
    assert.deepEqual(invalidatedTags, []);
    assert.equal(afterResponse.length, 0);
  });
}

it("still fails closed when webhook signing is unconfigured", async () => {
  delete process.env.STRAPI_REVALIDATE_SECRET;
  assert.equal((await POST(request({ model: "home-page" }))).status, 503);
  assert.equal(afterResponse.length, 0);
});

for (const mode of ["unconfigured", "partial configuration", "HTTP error", "network error"] as const) {
  it(`preserves successful Next revalidation when Cloudflare has ${mode}`, async () => {
    if (mode === "unconfigured" || mode === "partial configuration") {
      delete process.env.CLOUDFLARE_API_TOKEN;
      if (mode === "unconfigured") {
        delete process.env.CLOUDFLARE_ZONE_ID;
        delete process.env.CLOUDFLARE_PURGE_HOSTNAMES;
      }
    }
    const warnings = mock.method(console, "warn", () => {});
    const fetchMock = mock.method(globalThis, "fetch", async () => {
      if (mode === "network error") throw new Error("offline");
      return new Response(null, { status: 503 });
    });
    const response = await POST(request({ event: "entry.publish", model: "home-page" }));
    assert.deepEqual(await response.json(), { revalidated: true, tags: ["jr-homepage"] });
    await afterResponse[0]();
    assert.deepEqual(invalidatedTags, ["jr-homepage"]);
    assert.equal(fetchMock.mock.callCount(), mode === "unconfigured" || mode === "partial configuration" ? 0 : 1);
    assert.equal(warnings.mock.callCount(), mode === "unconfigured" ? 0 : 1);
  });
}
