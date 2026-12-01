import { test } from "@playwright/test";

test.use({
  baseURL: "",
  geolocation: {
    latitude: 53.5272,
    longitude: -113.4927,
  },
  permissions: ["geolocation"],
});

test("Observe location", async ({ page }) => {
  await page.goto("https://www.openstreetmap.org/");

  await page.getByRole("button", { name: "Show My Location" }).click();
});
