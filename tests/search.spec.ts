import { test, expect } from "@playwright/test";
import { gotoAutovit, listingLink, expectListingsVisible } from "./helpers/autovit";

test.describe("Search", () => {
  test("searches a car model and shows results", async ({ page }) => {
    await gotoAutovit(page, "/anunturi/?q=Dacia%20Logan");

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expectListingsVisible(page, 3);
  });

  test("search results link to listing detail pages", async ({ page }) => {
    await gotoAutovit(page, "/anunturi/?q=Volkswagen%20Golf");

    const first = listingLink(page);
    await expect(first).toBeVisible();
    await expect(first).toHaveAttribute("href", /\/autoturisme\/anunt\//);
  });
});

test.describe("Browse", () => {
  test("browses the Autoturisme category from the nav", async ({ page }) => {
    await gotoAutovit(page);

    await page.getByRole("link", { name: /Autoturisme/ }).first().click();
    await page.waitForLoadState("domcontentloaded");

    await expect(page).toHaveTitle(/Autovit/i);
    await expect(listingLink(page)).toBeVisible();
  });

  test("browses listings for a brand", async ({ page }) => {
    await gotoAutovit(page, "/autoturisme/dacia/");

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expectListingsVisible(page);
  });
});
