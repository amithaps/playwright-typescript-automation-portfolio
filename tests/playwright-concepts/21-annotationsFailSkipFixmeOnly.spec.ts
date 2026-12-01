import { test, expect } from "@playwright/test";

test.fail("Failing test - 1", async () => {
  expect(false).toBeTruthy();
});

test.skip("Testing for an unfinished feature", () => {});

test.fixme("Fix faulty test", () => {
  console.log("This test will not be run");
});

// test.only("Test 1", () => {
//   console.log("test 11111");
// });
