import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test("navigates to the about page and back", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "About this app" }).click();

    await expect(page.getByRole("heading", { name: "About" })).toBeVisible();

    await page.getByRole("link", { name: "Back home" }).click();
    await expect(page.getByRole("heading", { name: "Welcome to Reflex!" })).toBeVisible();
  });

  test("visits the about page directly", async ({ page }) => {
    await page.goto("/about");
    await expect(page.getByText("This demo app is driven by Playwright end-to-end tests.")).toBeVisible();
  });
});
