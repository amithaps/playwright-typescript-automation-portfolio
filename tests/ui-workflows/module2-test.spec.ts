import { test, expect } from "@playwright/test";

test("custom dropdown button list", async ({ page }) => {
  await page.goto("/");
  const homeCategoryButton = page.getByTestId("nav-categories");
  const homeCategoryHandToolsLink = page.getByTestId("nav-hand-tools");
  const homeCards = page.locator("a.card");
  await homeCategoryButton.click();
  await homeCategoryHandToolsLink.click();
  await expect(page).toHaveURL("/category/hand-tools");
  await expect(homeCards.last()).toBeVisible();
});

test("html native & custom dropdown select option", async ({ page }) => {
  await page.goto("/");
  const homeCategoryButton = page.getByTestId("nav-categories");
  const homeCategoryHandToolsLink = page.getByTestId("nav-hand-tools");
  const homeCards = page.locator("a.card");
  const homeSortSelect = page.getByRole("combobox", { name: "Sort products" });
  const homeWoodSawCard = homeCards.filter({
    has: page.getByRole("heading", { name: "Wood Saw" }),
  });
  const co2Rating = page.locator(".co2-letter.active");

  await homeCategoryButton.click();
  await homeCategoryHandToolsLink.click();
  await expect(page).toHaveURL("/category/hand-tools");
  await expect(homeCards.last()).toBeVisible();
  await homeSortSelect.selectOption({ label: "CO₂ Rating (A - E)" });
  await expect(homeSortSelect).toHaveValue("co2_rating,asc");
  await expect(homeCards.first().getByRole("heading")).toHaveText("Wood Saw");
  await expect(homeWoodSawCard).toBeVisible();
  await expect(homeWoodSawCard.locator(co2Rating)).toHaveText("B");
});

test("checkbox native", async ({ page }) => {
  await page.goto("/");
  const homeCategoryButton = page.getByTestId("nav-categories");
  const homeCategoryHandToolsLink = page.getByTestId("nav-hand-tools");
  const homeCards = page.locator("a.card");
  const categoryHandToolsCheckBox = page.getByRole("checkbox", {
    name: "Pliers",
  });

  await homeCategoryButton.click();
  await homeCategoryHandToolsLink.click();
  await expect(page).toHaveURL("/category/hand-tools");
  await expect(homeCards.last()).toBeVisible();
  await categoryHandToolsCheckBox.check();
  await expect(categoryHandToolsCheckBox).toBeChecked();
  await categoryHandToolsCheckBox.uncheck();
  await expect(categoryHandToolsCheckBox).not.toBeChecked();
  await categoryHandToolsCheckBox.click();
  await expect(categoryHandToolsCheckBox).toBeChecked();
  await expect(homeCards).toHaveCount(5);
});

test("radio boxes", async ({ page }) => {
  await page.goto("https://qapractice.hakdogan.com/ui-elements/radio/");
  const pro = page.getByRole("radio", { name: "Pro" });
  const enterprise = page.getByRole("radio", { name: "Enterprise" });

  await pro.check();
  await expect(pro).toBeChecked();
  await expect(enterprise).not.toBeChecked();
  await enterprise.check();
  await expect(enterprise).toBeChecked();
  await expect(pro).not.toBeChecked();
});

test("invalid login", async ({ page }) => {
  await page.goto("/auth/login");
  const loginButton = page.getByRole("button", { name: "Login" });
  const emailError = page.getByTestId("email-error");
  const pwdError = page.getByTestId("password-error");

  await loginButton.click();
  await expect(emailError).toHaveText("Email is required");
  await expect(pwdError).toHaveText("Password is required");
});

test("syncronization", async ({ page }) => {
  await page.goto("https://practicesoftwaretesting.com/auth/login");
  const homeCategoryButton = page.getByTestId("nav-categories");
  const homeCategoryHandToolsLink = page.getByTestId("nav-hand-tools");
  const homeCards = page.locator("a.card");
  const handToolSortCombo = page.getByRole("combobox", {
    name: "Sort products",
  });
  const titleComboPlier = homeCards.filter({
    has: page.getByRole("heading", {
      name: "Combination Pliers",
    }),
  });

  await homeCategoryButton.click();
  await homeCategoryHandToolsLink.click();
  await expect(page).toHaveURL("/category/hand-tools");
  await expect(handToolSortCombo).toBeVisible();
  await expect(titleComboPlier).toBeVisible();
});

test("pagination", async ({ page }) => {
  await page.goto("/");
  const homeCards = page.locator("a.card");
  const imageThorHammer = page.getByRole("img", { name: "Thor Hammer" });
  const homePage1Button = page.getByRole("button", {
    name: "Page-1",
  });
  const homePage2Button = page.getByRole("button", {
    name: "Page-2",
  });
  const productNames = page.getByTestId("product-name");

  await expect(homeCards).toHaveCount(9);
  await expect(homeCards.last()).toContainText("Thor Hammer");
  await expect
    .poll(() =>
      homeCards
        .last()
        .locator(imageThorHammer)
        .evaluate(
          (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
        ),
    )
    .toBe(true);
  const page1Names = await productNames.allTextContents();
  console.log("PAGE 1:", page1Names);
  await expect(homePage1Button).toBeVisible();
  await expect(homePage1Button.locator("..")).toHaveClass(/\bactive\b/);
  await homePage2Button.click();
  await expect(homePage2Button.locator("..")).toHaveClass(/\bactive\b/);
  await expect(productNames.filter({ hasText: "Thor Hammer" })).toHaveCount(0);
  await expect(homeCards).toHaveCount(9);
  await expect(homeCards.last()).toBeVisible();
  const page2Names = await productNames.allTextContents();
  console.log("PAGE 2:", page2Names);
  expect(page2Names).not.toEqual(page1Names);
});
