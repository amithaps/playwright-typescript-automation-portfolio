import { test, expect } from "@playwright/test";

test.use({
  storageState: {
    cookies: [],
    origins: [
      {
        origin: "http://localhost:5000/",
        localStorage: [
          {
            name: "name",
            value: "Alex",
          },
          {
            name: "email",
            value: "a@email.com",
          },
          { name: "tos", value: "true" },
        ],
      },
    ],
  },
});

test("storage - load from config", async ({ page }) => {
  await page.goto("FeedBackForm.html");
  const nameTextBox = page.getByRole("textbox", { name: "name" });
  const emailTextBox = page.getByRole("textbox", { name: "Email (required):" });
  const tosCheckBox = page.getByRole("checkbox", {
    name: "Terms of service",
  });

  await expect(nameTextBox).toHaveValue("Alex");
  await expect(emailTextBox).toHaveValue("a@email.com");
  await expect(tosCheckBox).toBeChecked();
});
