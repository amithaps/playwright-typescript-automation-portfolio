import { test, expect } from "@playwright/test";

test("first test", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Practice Software Testing/);
  console.log(page.url());
});

test("second test", async ({ page }) => {
  console.log(page.url());
});

test("search button getByRole", async ({ page }) => {
  await page.goto("/");
  const homeSearchButton = page.getByRole("button", { name: "Search" });
  await expect(homeSearchButton).toBeVisible();
  await homeSearchButton.click();
});

test("find email getByLabel", async ({ page }) => {
  await page.goto("/auth/login");
  const loginEmailField = page.getByLabel("Email address *");
  await loginEmailField.fill("a@b.com");
  await expect(loginEmailField).toHaveValue("a@b.com");
});

test("find login page text", async ({ page }) => {
  await page.goto("/auth/login");
  const loginForgotPassword = page.getByText("Forgot your Password?");
  await expect(loginForgotPassword).toBeVisible();
  await expect(loginForgotPassword).toBeEnabled();
  const loginForgotPassword2 = page.getByRole("link", {
    name: "Forgot your Password?",
  });
  await expect(loginForgotPassword2).toBeEnabled();
});

test("locate compare and price inside card", async ({ page }) => {
  await page.goto("/");
  const toolCards = page.locator("a.card");
  const toolcompareButton = page.getByRole("button", { name: "Compare" });
  const toolCombinationPlierCard = toolCards.filter({
    has: page.getByRole("heading", { name: "Combination Pliers" }),
  });
  const toolProductPrice = page.locator(
    '.card-footer [data-test="product-price"]',
  );
  await expect(
    toolCombinationPlierCard.locator(toolcompareButton),
  ).toBeVisible();
  await expect(toolCombinationPlierCard.locator(toolProductPrice)).toHaveText(
    "$14.15",
  );
});

test("card count toHaveCount and visibility toBeVisible", async ({ page }) => {
  await page.goto("/");
  const toolCards = page.locator("a.card");
  await expect(toolCards.last()).toBeVisible();
  const count = await toolCards.count(); // redundant because of the second expect below
  expect(count).toBeGreaterThan(0);
  await expect(toolCards).toHaveCount(9);
  await expect(page).not.toHaveTitle("This title does not exist", {
    timeout: 3000,
  });
});

test("find email getByTestId", async ({ page }) => {
  await page.goto("/auth/login");
  const loginEmailField = page.getByTestId("email");
  await loginEmailField.fill("a@b.com");
  await expect(loginEmailField).toHaveValue("a@b.com");
});
