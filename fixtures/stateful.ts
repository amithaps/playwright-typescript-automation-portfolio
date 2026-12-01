import { test as base, expect } from "./base";
import { loadEnvFile } from "node:process";
import { LoginPage } from "../pages/login.page";
import { mkdir } from "node:fs/promises";

type WorkerAccountFixture = {
  email: string;
  password: string;
};

type StatefulWorkerFixtures = {
  workerAccount: WorkerAccountFixture;
  workerAuth: string;
};

export const statefulTest = base.extend<{}, StatefulWorkerFixtures>({
  workerAccount: [
    async ({}, use, workerInfo) => {
      const slot = workerInfo.parallelIndex;
      loadEnvFile();
      const email = process.env[`TOOLSHOP_WORKER_${slot}_EMAIL`];
      const password = process.env[`TOOLSHOP_WORKER_${slot}_PASSWORD`];
      if (!email || !password) {
        throw new Error(
          `Set TOOLSHOP_WORKER_${slot}_EMAIL and TOOLSHOP_WORKER_${slot}_PASSWORD for the worker fixture`,
        );
      }
      console.log(`the selected worker slot is ${slot}`);
      console.log(`the email corresponding to worker slot is ${email}`);
      await use({ email, password });
    },
    { scope: "worker" },
  ],
  workerAuth: [
    async ({ browser, workerAccount }, use, workerInfo) => {
      const authFile = `playwright/.auth/${workerInfo.parallelIndex}.json`;
      const browserContext = await browser.newContext();
      try {
        const authPage = await browserContext.newPage();
        const loginPage = new LoginPage(authPage);
        await loginPage.open();
        await loginPage.signIn(workerAccount.email, workerAccount.password);
        await expect(authPage).toHaveURL(/account/);
        await expect(
          authPage.getByRole("heading", { name: "My account" }),
        ).toBeVisible();
        await mkdir("playwright/.auth", { recursive: true });
        await browserContext.storageState({ path: authFile });
      } finally {
        await browserContext.close();
      }
      await use(authFile);
    },
    { scope: "worker", timeout: 30_000 },
  ],
  storageState: async ({ workerAuth }, use) => {
    await use(workerAuth);
  },
});
