import { test } from "@playwright/test";

// npx playwright test --grep "@smoke"
test(
  "Login",
  {
    tag: ["@Smoke", "@SIT"],
  },
  () => {
    console.log("Login test ...");
  },
);

test(
  "Payment",
  {
    tag: ["@SIT", "@UAT"],
  },
  () => {
    console.log("Just a test ...");
  },
);

test("Fields are completed", () => {});

test.describe(
  "Errors while saving data",
  {
    tag: "@Smoke",
  },
  () => {
    test("Network error", () => {});
    test("Invalid data", () => {});
    test("Unknown error", () => {});
  },
);
