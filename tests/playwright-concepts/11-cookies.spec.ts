import { test, expect } from "@playwright/test";

test("cookies", async ({ page }) => {
  await page.goto("");
  const url = page.url();

  await page
    .context()
    .addCookies([{ url: url, name: "cookieConsent", value: "accepted" }]);
  await page.reload();
  await expect(page.locator("#cookie-banner")).not.toBeVisible();
});
