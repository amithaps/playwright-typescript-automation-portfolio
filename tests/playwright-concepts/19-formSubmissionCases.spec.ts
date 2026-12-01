import { test, expect } from "@playwright/test";

test("Form is submitted with required fields", async ({ page }) => {
  await page.goto("");
  const url = page.url();
  const goToFeedbackForm = page.getByRole("link", { name: "Feedback" });
  const cookieBanner = page.locator("#cookie-banner");
  const fieldName = page.getByRole("textbox", { name: "name" });
  const fieldEmail = page.getByRole("textbox", { name: "email" });
  const fieldComment = page.getByRole("textbox", { name: "comment" });
  const tos = page.getByRole("checkbox", { name: "Terms of Service" });
  const submit = page.getByRole("button", { name: "Submit" });
  const inputName = "Jack";
  const inputEmail = "jack@email.com";
  const inputComment = "How goes the day?";
  let formSubmitted = false;
  page.on("dialog", async (dialog) => {
    await dialog.accept();
    formSubmitted = true;
  });
  await page
    .context()
    .addCookies([{ url: url, name: "cookieConsent", value: "accepted" }]);
  await page.reload();
  await expect(cookieBanner).not.toBeVisible();

  await goToFeedbackForm.click();
  await expect(page).toHaveURL("FeedBackForm.html");
  await fieldName.fill(inputName);
  await fieldEmail.fill(inputEmail);
  await fieldComment.fill(inputComment);
  await tos.check();
  await submit.click();
  expect(formSubmitted).toBeTruthy();
});

test("Form is submitted with required fields - cleared upon submit", async ({
  page,
}) => {
  await page.goto("");
  const url = page.url();
  const goToFeedbackForm = page.getByRole("link", { name: "Feedback" });
  const cookieBanner = page.locator("#cookie-banner");
  const fieldName = page.getByRole("textbox", { name: "name" });
  const fieldEmail = page.getByRole("textbox", { name: "email" });
  const fieldComment = page.getByRole("textbox", { name: "comment" });
  const tos = page.getByRole("checkbox", { name: "Terms of Service" });
  const submit = page.getByRole("button", { name: "Submit" });
  const inputName = "Jack";
  const inputEmail = "jack@email.com";
  const inputComment = "How goes the day?";
  let formSubmitted = false;
  page.on("dialog", async (dialog) => {
    await dialog.accept();
    formSubmitted = true;
  });
  await page
    .context()
    .addCookies([{ url: url, name: "cookieConsent", value: "accepted" }]);
  await page.reload();
  await expect(cookieBanner).not.toBeVisible();

  await goToFeedbackForm.click();
  await expect(page).toHaveURL("FeedBackForm.html");
  await fieldName.fill(inputName);
  await fieldEmail.fill(inputEmail);
  await fieldComment.fill(inputComment);
  await tos.check();
  await submit.click();
  expect(formSubmitted).toBeTruthy();

  await expect(fieldName).toBeEmpty();
  await expect(fieldEmail).toBeEmpty();
  await expect(fieldComment).toBeEmpty();
  await expect(tos).not.toBeChecked();
});

test("Form submission fails without required fields", async ({ page }) => {
  await page.goto("");
  const url = page.url();
  const goToFeedbackForm = page.getByRole("link", { name: "Feedback" });
  const cookieBanner = page.locator("#cookie-banner");
  const fieldName = page.getByRole("textbox", { name: "name" });
  const fieldEmail = page.getByRole("textbox", { name: "email" });
  const fieldComment = page.getByRole("textbox", { name: "comment" });
  const tos = page.getByRole("checkbox", { name: "Terms of Service" });
  const submit = page.getByRole("button", { name: "Submit" });
  const inputName = "Jack";
  const inputEmail = "jack@email.com";
  let formSubmitted = false;
  page.on("dialog", async (dialog) => {
    await dialog.accept();
    formSubmitted = true;
  });
  await page
    .context()
    .addCookies([{ url: url, name: "cookieConsent", value: "accepted" }]);
  await page.reload();
  await expect(cookieBanner).not.toBeVisible();

  await goToFeedbackForm.click();
  await expect(page).toHaveURL("FeedBackForm.html");
  await fieldName.fill(inputName);
  await fieldEmail.fill(inputEmail);
  await tos.check();
  await submit.click();
  expect(formSubmitted).toBeFalsy();

  await expect(fieldName).not.toBeEmpty();
  await expect(fieldEmail).not.toBeEmpty();
  await expect(fieldComment).toBeEmpty();
  await expect(tos).toBeChecked();
});

