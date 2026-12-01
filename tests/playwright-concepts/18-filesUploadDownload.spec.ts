import { test, expect } from "@playwright/test";
import { join } from "path";
import { existsSync } from "node:fs";

test("Upload files from local", async ({ page }) => {
  await page.goto("Files.html");
  // input type='file' element is to be used
  const uploadFile = page.locator("#fileInput");
  const fileName1 = "testcomplete tool.pdf";
  const fileName2 = "Nice to Have skills matrix.docx";
  const fileName3 =
    "LEARN-CYPRESS-API-TESTING-WITH-TYPESCRIPT-IN-SIMPLE-WAYS-TO-DELIVER-ENTERPRISE-G.txt";
  const fileItem = page.locator("#fileListContainer");

  await uploadFile.setInputFiles([
    join(__dirname, "..", "..", "data", fileName1),
    join(__dirname, "..", "..", "data", fileName2),
    join(__dirname, "..", "..", "data", fileName3),
  ]);

  await expect(fileItem).toContainText(fileName1);
  await expect(fileItem).toContainText(fileName2);
  await expect(fileItem).toContainText(fileName3);
});

test("Create and Upload files", async ({ page }) => {
  await page.goto("Files.html");
  // input type='file' element is to be used
  const uploadFile = page.locator("#fileInput");
  const fileName1 = "file1.pdf";
  const fileName2 = "file2.docx";
  const fileName3 = "file3.txt";
  const fileItem = page.locator("#fileListContainer");

  await uploadFile.setInputFiles([
    {
      name: fileName1,
      mimeType: "application/pdf",
      buffer: Buffer.from("Test content for PDF file"),
    },
    {
      name: fileName2,
      mimeType:
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      buffer: Buffer.from("Test content for Word file"),
    },
    {
      name: fileName3,
      mimeType: "text/plain",
      buffer: Buffer.from("Test content for Text file"),
    },
  ]);

  await expect(fileItem).toContainText(fileName1);
  await expect(fileItem).toContainText(fileName2);
  await expect(fileItem).toContainText(fileName3);
});

test("download", async ({ page }) => {
  await page.goto("Files.html");
  const downloadButton = page.getByRole("button", { name: "Download" });
  const dirPath = join(__dirname, "..", "..", "test-results");
  const downloadPromise = page.waitForEvent("download");
  await downloadButton.click();
  const download = await downloadPromise;
  const filePath = join(dirPath, download.suggestedFilename());
  await download.saveAs(filePath);
  expect(download.suggestedFilename()).toBe("sample-document.pdf");
  expect(existsSync(filePath)).toBe(true);
});
