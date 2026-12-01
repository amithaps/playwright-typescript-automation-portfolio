import { test, expect } from "@playwright/test";

test("Storage vis evaluate - configure inside the test", async ({ page }) => {
  await page.goto("FeedBackForm.html");
  const nameTextBox = page.getByRole("textbox", { name: "name" });
  const emailTextBox = page.getByRole("textbox", { name: "Email (required):" });
  const tosCheckBox = page.getByRole("checkbox", {
    name: "Terms of service",
  });

  await page.evaluate(() => {
    localStorage.setItem("name", "Alex");
    localStorage.setItem("email", "alex@email.com");
    localStorage.setItem("tos", "true");
  });

  await page.reload();

  await expect(nameTextBox).toHaveValue("Alex");
  await expect(emailTextBox).toHaveValue("alex@email.com");
  await expect(tosCheckBox).toBeChecked();
});
