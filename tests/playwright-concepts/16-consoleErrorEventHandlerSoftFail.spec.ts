import { test, expect } from "@playwright/test";

test("Check for browser errors", async ({ page }) => {
  const errors: string[] = [];

  // 1. Capture console errors
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(`Console: ${message.text()}`);
    }
  });

  // 2. Capture JavaScript exceptions
  page.on("pageerror", (error) => {
    errors.push(`JavaScript: ${error.message}`);
  });

  // 3. Capture HTTP errors from any API
  page.on("response", (response) => {
    if (response.status() >= 400) {
      errors.push(`HTTP ${response.status()}: ${response.url()}`);
    }
  });

  // 4. Capture network-level failures
  page.on("requestfailed", (request) => {
    errors.push(`Network: ${request.url()} - ${request.failure()?.errorText}`);
  });

  await page.goto("events.html");

  const errorButton = page.getByRole("button", {
    name: "Call wrong server",
  });

  await errorButton.click();

  // synchronization: Wait for an application-specific completion condition
  // before evaluating the collected errors.

  // 5. Soft assertion
  expect
    .soft(errors, `Browser errors detected:\n${errors.join("\n")}`)
    .toEqual([]);

  // 6. Continue with other test validations
  await expect(errorButton).toBeVisible();
});
