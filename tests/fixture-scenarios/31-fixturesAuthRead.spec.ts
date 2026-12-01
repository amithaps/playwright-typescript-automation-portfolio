import { test, expect } from "../../fixtures/base";
import { loadEnvFile } from "node:process";

loadEnvFile();
const expectedEmail = process.env.TOOLSHOP_EMAIL;
if (!expectedEmail) {
  throw new Error("Set TOOLSHOP_EMAIL before running the shared-read tests.");
}

test("TC04 - authenticated account page loads", async ({ page }) => {
  await page.goto("/account");
  await expect(page.getByRole("heading", { name: "My account" })).toBeVisible();
});

test("TC05 - customer profile information is displayed", async ({ page }) => {
  await page.goto("/account");
  await page.getByRole("link", { name: "Profile" }).click();
  await expect(
    page.getByRole("heading", { name: "Profile", level: 1 }),
  ).toBeVisible();
  await expect(
    page.getByRole("textbox", { name: "Email address" }),
  ).toHaveValue(expectedEmail);
});

test("TC06 - customer invoice information is displayed", async ({ page }) => {
  await page.goto("/account");
  await page.getByRole("link", { name: "Invoices" }).click();
  await expect(
    page.getByRole("heading", { name: "Invoices", level: 1 }),
  ).toBeVisible();
  const firstInvoiceRow = page.getByRole("table").locator("tbody tr").first();
  await expect(firstInvoiceRow).toBeVisible();
});

test("TC07 - API call using storage state token", async ({ page, request }) => {
  const state = await page.context().storageState();
  //const authToken = state.origins[0].localStorage[0].value;
  const authToken = state.origins
    .find((item) => item.origin === "https://practicesoftwaretesting.com")
    ?.localStorage.find((item) => item.name === "auth-token")?.value;

  if (!authToken) {
    throw new Error("Authentication token not found");
  }
  const response = await request.get(
    "https://api.practicesoftwaretesting.com/users/me",
    {
      headers: { Authorization: `Bearer ${authToken}` },
    },
  );
  expect(response.status()).toBe(200);
  const customer = await response.json();
  expect(customer.email).toBe(expectedEmail);
  expect(customer.first_name).toBe("Jane");
  expect(customer.last_name).toBe("Doe");
});
