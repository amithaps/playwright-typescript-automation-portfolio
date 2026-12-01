import { test, expect } from "@playwright/test";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

// find the element and run this in console before & after scrolling X & Y
// ({
//   overflowX: getComputedStyle($0).overflowX,
//   scrollLeft: $0.scrollLeft,
//   scrollWidth: $0.scrollWidth,
//   clientWidth: $0.clientWidth
// })
// ----------------------------------------------
// ({
//   overflowY: getComputedStyle($0).overflowY,
//   scrollTop: $0.scrollTop,
//   scrollHeight: $0.scrollHeight,
//   clientHeight: $0.clientHeight,
// });

const scrollingTableUrl = pathToFileURL(
  resolve(__dirname, "../../practice/scrolling-table.html"),
).href;

test("vertical table scrolling dimensions", async ({ page }) => {
  await page.goto(scrollingTableUrl);

  const wrapper = page.locator("#table-wrapper");

  const dimensions_before = await wrapper.evaluate((element) => ({
    clientHeight: element.clientHeight,
    scrollHeight: element.scrollHeight,
    scrollTop: element.scrollTop,
  }));
  console.log("BEFORE", dimensions_before);

  await wrapper.evaluate((element) => {
    return (element.scrollTop = element.scrollHeight);
  });

  const dimensions_after = await wrapper.evaluate((element) => ({
    clientHeight: element.clientHeight,
    scrollHeight: element.scrollHeight,
    scrollTop: element.scrollTop,
  }));
  console.log("AFTER", dimensions_after);
});

test("scroll into view normal loading", async ({ page }) => {
  await page.goto(scrollingTableUrl);
  const tableContainer = page.locator("#table-wrapper");
  const table = tableContainer.getByRole("table");
  const rowProductCutter = table.getByRole("cell", { name: "Cutter" });

  const beforeScrollTop = await tableContainer.evaluate(
    (element) => (element.scrollTop = 0),
  );
  await rowProductCutter.scrollIntoViewIfNeeded();
  const afterScrollTop = await tableContainer.evaluate(
    (element) => element.scrollTop,
  );
  expect(afterScrollTop).toBeGreaterThan(beforeScrollTop);
});

test("lazy infinite loading", async ({ page }) => {
  await page.goto(
    "https://mui.com/x/react-data-grid/server-side-data/lazy-loading/",
  );

  const tableContainer = page.locator("#ServerSideLazyLoadingInfinite + div");
  const grid = tableContainer.getByRole("grid");
  // const scroller = grid.locator(
  //   ".MuiDataGrid-virtualScroller[role = 'presentation']",
  // );
  const scroller = grid.locator(".MuiDataGrid-scrollbar--vertical");
  const footer = page.locator(
    "#ServerSideLazyLoadingInfinite + div [role='grid'] + div .MuiDataGrid-rowCount",
  );
  const rowGroup = grid
    .getByRole("rowgroup")
    .and(page.locator(".MuiDataGrid-virtualScrollerRenderZone"));
  const rows = rowGroup.getByRole("row");
  const firstRow = rows.and(page.locator('[data-rowindex="0"]'));
  const row21 = rows.and(page.locator('[data-rowindex="20"]'));
  const row21Cells = row21.locator('[role="gridcell"], [role="rowheader"]');

  await page.getByRole("button", { name: "Essential only" }).click();
  await grid.scrollIntoViewIfNeeded();
  const initialScrollMetrics = await scroller.evaluate((element) => ({
    clientHeight: element.clientHeight,
    scrollHeight: element.scrollHeight,
    scrollTop: element.scrollTop,
  }));
  console.log("initialScrollTop", initialScrollMetrics);
  await expect(footer).toHaveText("Total Rows: 15");
  await expect(firstRow).toBeVisible();
  await expect(firstRow).toBeInViewport();
  await expect(firstRow).toBeAttached();

  const countRows1 = await rows.count();
  console.log("countRows1", countRows1);

  await scroller.evaluate(
    (element) => (element.scrollTop = element.scrollHeight),
  );

  const afterScrollMetrics = await scroller.evaluate((element) => ({
    clientHeight: element.clientHeight,
    scrollHeight: element.scrollHeight,
    scrollTop: element.scrollTop,
  }));
  console.log("afterScrollMetrics", afterScrollMetrics);

  await expect(footer).toHaveText("Total Rows: 30");
  const countRows2 = await rows.count();
  console.log("countRows2", countRows2);

  await expect(firstRow).not.toBeVisible();
  await expect(firstRow).not.toBeInViewport();
  await expect(firstRow).not.toBeAttached();

  await scroller.evaluate((element) => (element.scrollTop = 0));

  await expect(firstRow).toBeVisible();
  await expect(firstRow).toBeInViewport();
  await expect(firstRow).toBeAttached();

  let attempts = 0;
  while (!(await row21.isVisible()) && attempts < 10) {
    await scroller.evaluate(
      (element) => (element.scrollTop += element.clientHeight),
    );
    attempts++;
  }

  await expect(row21).toBeVisible();
  await expect(row21).toBeAttached();

  const cellValues = await row21Cells.allTextContents();
  console.log("Row 21 cell values:", cellValues);
  expect(cellValues).toHaveLength(5);
  for (const value of cellValues) {
    expect(value.trim()).not.toBe("");
  }
});

