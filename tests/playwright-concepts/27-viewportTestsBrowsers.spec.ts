import { test } from "@playwright/test";

test.use({
  baseURL: "",
  defaultBrowserType: "firefox",
  viewport: {
    width: 1000,
    height: 500,
  },
});

test("Observe window", async ({ page }) => {
  await page.goto("https://www.google.com/");
});
