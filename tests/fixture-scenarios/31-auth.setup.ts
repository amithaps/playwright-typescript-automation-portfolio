import { test as setup, expect } from "../../fixtures/base";
import { loadEnvFile } from "node:process";
import { mkdir } from "node:fs/promises";

loadEnvFile();
const authFile = "playwright/.auth/user.json";

setup("authenticate demo customer", async ({ page, loginPage }) => {
  const email = process.env.TOOLSHOP_EMAIL;
  const password = process.env.TOOLSHOP_PASSWORD;

  if (!email || !password) {
    throw new Error(
      "Set TOOLSHOP_EMAIL and TOOLSHOP_PASSWORD before running auth setup",
    );
  }
  await loginPage.open();
  await loginPage.signIn(email, password);
  await expect(page).toHaveURL(/account/);
  await expect(page.getByRole("heading", { name: "My account" })).toBeVisible();
  await mkdir("playwright/.auth", { recursive: true });
  await page.context().storageState({ path: authFile });
});