test("Form is unsubmitted if user selects No to submit dialog", async ({
  page,
}) => {
  await page.goto("");
  const url = page.url();
  const goToFeedbackForm = page.getByRole("link", { name: "Feedback" });
  const cookieBanner = page.locator("#cookie-banner");
  const fieldName = page.getByRole("textbox", { name: "name" });
  const fieldEmail = page.getByRole("textbox", { name: "email" });
  const fieldComment = page.getByRole("textbox", { name: "comment" });
  const tos = page.getByRole("checkbox", { name: "Terms of Service" });
  const submit = page.getByRole("button", { name: "Submit" });
  const inputName = "Jack";
  const inputEmail = "jack@email.com";
  const inputComment = "How goes the day?";
  let formCancelled = false;
  page.on("dialog", async (dialog) => {
    await dialog.dismiss();
    formCancelled = true;
  });
  await page
    .context()
    .addCookies([{ url: url, name: "cookieConsent", value: "accepted" }]);
  await page.reload();
  await expect(cookieBanner).not.toBeVisible();

  await goToFeedbackForm.click();
  await expect(page).toHaveURL("FeedBackForm.html");
  await fieldName.fill(inputName);
  await fieldEmail.fill(inputEmail);
  await fieldComment.fill(inputComment);
  await tos.check();
  await submit.click();
  expect(formCancelled).toBeTruthy();

  await expect(fieldName).not.toBeEmpty();
  await expect(fieldEmail).not.toBeEmpty();
  await expect(fieldComment).not.toBeEmpty();
  await expect(tos).toBeChecked();
});

test("upon form completion clear button clears inputs", async ({ page }) => {
  await page.goto("");
  const url = page.url();
  const goToFeedbackForm = page.getByRole("link", { name: "Feedback" });
  const cookieBanner = page.locator("#cookie-banner");
  const fieldName = page.getByRole("textbox", { name: "name" });
  const fieldEmail = page.getByRole("textbox", { name: "email" });
  const fieldComment = page.getByRole("textbox", { name: "comment" });
  const tos = page.getByRole("checkbox", { name: "Terms of Service" });
  const clearProgress = page.getByRole("button", { name: "Clear Progress" });
  const inputName = "Jack";
  const inputEmail = "jack@email.com";
  const inputComment = "How goes the day?";
  let formcanceled = false;
  page.on("dialog", async (dialog) => {
    await dialog.accept();
    formcanceled = true;
  });
  await page
    .context()
    .addCookies([{ url: url, name: "cookieConsent", value: "accepted" }]);
  await page.reload();
  await expect(cookieBanner).not.toBeVisible();

  await goToFeedbackForm.click();
  await expect(page).toHaveURL("FeedBackForm.html");
  await fieldName.fill(inputName);
  await fieldEmail.fill(inputEmail);
  await fieldComment.fill(inputComment);
  await tos.check();
  await clearProgress.click();
  expect(formcanceled).toBeTruthy();

  await expect(fieldName).toBeEmpty();
  await expect(fieldEmail).toBeEmpty();
  await expect(fieldComment).toBeEmpty();
  await expect(tos).not.toBeChecked();
});

test("upon form completion clear button clears inputs and memory", async ({
  page,
}) => {
  await page.goto("");
  const url = page.url();
  const goToFeedbackForm = page.getByRole("link", { name: "Feedback" });
  const cookieBanner = page.locator("#cookie-banner");
  const fieldName = page.getByRole("textbox", { name: "name" });
  const fieldEmail = page.getByRole("textbox", { name: "email" });
  const fieldComment = page.getByRole("textbox", { name: "comment" });
  const tos = page.getByRole("checkbox", { name: "Terms of Service" });
  const saveProgress = page.getByRole("button", { name: "Save Progress" });
  const clearProgress = page.getByRole("button", { name: "Clear Progress" });
  const inputName = "Jack";
  const inputEmail = "jack@email.com";
  const inputComment = "How goes the day?";
  let formcanceled = false;
  page.on("dialog", async (dialog) => {
    await dialog.accept();
    formcanceled = true;
  });
  await page
    .context()
    .addCookies([{ url: url, name: "cookieConsent", value: "accepted" }]);
  await page.reload();
  await expect(cookieBanner).not.toBeVisible();

  await goToFeedbackForm.click();
  await expect(page).toHaveURL("FeedBackForm.html");
  await fieldName.fill(inputName);
  await fieldEmail.fill(inputEmail);
  await fieldComment.fill(inputComment);
  await tos.check();
  await saveProgress.click();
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

  await clearProgress.click();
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
  const url = page.url();
  const goToFeedbackForm = page.getByRole("link", { name: "Feedback" });
  const cookieBanner = page.locator("#cookie-banner");
  const fieldName = page.getByRole("textbox", { name: "name" });
  const fieldEmail = page.getByRole("textbox", { name: "email" });
  const fieldComment = page.getByRole("textbox", { name: "comment" });
  const tos = page.getByRole("checkbox", { name: "Terms of Service" });
  const clearProgress = page.getByRole("button", { name: "Clear Progress" });
  const inputName = "Jack";
  const inputEmail = "jack@email.com";
  const inputComment = "How goes the day?";
  let formDismiss = false;
  page.on("dialog", async (dialog) => {
    await dialog.dismiss();
    formDismiss = true;
  });
  await page
    .context()
    .addCookies([{ url: url, name: "cookieConsent", value: "accepted" }]);
  await page.reload();
  await expect(cookieBanner).not.toBeVisible();

  await goToFeedbackForm.click();
  await expect(page).toHaveURL("FeedBackForm.html");
  await fieldName.fill(inputName);
  await fieldEmail.fill(inputEmail);
  await fieldComment.fill(inputComment);
  await tos.check();
  await clearProgress.click();
  expect(formDismiss).toBeTruthy();

  await expect(fieldName).not.toBeEmpty();
  await expect(fieldEmail).not.toBeEmpty();
  await expect(fieldComment).not.toBeEmpty();
  await expect(tos).toBeChecked();
});
