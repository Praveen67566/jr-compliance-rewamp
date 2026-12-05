import { expect, test, type Page, type Request } from "@playwright/test";
import type { ContactClickPayload } from "../../lib/types";

const collector = "https://testhook.jrcompliance.com";
const attributionKey = "jr-contact-attribution";
const call = (page: Page) => page.locator('.site-header a[href^="tel:"]');
const whatsapp = (page: Page) => page.locator("a.site-floating-control--right");

function contactRequests(page: Page) {
  const requests: Request[] = [];
  page.on("request", (request) => {
    if (request.url().startsWith(`${collector}/`) && request.method() === "POST") requests.push(request);
  });
  return requests;
}

function payload(request: Request): ContactClickPayload { return request.postDataJSON(); }

test.beforeEach(async ({ context, page }) => {
  await context.route(/^https:\/\//, (route) => route.abort());
  await context.route(`${collector}/**`, (route) => route.fulfill({
    status: 201, headers: { "Access-Control-Allow-Origin": "*" }, json: { id: "test-contact-click" },
  }));
  await context.route("**/api/privacy/context", (route) => route.fulfill({ json: {
    region: "unknown", revision: "2", maxAgeDays: null, gpc: false,
  } }));
  // Observe default behavior after React's handlers, then suppress external apps in tests only.
  await page.addInitScript(() => {
    document.addEventListener("click", (event) => {
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!link || !/^(tel:|https:\/\/(wa\.me|api\.whatsapp\.com)\/)/i.test(link.href)) return;
      const state = window as Window & { contactDefaults?: boolean[] };
      (state.contactDefaults ??= []).push(event.defaultPrevented);
      event.preventDefault();
    });
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
});

test("home icons send exact payloads once and preserve default link behavior", async ({ page }) => {
  const requests = contactRequests(page);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await expect.poll(() => page.evaluate((key) => sessionStorage.getItem(key), attributionKey)).toBe("{}");
  expect(requests).toHaveLength(0);
  const phone = (await call(page).getAttribute("href"))!.slice(4);
  const callLabel = await call(page).getAttribute("aria-label");
  await call(page).locator("svg").click();
  await expect.poll(() => requests.length).toBe(1);
  expect(payload(requests[0])).toEqual({
    event_info: "call_click", page_name: "Home", text: callLabel,
    metadata: { button_location: "navbar", page_url: page.url(), pathname: "/", phone_number: phone },
  });
  const whatsappHref = new URL((await whatsapp(page).getAttribute("href"))!);
  const number = whatsappHref.hostname === "wa.me" ? whatsappHref.pathname.slice(1) : whatsappHref.searchParams.get("phone");
  const whatsappLabel = await whatsapp(page).getAttribute("aria-label");
  await whatsapp(page).focus();
  await expect(page.getByRole("tooltip")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("tooltip")).toBeHidden();
  await expect(whatsapp(page)).toBeFocused();
  await page.keyboard.press("Enter");
  await expect.poll(() => requests.length).toBe(2);
  expect(payload(requests[1])).toEqual({
    event_info: "whatsapp_click", page_name: "Home", text: whatsappLabel,
    metadata: { button_location: "floating_widget", page_url: page.url(), pathname: "/", whatsapp_number: number?.replace(/\D/g, "") },
  });
  expect(requests.map((request) => request.url())).toEqual([`${collector}/call`, `${collector}/whatsapp`]);
  expect(requests[0].headers()["content-type"]).toBe("application/json");
  expect(requests[0].headers().cookie).toBeUndefined();
  expect(await page.evaluate("window.contactDefaults")).toEqual([false, false]);
});

for (const width of [980, 981]) {
  test(`call placement follows the shared menu breakpoint at ${width}px`, async ({ page }) => {
    const requests = contactRequests(page);
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/contact-us");
    await call(page).click();
    await expect.poll(() => requests.length).toBe(1);
    expect(payload(requests[0]).metadata.button_location).toBe(width <= 980 ? "navbar_mobile" : "navbar");
    expect(payload(requests[0]).page_name).toBe(await page.title());
    expect(payload(requests[0]).metadata.pathname).toBe("/contact-us");
  });
}

test("landing attribution survives navigation and reload while page context stays current", async ({ page }) => {
  const requests = contactRequests(page);
  const campaign = { utm_source: "google", utm_medium: "cpc", utm_campaign: "jr compliance" };
  await page.goto("/?utm_source=google&utm_medium=cpc&utm_campaign=jr%20compliance&gclid=ignored");
  await expect.poll(() => page.evaluate((key) => JSON.parse(sessionStorage.getItem(key)!), attributionKey)).toEqual(campaign);
  await page.locator('.site-header a[href="/about-us"]').first().click();
  await expect(page).toHaveURL(/\/about-us$/);
  await call(page).click();
  await expect.poll(() => requests.length).toBe(1);
  expect(payload(requests[0])).toMatchObject({ page_name: await page.title(), metadata: { ...campaign, page_url: page.url(), pathname: "/about-us" } });
  await page.goto("/corporate/sole-proprietorship-registration?utm_source=later");
  await page.reload();
  await whatsapp(page).click();
  await expect.poll(() => requests.length).toBe(2);
  expect(payload(requests[1])).toMatchObject({ page_name: await page.title(), metadata: {
    ...campaign, page_url: page.url(), pathname: "/corporate/sole-proprietorship-registration",
  } });
});

test("an empty landing snapshot is retained and corrupt storage is recovered", async ({ page }) => {
  const requests = contactRequests(page);
  await page.addInitScript((key) => { if (!sessionStorage.getItem(key)) sessionStorage.setItem(key, "invalid-json"); }, attributionKey);
  await page.goto("/contact-us?utm_medium=%20&unknown=value");
  await expect.poll(() => page.evaluate((key) => sessionStorage.getItem(key), attributionKey)).toBe("{}");
  await page.goto("/about-us?utm_source=later");
  await call(page).click();
  await expect.poll(() => requests.length).toBe(1);
  expect(payload(requests[0]).metadata).not.toHaveProperty("utm_source");
  expect(payload(requests[0]).metadata).not.toHaveProperty("utm_medium");
  expect(payload(requests[0]).metadata).not.toHaveProperty("unknown");
});

test("blocked storage keeps in-memory attribution through browser history changes", async ({ page }) => {
  const requests = contactRequests(page);
  await page.addInitScript(() => Object.defineProperty(window, "sessionStorage", { get() { throw new Error("Storage disabled"); } }));
  await page.goto("/?utm_source=google&utm_campaign=landing");
  await expect(page.getByRole("button", { name: "Customize Preferences", exact: true })).toBeVisible();
  await page.evaluate(() => { history.pushState({}, "", "/about-us"); document.title = "About JR Compliance"; });
  await call(page).click();
  await expect.poll(() => requests.length).toBe(1);
  expect(payload(requests[0])).toMatchObject({ page_name: "About JR Compliance", metadata: {
    page_url: page.url(), pathname: "/about-us", utm_source: "google", utm_campaign: "landing",
  } });
});

test("necessary tracking continues before consent, after rejection and withdrawal, and with GPC", async ({ page }) => {
  const requests = contactRequests(page);
  await page.addInitScript(() => Object.defineProperty(navigator, "globalPrivacyControl", { value: true }));
  await page.goto("/contact-us");
  await call(page).click();
  await page.getByRole("button", { name: "Customize Preferences", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Privacy preferences", exact: true });
  await expect(dialog).toContainText("Navigation, inquiry forms, contact-link click tracking and saving your choices.");
  await expect(dialog.getByText("Always on", { exact: true })).toBeVisible();
  await expect(dialog).not.toContainText(/testhook/i);
  await dialog.getByRole("button", { name: "Save preferences", exact: true }).click();
  await whatsapp(page).click();
  await page.getByRole("button", { name: "Privacy preferences", exact: true }).click();
  await dialog.getByRole("button", { name: "Withdraw consent", exact: true }).click();
  await call(page).click();
  await expect.poll(() => requests.length).toBe(3);
  await expect(page.locator("#google-tag-manager")).toHaveCount(0);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("jr-consent")!))).toMatchObject({ analytics: false, marketing: false });
});

for (const status of [400, 500, "offline"] as const) {
  test(`a ${status} collector failure never interrupts the link or retries`, async ({ page }) => {
    const requests = contactRequests(page);
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.route(`${collector}/**`, (route) => status === "offline" ? route.abort() : route.fulfill({
      status, headers: { "Access-Control-Allow-Origin": "*" }, json: { error: "Test failure" },
    }));
    await page.goto("/contact-us");
    const warning = page.waitForEvent("console", (message) => message.type() === "warning" && message.text().startsWith("Contact tracking"));
    await call(page).click();
    await warning;
    expect(requests).toHaveLength(1);
    expect(errors).toEqual([]);
    expect(await page.evaluate("window.contactDefaults")).toEqual([false]);
  });
}

test("a pending response does not delay link activation", async ({ page }) => {
  const requests = contactRequests(page);
  let release!: () => void;
  const gate = new Promise<void>((resolve) => { release = resolve; });
  await page.route(`${collector}/**`, async (route) => {
    await gate;
    await route.fulfill({ status: 201, headers: { "Access-Control-Allow-Origin": "*" }, json: { id: "delayed" } });
  });
  try {
    await page.goto("/contact-us");
    await whatsapp(page).click();
    await expect.poll(() => requests.length).toBe(1);
    expect(await page.evaluate("window.contactDefaults")).toEqual([false]);
  } finally { release(); }
});

test("footer, body and custom campaign links stay outside shared-icon tracking", async ({ page }) => {
  const requests = contactRequests(page);
  await page.goto("/contact-us");
  await page.locator(".footer-contact-phone").click();
  await page.goto("/ads/bis-certification");
  await page.locator('[data-bis-location="header"][data-bis-cta="call"]').click();
  await page.locator('[data-bis-location="hero"][data-bis-cta="whatsapp"]').click();
  expect(requests).toHaveLength(0);
  await whatsapp(page).click();
  await expect.poll(() => requests.length).toBe(1);
  expect(payload(requests[0])).toMatchObject({ event_info: "whatsapp_click", metadata: {
    button_location: "floating_widget", pathname: "/ads/bis-certification",
  } });
});
