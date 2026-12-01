import { test, expect, Page } from "@playwright/test";

const inputName = "Jack";
const inputEmail = "jack@email.com";
const inputComment = "How goes the day?";

test("Form is submitted with required fields", async ({ page }) => {
  await page.goto("");
  let formSubmitted = false;

  page.on("dialog", async (dialog) => {
    await dialog.accept();
    formSubmitted = true;
  });
  await addCookies(page);
  await expect(cookieBanner(page)).not.toBeVisible();
  await clickGoToFeedback(page);
  await expect(page).toHaveURL("FeedBackForm.html");
  await completeFields(page);
  await clickButton(page, "Submit");
  expect(formSubmitted).toBeTruthy();
});

test("Form is submitted with required fields - cleared upon submit", async ({
  page,
}) => {
  await page.goto("");
  let formSubmitted = false;

  page.on("dialog", async (dialog) => {
    await dialog.accept();
    formSubmitted = true;
  });
  await addCookies(page);
  await expect(cookieBanner(page)).not.toBeVisible();
  await clickGoToFeedback(page);
  await expect(page).toHaveURL("FeedBackForm.html");
  await completeFields(page);
  await clickButton(page, "Submit");
  expect(formSubmitted).toBeTruthy();
  await checkIfItemsEmpty(page);
});

test("Form submission fails without required fields", async ({ page }) => {
  await page.goto("");
  let formSubmitted = false;

  page.on("dialog", async (dialog) => {
    await dialog.accept();
    formSubmitted = true;
  });
  await addCookies(page);
  await expect(cookieBanner(page)).not.toBeVisible();
  await clickGoToFeedback(page);
  await expect(page).toHaveURL("FeedBackForm.html");
  await completeFields(page);
  await page.getByLabel("name").clear();
  await clickButton(page, "Submit");
  expect(formSubmitted).toBeFalsy();
});

test("Form is unsubmitted if user selects No to submit dialog", async ({
  page,
}) => {
  await page.goto("");
  let formCancelled = false;

  page.on("dialog", async (dialog) => {
    await dialog.dismiss();
    formCancelled = true;
  });
  await addCookies(page);
  await expect(cookieBanner(page)).not.toBeVisible();
  await clickGoToFeedback(page);
  await expect(page).toHaveURL("FeedBackForm.html");
  await completeFields(page);
  await clickButton(page, "Submit");
  expect(formCancelled).toBeTruthy();
  await checkIfItemsNotEmpty(page);
});

test("upon form completion clear button clears inputs", async ({ page }) => {
  await page.goto("");
  let formcanceled = false;

  page.on("dialog", async (dialog) => {
    await dialog.accept();
    formcanceled = true;
  });
  await addCookies(page);
  await expect(cookieBanner(page)).not.toBeVisible();
  await clickGoToFeedback(page);
  await expect(page).toHaveURL("FeedBackForm.html");
  await completeFields(page);
  await clickButton(page, "Clear");
  expect(formcanceled).toBeTruthy();
  await checkIfItemsEmpty(page);
});

test("upon form completion clear button clears inputs and memory", async ({
  page,
}) => {
  await page.goto("");
  let formcanceled = false;

  page.on("dialog", async (dialog) => {
    await dialog.accept();
    formcanceled = true;
  });
  await addCookies(page);
  await expect(cookieBanner(page)).not.toBeVisible();
  await clickGoToFeedback(page);
  await expect(page).toHaveURL("FeedBackForm.html");
  await completeFields(page);
  await clickButton(page, "Save");
  let savedValues = await page.evaluate(() => {
    return {
      name: localStorage.getItem("name"),
      email: localStorage.getItem("email"),
      comment: localStorage.getItem("comment"),
      tos: localStorage.getItem("tos"),
    };
  });
  expect(savedValues).toEqual({
    name: inputName,
    email: inputEmail,
    comment: inputComment,
    tos: "true",
  });
  await clickButton(page, "Clear");
  expect(formcanceled).toBeTruthy();
  savedValues = await page.evaluate(() => {
    return {
      name: localStorage.getItem("name"),
      email: localStorage.getItem("email"),
      comment: localStorage.getItem("comment"),
      tos: localStorage.getItem("tos"),
    };
  });
  expect(savedValues).toEqual({
    name: null,
    email: null,
    comment: null,
    tos: null,
  });
});

test("upon form completion clear button does not clear inputs if dialog rejected", async ({
  page,
}) => {
  await page.goto("");
  let formDismiss = false;

  page.on("dialog", async (dialog) => {
    await dialog.dismiss();
    formDismiss = true;
  });
  await addCookies(page);
  await expect(cookieBanner(page)).not.toBeVisible();
  await clickGoToFeedback(page);
  await expect(page).toHaveURL("FeedBackForm.html");
  await completeFields(page);
  await clickButton(page, "Clear");
  expect(formDismiss).toBeTruthy();
  await checkIfItemsNotEmpty(page);
});

async function completeFields(page: Page) {
  const fieldName = page.getByRole("textbox", { name: "name" });
  const fieldEmail = page.getByRole("textbox", { name: "email" });
  const fieldComment = page.getByRole("textbox", { name: "comment" });
  const tos = page.getByRole("checkbox", { name: "Terms of Service" });
  await fieldName.fill(inputName);
  await fieldEmail.fill(inputEmail);
  await fieldComment.fill(inputComment);
  await tos.check();
}

async function checkIfItemsNotEmpty(page: Page) {
  const fieldName = page.getByRole("textbox", { name: "name" });
  const fieldEmail = page.getByRole("textbox", { name: "email" });
  const fieldComment = page.getByRole("textbox", { name: "comment" });
  const tos = page.getByRole("checkbox", { name: "Terms of Service" });
  await expect(fieldName).toHaveValue(inputName);
  await expect(fieldEmail).toHaveValue(inputEmail);
  await expect(fieldComment).toHaveValue(inputComment);
  await expect(tos).toBeChecked();
}

async function checkIfItemsEmpty(page: Page) {
  const fieldName = page.getByRole("textbox", { name: "name" });
  const fieldEmail = page.getByRole("textbox", { name: "email" });
  const fieldComment = page.getByRole("textbox", { name: "comment" });
  const tos = page.getByRole("checkbox", { name: "Terms of Service" });
  await expect(fieldName).toBeEmpty();
  await expect(fieldEmail).toBeEmpty();
  await expect(fieldComment).toBeEmpty();
  await expect(tos).not.toBeChecked();
}

async function clickButton(
  page: Page,
  buttonName: "Submit" | "Save" | "Clear",
) {
  await page.getByRole("button", { name: buttonName }).click();
}

async function clickGoToFeedback(page: Page) {
  await page.getByRole("link", { name: "Feedback" }).click();
}

function cookieBanner(page: Page) {
  return page.locator("#cookie-banner");
}

async function addCookies(page: Page) {
  const url = page.url();
  await page
    .context()
    .addCookies([{ url: url, name: "cookieConsent", value: "accepted" }]);
  await page.reload();
}
