import { test, expect } from "@playwright/test";

test.describe("Homepage", () => {
  test("renders the welcome heading", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Welcome to Reflex!" })).toBeVisible();
  });

  test("shows the counter with initial value 0", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#count")).toHaveText("0");
  });

  test("renders the todo input", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#todo-input")).toBeVisible();
  });
});
