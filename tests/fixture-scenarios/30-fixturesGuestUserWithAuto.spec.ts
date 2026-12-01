import { test, expect } from "../../fixtures/base";
import catalogData from "../../data/public-catalog.json";

test("TC-01 public catalog page loads", async ({ page, catalogPage }) => {
  await catalogPage.open();
  await expect(page).toHaveTitle(/Practice Software Testing/);
});

test("TC-02 Search finds an existing product", async ({ catalogPage }) => {
  await catalogPage.open();
  await catalogPage.search(catalogData.existingSearch);
  await expect
    .poll(() => catalogPage.getSearchString())
    .toBe(`1 product found for '${catalogData.existingSearch}'`);
  await expect(
    catalogPage.getSearchProduct(catalogData.existingSearch),
  ).toBeVisible();
});

test("TC-03 Category filter works", async ({ catalogPage }) => {
  await catalogPage.open();
  await catalogPage.filterByCategory(catalogData.filterCategory);
  await expect(catalogPage.productCards).toHaveCount(
    catalogData.expectedHammerCount,
  );
});

// test("temporary auto fixture probe", async ({ page }) => {
//   await page.setContent("<p>probe</p>");

//   const errorSeen = page.waitForEvent("pageerror");
//   await page.evaluate(() => {
//     setTimeout(() => {
//       throw new Error("simulated fixture probe");
//     }, 0);
//   });
//   await errorSeen;
// });

test("TC-04 temporary lazy fixture probe", async ({ page }) => {
  await page.setContent("<p>page only</p>");
  await expect(page.getByText("page only")).toBeVisible();
});
