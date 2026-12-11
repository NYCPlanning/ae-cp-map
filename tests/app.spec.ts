import { test, expect } from "@playwright/test";

test("Capital Planning Data Panel shows by default on desktop", async ({
  page,
}) => {
  // Explicitly set viewport size to desktop so accordion expands by default
  await page.setViewportSize({ width: 1280, height: 720 });

  await page.goto("http://localhost:5173/");
  await expect(
    page.getByRole("button", { name: "Capital Planning Data" }),
  ).toHaveAttribute("aria-expanded", "true");
});
