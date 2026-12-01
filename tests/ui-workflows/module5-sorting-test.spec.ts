import { test, expect } from "@playwright/test";

test("sorting", async ({ page }) => {
  await page.goto("https://mui.com/x/react-data-grid/sorting/");

  const grid = page.locator("#BasicExampleDataGridPro + div [role='grid']");
  const ratingColumnHeader = grid.getByRole("columnheader", { name: "Rating" });
  const ratingCells = grid
    .getByRole("gridcell")
    .and(page.locator('[data-field="rating"]'));

  await page.getByRole("button", { name: "Essential only" }).click();
  await expect(ratingColumnHeader).toBeVisible();
  const textContents = await ratingCells.allTextContents();
  console.log(textContents);

  await ratingColumnHeader.click();
  await expect(ratingColumnHeader).toHaveAttribute("aria-sort", "ascending");
  const textContentsAsc = await ratingCells.allTextContents();
  console.log(textContentsAsc);

  // - COULD NOT PROCEED BECAUSE VIRTUALISED ROWS & SORTING IS NOT WORTH IT
});

test("sorting paginated normal table", async ({ page }) => {
  await page.goto(
    "https://datatables.net/examples/core/basic_init/zero_configuration.html",
  );
  const table = page
    .locator("#example_wrapper")
    .getByRole("table", { description: "Showing 1 to 10 of 57 entries" });

  const tableBodyRows = table.locator("tbody tr");
  const salaryColumnHeader = table.getByRole("columnheader", {
    name: "Salary Salary",
  });
  const columnHeaders = await table.getByRole("columnheader").allTextContents();
  const salaryIndex = columnHeaders.indexOf("Salary");
  const rows = await tableBodyRows.all();
  const allSalaries = [];

  await salaryColumnHeader.click();
  await expect(salaryColumnHeader).toHaveAttribute("aria-sort", "ascending");
  for (const row of rows) {
    const salaryCell = await row.getByRole("cell").nth(salaryIndex).innerText();
    allSalaries.push(salaryCell);
  }
  console.log(allSalaries);
});
