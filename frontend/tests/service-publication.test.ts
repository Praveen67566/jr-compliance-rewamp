import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { after, afterEach, before, describe, it } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { ServicePublicationStrip } from "@/components/service-publication-strip";
import { PrivacyProvider } from "@/components/privacy/privacy-provider";
import { fallbackHomepage } from "@/data/homepage-fallback";
import type { CompanyRegistrationPageContent } from "@/lib/types";

const originalFetch = globalThis.fetch;
const originalUrl = process.env.STRAPI_URL;
const originalToken = process.env.STRAPI_API_TOKEN;
let loadPage: typeof import("@/lib/strapi").getMcaServicePageFromStrapi;
let Page: typeof import("@/components/company-registration/company-registration-page").CompanyRegistrationPage;
const firstPublishedAt = "2026-11-01T10:00:00.000Z";
const publishedAt = "2026-12-04T10:00:00.000Z";
const updatedAt = "2026-12-03T10:00:00.000Z";
const results = {
  ratingLabel: "Excellent", ratingSource: "Google Reviews",
  title: "Real Review for Real Speed", description: "Trusted compliance support.",
  stats: [{ value: "5000+", label: "Certifications done" }],
};

before(async () => {
  process.env.STRAPI_URL = "https://cms.example.test";
  process.env.STRAPI_API_TOKEN = "test-reader-token";
  const hooks = registerHooks({
    resolve(specifier, context, nextResolve) {
      return nextResolve(specifier === "server-only" || specifier.endsWith(".css")
        ? "next/dist/compiled/server-only/empty.js" : specifier, context);
    },
  });
  try {
    loadPage = (await import("@/lib/strapi")).getMcaServicePageFromStrapi;
    Page = (await import("@/components/company-registration/company-registration-page")).CompanyRegistrationPage;
  } finally {
    hooks.deregister();
  }
});

afterEach(() => { globalThis.fetch = originalFetch; });
after(() => {
  if (originalUrl === undefined) delete process.env.STRAPI_URL;
  else process.env.STRAPI_URL = originalUrl;
  if (originalToken === undefined) delete process.env.STRAPI_API_TOKEN;
  else process.env.STRAPI_API_TOKEN = originalToken;
});

async function cmsPage(overrides: Record<string, unknown> = {}) {
  const cta = { label: "Contact us", href: "/contact-us" };
  const raw = {
    slug: "cms-service", title: "CMS service", menuLabel: "CMS service",
    hero: { eyebrow: "Service", description: "Published service description.", cta },
    seo: { metaTitle: "Service", metaDescription: "Service description" },
    faqs: { eyebrow: "FAQs", title: "Questions", items: [{ question: "How?", answer: "Contact us." }] },
    finalCta: { title: "Speak with us", cta },
    firstPublishedAt, publishedAt, updatedAt, resultsSection: results,
    ...overrides,
  };
  globalThis.fetch = (async (input) => {
    const url = new URL(String(input));
    assert.equal(url.searchParams.get("status"), "published");
    return Response.json({ data: url.pathname === "/api/site-setting" ? {} : [raw] });
  }) as typeof fetch;
  const page = await loadPage("cms-service", null, fallbackHomepage);
  assert.ok(page);
  return page;
}

function renderPage(content: CompanyRegistrationPageContent) {
  return renderToStaticMarkup(createElement(PrivacyProvider, { children: createElement(Page, {
    content: { ...content, site: { ...content.site, whatsAppHref: undefined,
      leadForm: { ...content.site.leadForm, enabled: false } } },
    breadcrumb: { areaLabel: "Corporate", categoryLabel: "MCA Services" },
  }) }));
}

function resultsMarkup(html: string) {
  const match = html.match(/<article\b[^>]*id="results"[^>]*>([\s\S]*?)<\/article>/);
  assert.ok(match);
  return match[1];
}