test("horizontal scrolling", async ({ page }) => {
  await page.goto("https://mui.com/x/react-data-grid/scrolling/");
  const tableContainer = page.locator("#ScrollPlayground + div");
  const grid = tableContainer.getByRole("grid");
  const horizontalScrollBar = grid.locator(
    ".MuiDataGrid-scrollbar--horizontal",
  );
  const verticalScrollBar = grid.locator(".MuiDataGrid-scrollbar--vertical");
  const quantityHeader = grid.getByRole("columnheader", {
    name: "Quantity",
    exact: true,
  });
  const deskHeader = grid.getByRole("columnheader", {
    name: "Desk",
    exact: true,
  });

  await page.getByRole("button", { name: "Essential only" }).click();
  await grid.scrollIntoViewIfNeeded();
  await horizontalScrollBar.evaluate((element) => {
    element.scrollLeft = 0;
  });

  const initialScrollMetrics = await horizontalScrollBar.evaluate(
    (element) => ({
      clientWidth: element.clientWidth,
      scrollWidth: element.scrollWidth,
      scrollLeft: element.scrollLeft,
    }),
  );
  console.log("initialScrollLeft", initialScrollMetrics);
  await expect(quantityHeader).not.toBeInViewport();

  await horizontalScrollBar.evaluate(
    (element) => (element.scrollLeft += element.clientWidth),
  );

  const afterScrollMetrics = await horizontalScrollBar.evaluate((element) => ({
    clientWidth: element.clientWidth,
    scrollWidth: element.scrollWidth,
    scrollLeft: element.scrollLeft,
  }));
  console.log("afterScrollMetrics", afterScrollMetrics);
  expect(afterScrollMetrics.scrollLeft).toBeGreaterThan(
    initialScrollMetrics.scrollLeft,
  );
  await expect(quantityHeader).toBeInViewport();

  // STICKY HEADER
  await horizontalScrollBar.evaluate((element) => {
    element.scrollLeft = 0;
  });
  await verticalScrollBar.evaluate((element) => {
    element.scrollTop = 0;
  });
  const beforeVerticalScrollMetrics = await verticalScrollBar.evaluate(
    (element) => ({
      clientHeight: element.clientHeight,
      scrollHeight: element.scrollHeight,
      scrollTop: element.scrollTop,
    }),
  );
  await expect(deskHeader).toBeInViewport();
  await expect(deskHeader).toBeVisible();

  await verticalScrollBar.evaluate((element) => {
    element.scrollTop += element.scrollHeight;
  });

  const afterVerticalScrollMetrics = await verticalScrollBar.evaluate(
    (element) => ({
      clientHeight: element.clientHeight,
      scrollHeight: element.scrollHeight,
      scrollTop: element.scrollTop,
    }),
  );

  expect(afterVerticalScrollMetrics.scrollTop).toBeGreaterThan(
    beforeVerticalScrollMetrics.scrollTop,
  );
  await expect(deskHeader).toBeInViewport();
  await expect(deskHeader).toBeVisible();
});
