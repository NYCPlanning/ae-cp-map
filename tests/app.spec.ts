import { test, expect } from "@playwright/test";

test("renders the main page", async ({ page }) => {
  await page.goto("http://localhost:5173/");

  await expect(page.getByRole("banner")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Capital Planning Data" }),
  ).toBeVisible();
});
