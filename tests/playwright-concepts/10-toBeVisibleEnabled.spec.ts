import { test, expect } from "@playwright/test";

test("to be visible enabled test", async ({ page }) => {
  await page.goto("ComplexButton.html");

  const button = page.locator("button");

  await expect(button).toBeVisible();

  await expect(button).toBeEnabled();

  await button.click();

  await expect(page.locator("#myLabel")).toBeVisible();
});
