import { test, expect } from "@playwright/test";
import cartData from "../../data/cart-expected.json";

test("table validation using indexOf", async ({ page }) => {
  await page.goto("/");
  const homeCards = page.locator("a.card");
  const homeSlipJointPliersCard = homeCards.filter({
    has: page.getByRole("heading", { name: "Slip Joint Pliers", level: 5 }),
  });
  const homeHammerCard = homeCards.filter({
    has: page.getByRole("heading", { name: "Hammer", level: 5, exact: true }),
  });
  const productSlipJointPliersTitle = page.getByRole("heading", {
    name: "Slip Joint Pliers",
    level: 1,
  });
  const productHammerTitle = page.getByRole("heading", {
    name: "Hammer",
    level: 1,
  });
  const productDescription = page.getByTestId("product-description");
  const addToCartButton = page.getByRole("button", { name: "Add to cart" });
  const addProductAlert = page.getByRole("alert", {
    name: "Product added to shopping cart.",
  });
  const cartMenuItem = page.getByRole("link", { name: "cart" });
  const cartCountBadge = page.getByTestId("cart-quantity");
  const cartTable = page.locator("table.table");
  const cartTableBodyRows = cartTable.locator("tbody").getByRole("row");
  const cartTotal = cartTable.getByTestId("cart-total");

  //const TableHeaders = cartTable.getByRole("rowgroup");
  const cartSjpCell = page.getByRole("cell", {
    name: "Slip Joint Pliers",
  });
  const cartSjpRow = cartTable.getByRole("row").filter({ has: cartSjpCell });
  const cartRemoveLink = cartSjpRow
    .getByRole("cell")
    .last()
    .locator("a.btn-danger");

  await homeSlipJointPliersCard.click();
  await expect(page).toHaveURL(/\/product\//);
  await expect(productSlipJointPliersTitle).toBeVisible();
  await expect(productDescription).toBeVisible();
  await addToCartButton.click();
  await expect(addProductAlert).toBeVisible();
  await page.goto("/");
  await homeHammerCard.click();
  await expect(page).toHaveURL(/\/product\//);
  await expect(productHammerTitle).toBeVisible();
  await expect(productDescription).toBeVisible();
  await addToCartButton.click();
  await expect(addProductAlert).toBeVisible();
  await cartMenuItem.click();
  await expect(cartCountBadge).toHaveText("2");
  await expect(cartTable.getByRole("columnheader")).toHaveCount(5);
  const tableHeaders = await cartTable
    .getByRole("columnheader")
    .allTextContents();
  const quantityIndex = tableHeaders.indexOf("Quantity");
  expect(quantityIndex).toBeGreaterThanOrEqual(0);
  const qtyCell = cartSjpRow.getByRole("cell").nth(quantityIndex);
  console.log("TableHeaders", tableHeaders);
  console.log("QTY INDEX", quantityIndex);
  await expect(qtyCell.getByRole("spinbutton")).toHaveValue("1");

  for (const product of cartData.products) {
    const cartProductRow = cartTable.getByRole("row").filter({
      has: page.getByRole("cell", { name: product.Item, exact: true }),
    });
    await expect(cartProductRow).toBeVisible();

    for (const [columnName, expectedValue] of Object.entries(product)) {
      const columnIndex = tableHeaders.indexOf(columnName);
      expect(columnIndex).toBeGreaterThanOrEqual(0);
      const cell = cartProductRow.getByRole("cell").nth(columnIndex);
      if (columnName === "Quantity") {
        await expect(cell.getByRole("spinbutton")).toHaveValue(expectedValue);
      } else {
        await expect(cell).toHaveText(expectedValue);
      }
    }
  }
  await expect(cartRemoveLink).toBeVisible();
  await expect(cartRemoveLink).toBeEnabled();
  await expect(cartTableBodyRows).toHaveCount(cartData.products.length);
  await expect(cartTotal).toHaveText(cartData.sumTotal);
});
