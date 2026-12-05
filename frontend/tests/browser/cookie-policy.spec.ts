import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const width of [1440, 320]) {
  test(`cookie policy and existing privacy controls work at ${width}px`, async ({ context, page }, testInfo) => {
    await context.route(/^https:\/\//, (route) => route.abort());
    await context.route("**/api/privacy/context", (route) => route.fulfill({ json: {
      region: "unknown", revision: "2", maxAgeDays: null, gpc: false,
    } }));
    await page.setViewportSize({ width, height: 1000 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/cookie-policy");

    await expect(page).toHaveTitle("Cookie Policy | JR Compliance");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/cookie-policy$/);
    await expect(page.getByRole("heading", { level: 1, name: "Cookie Policy", exact: true })).toBeVisible();
    await expect(page.getByRole("article", { name: "Cookie Policy", exact: true })).toContainText("jr-consent");
    await expect(page.getByRole("article", { name: "Cookie Policy", exact: true })).toContainText("/ads/bis-certification");
    await expect(page.getByRole("main")).toHaveCount(1);
    await expect(page.locator("#google-tag-manager")).toHaveCount(0);
    expect(await page.evaluate(() => localStorage.getItem("jr-consent"))).toBeNull();

    const banner = page.getByRole("region", { name: "Your privacy choices" });
    await expect(banner.getByRole("button")).toHaveCount(2);
    await expect(banner.getByRole("button", { name: "Accept All", exact: true })).toBeVisible();
    await expect(banner.getByRole("button", { name: "Customize Preferences", exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(`cookie-policy-${width}.png`) });

    await page.locator("main > header").getByRole("button", { name: "Privacy preferences", exact: true }).click();
    const dialog = page.getByRole("dialog", { name: "Privacy preferences", exact: true });
    for (const checkbox of await dialog.getByRole("checkbox").all()) await expect(checkbox).not.toBeChecked();
    await dialog.getByRole("button", { name: "Save preferences", exact: true }).click();
    await expect(banner).toHaveCount(0);
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem("jr-consent")!))).toMatchObject({
      preferences: false, analytics: false, marketing: false,
    });
    await page.reload();
    await expect(banner).toHaveCount(0);
    await expect(page.locator("#google-tag-manager")).toHaveCount(0);

    await page.locator("main > header").getByRole("button", { name: "Privacy preferences", exact: true }).click();
    await expect(dialog.getByRole("link", { name: "Cookie policy", exact: true })).toHaveAttribute("href", "/cookie-policy");
    await dialog.getByRole("checkbox", { name: /^Optional preferences/ }).check();
    await dialog.getByRole("button", { name: "Save preferences", exact: true }).click();
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem("jr-consent")!).preferences)).toBe(true);
    await page.locator("main > header").getByRole("button", { name: "Privacy preferences", exact: true }).click();
    await dialog.getByRole("button", { name: "Withdraw consent", exact: true }).click();
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem("jr-consent")!).preferences)).toBe(false);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(results.violations).toEqual([]);
  });
}
