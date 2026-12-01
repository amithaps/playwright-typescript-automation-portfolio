import { expect, test } from "@playwright/test";

test.use({
  baseURL: "https://landregistry.alberta.ca",
  browserName: "chromium",
  headless: true,
  viewport: { width: 1800, height: 1000 },
  testIdAttribute: "data-testid",
});

test("Plan X returns five results and highlights the correct map area", {
  tag: ["@arlo", "@maps"],
}, async ({ page }) => {
  test.setTimeout(180_000);
  await page.goto("/map");

  const map = page.getByTestId("lms-map");
  await expect(map.locator("canvas")).toBeVisible({ timeout: 90_000 });
  await expect(page.locator(
    'goa-circular-progress[message="Loading map..."][visible="true"]',
  )).toBeHidden({ timeout: 90_000 });

  // The default search is Titles / Plan, Block, Lot. Ignore hidden form copies.
  const searchForm = page.getByTestId("lms-text-search-container");
  const planInput = searchForm
    .getByTestId("form-criteria-0")
    .filter({ visible: true })
    .getByRole("textbox");

  await planInput.pressSequentially("x");
  await planInput.press("Tab");
  await searchForm.getByRole("button", { name: "Search", exact: true }).click();

  await expect(page.getByTestId("lms-search-results-card-linc"))
    .toHaveCount(5, { timeout: 45_000 });

  // Wait for map movement; the screenshot assertion waits for a stable image.
  await expect.poll(() => map.evaluate((element) => {
    const view = Reflect.get(element, "view");
    return Boolean(view?.stationary);
  }), { timeout: 60_000 }).toBe(true);

  // Mask the results panel so this assertion focuses on the highlighted map.
  await expect(map.locator("canvas")).toHaveScreenshot("plan-x-highlight.png", {
    mask: [page.getByTestId("lms-search-results")],
    threshold: 0.1,
    maxDiffPixelRatio: 0.005, // Allow 0.5% variation for live map labels.
    timeout: 30_000,
  });
});
