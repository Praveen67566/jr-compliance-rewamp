import { expect, test, type Page } from "@playwright/test";

const policy = { region: "unknown", revision: "2", maxAgeDays: null, gpc: false };

test.beforeEach(async ({ context }) => {
  await context.route("**/api/privacy/context", (route) => route.fulfill({ json: policy }));
  // Exercise the actual bootstrap while keeping all vendor traffic local.
  await context.route("https://www.googletagmanager.com/**", (route) => route.fulfill({
    contentType: "text/javascript",
    body: `window.testGtmLoads = (window.testGtmLoads || 0) + 1;
      window.testConsentAtGtmLoad = dataLayer.filter(e => e[0] === 'consent').map(e => Array.from(e));
      fbq('consent', 'grant'); fbq('init', '1027798165813441'); fbq('track', 'PageView');`,
  }));
  await context.route("https://connect.facebook.net/**", (route) => route.fulfill({
    contentType: "text/javascript", body: "window.testMetaLoads = (window.testMetaLoads || 0) + 1;",
  }));
});

async function lastConsent(page: Page) {
  return page.evaluate("Array.from(window.dataLayer.filter(e => e[0] === 'consent' && e[1] === 'update').at(-1) || [])[2]");
}

for (const path of ["/ads/bis-certification", "/thank-you"]) {
  test(`${path}: server HTML loads one direct GTM before consent and keeps rejection effective`, async ({ page, request }) => {
    const html = await (await request.get(path)).text();
    expect(html).toMatch(/<script id="campaign-google-tag-manager">[\s\S]*?GTM-K938HN3[\s\S]*?<\/script>/);
    await page.goto(path);
    await expect.poll(() => page.evaluate("window.testGtmLoads")).toBe(1);
    await expect(page.locator("iframe#google-tag-manager")).toHaveCount(0);
    expect(await page.evaluate("window.testConsentAtGtmLoad[0]")).toEqual([
      "consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" },
    ]);
    await page.getByRole("button", { name: "Customize Preferences", exact: true }).click();
    await page.getByRole("button", { name: "Save preferences", exact: true }).click();
    await expect.poll(() => lastConsent(page)).toMatchObject({ analytics_storage: "denied", ad_storage: "denied" });
    expect(await page.evaluate("window.testMetaLoads || 0")).toBe(0);
    expect(await page.evaluate("window.fbq.queue.filter(e => e[0] === 'track').length")).toBe(0);
    await page.reload();
    await expect.poll(() => page.evaluate("window.testGtmLoads")).toBe(1);
    await expect(page.locator(".consent-banner")).toHaveCount(0);
    expect(await page.evaluate("window.testMetaLoads || 0")).toBe(0);
  });
}

test("acceptance, withdrawal and reacceptance update permissions without duplicate GTM or Meta events", async ({ page }) => {
  await page.goto("/ads/bis-certification");
  await page.getByRole("button", { name: "Accept All", exact: true }).click();
  await expect.poll(() => lastConsent(page)).toMatchObject({ analytics_storage: "granted", ad_storage: "granted" });
  await expect.poll(() => page.evaluate("window.testMetaLoads")).toBe(1);
  expect(await page.evaluate("window.fbq.queue.filter(e => e[0] === 'init').length")).toBe(1);
  expect(await page.evaluate("window.fbq.queue.filter(e => e[0] === 'track' && e[1] === 'PageView').length")).toBe(1);
  await page.getByRole("button", { name: "Privacy preferences", exact: true }).click();
  await page.getByRole("button", { name: "Withdraw consent", exact: true }).click();
  await expect.poll(() => lastConsent(page)).toMatchObject({ analytics_storage: "denied", ad_storage: "denied" });
  await page.evaluate("fbq('track', 'Lead'); fbq('consent', 'grant');");
  expect(await page.evaluate("window.fbq.queue.filter(e => e[0] === 'track' && e[1] === 'Lead').length")).toBe(0);
  await page.getByRole("button", { name: "Privacy preferences", exact: true }).click();
  await page.getByRole("checkbox", { name: /^Analytics/ }).check();
  await page.getByRole("checkbox", { name: /^External media/ }).check();
  await page.getByRole("button", { name: "Save preferences", exact: true }).click();
  await expect.poll(() => lastConsent(page)).toMatchObject({ analytics_storage: "granted", ad_storage: "granted" });
  expect(await page.evaluate("window.testGtmLoads")).toBe(1);
  expect(await page.evaluate("window.testMetaLoads")).toBe(1);
  expect(await page.evaluate("window.fbq.queue.filter(e => e[0] === 'init').length")).toBe(1);
  expect(await page.evaluate("window.fbq.queue.filter(e => e[0] === 'track' && e[1] === 'PageView').length")).toBe(1);
  await expect(page.locator("iframe#google-tag-manager")).toHaveCount(0);
});

test("GPC and partial consent keep marketing denied while GTM remains loaded", async ({ page, context }) => {
  await context.addInitScript(() => {
    Object.defineProperty(navigator, "globalPrivacyControl", { value: true });
    localStorage.setItem("jr-consent", JSON.stringify({ version: 2, region: "unknown", revision: "2", updatedAt: new Date().toISOString(), preferences: false, analytics: true, marketing: true }));
  });
  await page.goto("/thank-you");
  await expect.poll(() => page.evaluate("window.testGtmLoads")).toBe(1);
  await expect.poll(() => lastConsent(page)).toMatchObject({ analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied" });
  expect(await page.evaluate("window.testMetaLoads || 0")).toBe(0);
  await expect(page.locator("iframe#google-tag-manager")).toHaveCount(0);
});

test("ordinary routes keep the isolated loader; form navigation and Back cross modes in a fresh document", async ({ page, context, request }) => {
  const html = await (await request.get("/contact-us")).text();
  expect(html).not.toContain('<script id="campaign-google-tag-manager">');
  await context.route("**/api/leads", (route) => route.fulfill({ json: { success: true } }));
  await page.goto("/contact-us");
  await expect(page.getByRole("button", { name: "Accept All", exact: true })).toBeVisible();
  expect(await page.evaluate("window.testGtmLoads || 0")).toBe(0);
  await page.getByRole("button", { name: "Accept All", exact: true }).click();
  await expect(page.locator("iframe#google-tag-manager")).toHaveCount(1);
  const form = page.locator("#expert-consultation");
  await form.getByRole("textbox", { name: "Full Name", exact: true }).fill("Test Campaign Visitor");
  await form.getByRole("textbox", { name: "Email Address", exact: true }).fill("campaign-test@example.com");
  await form.locator('input[name="phone"]').fill("9876543210");
  const message = form.locator('[name="message"]');
  if (await message.isVisible()) await message.fill("Test consultation request for certification.");
  await form.locator('input[name="consent"]').check();
  await page.evaluate("window.testOldDocument = true");
  await form.locator('button[type="submit"]').click();
  await expect(page).toHaveURL(/\/thank-you$/);
  await expect.poll(() => page.evaluate("window.testGtmLoads")).toBe(1);
  expect(await page.evaluate("window.testOldDocument")).toBeUndefined();
  await expect(page.locator("iframe#google-tag-manager")).toHaveCount(0);
  await page.goBack();
  await expect(page).toHaveURL(/\/contact-us$/);
  await expect(page.locator("iframe#google-tag-manager")).toHaveCount(1);
  await expect(page.locator("script#campaign-gtm-container")).toHaveCount(0);
  expect(await page.evaluate("window.testGtmLoads || 0")).toBe(0);
});
