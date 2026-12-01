import { test, expect } from "@playwright/test";

test("save and clear data by dismissing dialog", async ({ page }) => {
  page.on("dialog", async (dialog) => {
    if (dialog.message().includes("clear the form")) {
      // OR   expect(dialog.message()).toContain('clear the form');
      await dialog.dismiss();
      return;
    }
    await dialog.accept();
  });
  await page.goto("FeedBackForm.html");
  const aName = "Mike";
  const anEmail = "m@email.com";

  const userName = page.getByRole("textbox", { name: "name" });
  const userEmail = page.getByRole("textbox", { name: "email" });
  const saveProgress = page.getByRole("button", { name: "Save Progress" });
  const clearProgress = page.getByRole("button", { name: "Clear Progress" });

  await userName.fill(aName);
  await userEmail.fill(anEmail);
  await saveProgress.click();
  await page.reload();
  await expect(userName).toHaveValue(aName);
  await expect(userEmail).toHaveValue(anEmail);
  await clearProgress.click();
  await page.reload();
  await expect(userName).toHaveValue(aName);
  await expect(userEmail).toHaveValue(anEmail);
});

test("save and clear data by accepting dialog", async ({ page }) => {
  page.on("dialog", async (dialog) => {
    await dialog.accept();
  });
  await page.goto("FeedBackForm.html");
  const aName = "Mike";
  const anEmail = "m@email.com";

  const userName = page.getByRole("textbox", { name: "name" });
  const userEmail = page.getByRole("textbox", { name: "email" });
  const saveProgress = page.getByRole("button", { name: "Save Progress" });
  const clearProgress = page.getByRole("button", { name: "Clear Progress" });

  await userName.fill(aName);
  await userEmail.fill(anEmail);
  await saveProgress.click();
  await page.reload();
  await expect(userName).toHaveValue(aName);
  await expect(userEmail).toHaveValue(anEmail);
  await clearProgress.click();
  await page.reload();
  await expect(userName).toBeEmpty();
  await expect(userEmail).toBeEmpty();
});
