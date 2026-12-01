import { test, expect } from "@playwright/test";

test("Click actions", async ({ page }) => {
  await page.goto("FeedBackForm.html");

  const submitButton = page.getByRole("button", {
    name: "Submit",
  });
  await submitButton.click();
});

test("Click actions with options", async ({ page }) => {
  await page.goto("FeedBackForm.html");

  const submitButton = page.getByRole("button", {
    name: "Submit",
  });
  await submitButton.click({
    button: "right",
    position: {
      x: 10,
      y: 10,
    },
  });
});

test("Click actions - with key down", async ({ page }) => {
  await page.goto("FeedBackForm.html");

  const areasForImprovementLb = page.getByRole("listbox", {
    name: "Areas for Improvement",
  });
  const contentOption = areasForImprovementLb.getByRole("option", {
    name: "Content",
  });
  const PresentationOption = areasForImprovementLb.getByRole("option", {
    name: "Presentation",
  });

  await expect(areasForImprovementLb).toHaveValues([]);
  await contentOption.click();
  await expect(areasForImprovementLb).toHaveValue("content");
  await PresentationOption.click({
    modifiers: ["Control"],
  });
  await expect(areasForImprovementLb).toHaveValues(["content", "presentation"]);
});
