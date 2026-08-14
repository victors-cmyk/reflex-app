import { test, expect } from "@playwright/test";
import { gotoAutovit } from "./helpers/autovit";

test.describe("Homepage", () => {
  test("loads with the Autovit brand and title", async ({ page }) => {
    await gotoAutovit(page);
    await expect(page).toHaveTitle(/Autovit/i);
    await expect(page.getByRole("link", { name: "Autovit" }).first()).toBeVisible();
  });

  test("shows the main navigation categories", async ({ page }) => {
    await gotoAutovit(page);
    for (const name of ["Autoturisme", "Piese", "Camioane"]) {
      await expect(page.getByRole("link", { name: new RegExp(name) }).first()).toBeVisible();
    }
  });

  test("exposes a search input for the Autoturisme category", async ({ page }) => {
    await gotoAutovit(page);
    await expect(page.locator('input[name="q"]').first()).toBeAttached();
  });
});
