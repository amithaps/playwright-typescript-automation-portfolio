import { test, expect, Request } from "@playwright/test";

test.use({
  baseURL: "",
});

test("monitor requests on a page", async ({ page }) => {
  page.on("request", getpageRequests);

  const pageRequestsSet: Request[] = [];

  function getpageRequests(request: Request) {
    pageRequestsSet.push(request);
  }

  await page.goto(
    "https://cloud.google.com/discover/what-is-prompt-engineering",
  );
  pageRequestsSet.forEach((request) => {
    console.log(`${request.resourceType()}: ${request.url()}`);
  });
});

test("Check for failed requests", async ({ page }) => {
  const failedRequests: string[] = [];

  function collectFailedRequests(request: Request) {
    failedRequests.push(
      `URL: ${request.url()}, FAILURE: ${request.failure()?.errorText}`,
    );
  }

  page.on("requestfailed", collectFailedRequests);

  await page.goto("http://localhost:5000/Events.html");
  const requestButton = page.getByRole("button", {
    name: "Call wrong server",
  });
  await requestButton.click();
  await page.waitForTimeout(500);

  expect
    .soft(failedRequests, "There should be no failed requests")
    .toHaveLength(1);
});
