import { test as base, expect } from "@playwright/test";
import { CatalogPage } from "../pages/catalog.page";
import { LoginPage } from "../pages/login.page";

export { expect };

type MyFixtures = {
  catalogPage: CatalogPage;
  browserErrors: void;
  loginPage: LoginPage;
};

export const test = base.extend<MyFixtures>({
  catalogPage: async ({ page }, use) => {
    console.log("catalogPage fixture started");
    const catalogPageObj = new CatalogPage(page);
    await use(catalogPageObj);
    console.log("catalogPage fixture ended");
  },

  loginPage: async ({ page }, use) => {
    console.log("loginPage fixture started");
    const loginPageObj = new LoginPage(page);
    await use(loginPageObj);
    console.log("loginPage fixture ended");
  },

  browserErrors: [
    async ({ page }, use) => {
      console.log("auto fixture started");
      const errors: string[] = [];
      page.on("pageerror", (error) => {
        errors.push(error.message);
      });
      await use();
      expect(errors, "Unexpected page JavaScript errors").toEqual([]);
      console.log("auto fixture ended");
    },
    { auto: true },
  ],
});

