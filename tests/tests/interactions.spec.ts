import { test, expect } from "@playwright/test";

test.describe("Counter", () => {
  test("increments, decrements, and resets", async ({ page }) => {
    await page.goto("/");
    const count = page.locator("#count");

    await expect(count).toHaveText("0");

    await page.locator("#increment").click();
    await expect(count).toHaveText("1");

    await page.locator("#increment").click();
    await expect(count).toHaveText("2");

    await page.locator("#decrement").click();
    await expect(count).toHaveText("1");

    await page.locator("#reset").click();
    await expect(count).toHaveText("0");
  });
});

test.describe("Todo list", () => {
  test("adds a todo and shows it in the list", async ({ page }) => {
    await page.goto("/");
    const input = page.locator("#todo-input");

    await input.fill("Write playwright tests");
    await page.locator("#add-todo").click();

    await expect(page.getByText("Write playwright tests")).toBeVisible();
    await expect(input).toHaveValue("");
  });

  test("adds multiple todos", async ({ page }) => {
    await page.goto("/");
    const input = page.locator("#todo-input");

    for (const todo of ["buy milk", "walk dog", "read a book"]) {
      await input.fill(todo);
      await page.locator("#add-todo").click();
      await expect(page.getByText(todo)).toBeVisible();
    }
  });
});