describe("service publication dates and optional testimonials", () => {
  it("keeps original publication and latest published modification dates through the mapper", async () => {
    const page = await cmsPage();
    assert.equal(page.firstPublishedAt, firstPublishedAt);
    assert.equal(page.publishedAt, publishedAt);
    assert.equal(page.updatedAt, updatedAt);
    const html = renderPage({ ...page, writtenBy: {
      label: "Written by", name: "Service author", role: "Compliance specialist",
      avatar: "/images/jr-whatsapp-icon.png", experience: "9+ years",
      biography: "Service content author.", verified: true,
    } });
    assert.match(html, /Published on/);
    assert.match(html, /1 Nov 2026/);
    assert.match(html, /Modified on/);
    assert.match(html, /3 Dec 2026/);
    assert.ok(html.indexOf('id="written-by"') < html.indexOf('aria-label="Page publication dates"'));
    assert.ok(html.indexOf('aria-label="Page publication dates"') < html.indexOf('id="results"'));
  });

  it("renders dates in the same position when the results section is omitted", async () => {
    const html = renderPage(await cmsPage({ resultsSection: null }));
    assert.doesNotMatch(html, /id="results"/);
    assert.match(html, /Page publication dates/);
    assert.ok(html.indexOf("Page publication dates") < html.indexOf('id="faq"'));
  });

  it("accepts results without quote or attribution and uses one full-width column", async () => {
    const page = await cmsPage();
    assert.ok(page.resultsSection);
    assert.equal(page.resultsSection.quote, undefined);
    assert.equal(page.resultsSection.name, undefined);
    const html = resultsMarkup(renderPage(page));
    assert.match(html, /5000\+/);
    assert.match(html, /grid-cols-1/);
    assert.doesNotMatch(html, /<figure|<blockquote|<figcaption|minmax\(280px/);
  });

  it("renders a quote without reserving an empty attribution caption", async () => {
    const page = await cmsPage({ resultsSection: { ...results, quote: "Helpful team.", personName: "  " } });
    const html = resultsMarkup(renderPage(page));
    assert.match(html, /<blockquote/);
    assert.match(html, /Helpful team\./);
    assert.doesNotMatch(html, /<figcaption/);
  });

  it("renders attribution without a quote or leading separator", async () => {
    for (const attribution of [{ personName: "Client" }, { personRole: "Director", companyName: "Acme" }]) {
      const page = await cmsPage({ resultsSection: { ...results, quote: "  ", ...attribution } });
      const html = resultsMarkup(renderPage(page));
      assert.match(html, /<figcaption/);
      assert.doesNotMatch(html, /<blockquote|“|> · /);
    }
  });

  it("preserves the complete quote and named attribution", async () => {
    const page = await cmsPage({ resultsSection: { ...results,
      quote: "Helpful team.", personName: "Client", personRole: "Director", companyName: "Acme" } });
    const html = resultsMarkup(renderPage(page));
    assert.match(html, /Helpful team\./);
    assert.match(html, /Client<\/strong> · <span>Director · Acme/);
  });

  it("omits missing or invalid dates, and supports older CMS publication timestamps", async () => {
    const page = await cmsPage({ firstPublishedAt: "invalid", publishedAt: null, updatedAt: "invalid" });
    assert.equal(page.firstPublishedAt, undefined);
    assert.equal(page.publishedAt, undefined);
    assert.equal(page.updatedAt, undefined);
    assert.doesNotMatch(renderPage(page), /Page publication dates|Invalid Date/);
    const older = renderToStaticMarkup(createElement(ServicePublicationStrip, { publishedAt }));
    assert.match(older, /4 Dec 2026/);
    assert.doesNotMatch(older, /Modified on/);
  });

  it("includes same-day modifications and formats consistently in India time", () => {
    const html = renderToStaticMarkup(createElement(ServicePublicationStrip, {
      firstPublishedAt: "2026-12-03T20:00:00.000Z", updatedAt: "2026-12-04T10:00:00.000Z",
    }));
    assert.match(html, /4 Dec 2026/);
    assert.match(html, /Modified on/);
  });
});
