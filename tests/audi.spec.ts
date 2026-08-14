import { test, expect } from "@playwright/test";
import {
  gotoAutovit,
  listingLink,
  expectListingsVisible,
  searchForModel,
  cardYears,
  cardKms,
} from "./helpers/autovit";

test.describe("Audi A6 search journey", () => {
  test("searches for a car model and shows Audi A6 results", async ({ page }) => {
    await gotoAutovit(page, "/anunturi/");
    await searchForModel(page, "Audi A6");

    await expectListingsVisible(page, 3);
    const labels = await page
      .locator(`a[href*="/autoturisme/anunt/"]`)
      .evaluateAll((as) => as.map((a) => a.getAttribute("aria-label") || "").filter(Boolean));

    const audiCount = labels.filter((l) => /audi/i.test(l)).length;
    expect(audiCount).toBeGreaterThanOrEqual(2);
  });

  test("filters results by year after 2023", async ({ page }) => {
    await gotoAutovit(page, "/anunturi/?q=audi+a6");

    const yearFrom = page.getByPlaceholder("Anul de la");
    await yearFrom.click();
    await yearFrom.fill("2024");
    await yearFrom.press("Enter");
    await page.waitForURL(/de-la-2024/, { timeout: 20_000 });

    await expect(page.getByPlaceholder("Anul de la")).toHaveValue("2024");
    await expectListingsVisible(page, 1);

    const years = await cardYears(page);
    expect(years.length).toBeGreaterThan(0);
    for (const year of years) {
      expect(year).toBeGreaterThanOrEqual(2024);
    }
  });

  test("filters results by mileage under 50,000 km", async ({ page }) => {
    await gotoAutovit(page, "/anunturi/?q=audi+a6");

    const kmTo = page.getByPlaceholder("Km până la");
    await kmTo.click();
    await kmTo.fill("50000");
    await kmTo.press("Enter");
    await page.waitForURL(/mileage/, { timeout: 20_000 });

    await expectListingsVisible(page, 1);
    const kms = await cardKms(page);
    expect(kms.length).toBeGreaterThan(0);
    for (const km of kms) {
      expect(km).toBeLessThanOrEqual(50_000);
    }
  });

  test("opens a car detail page from the results", async ({ page }) => {
    await gotoAutovit(page, "/anunturi/?q=audi+a6");
    await expectListingsVisible(page, 3);

    await listingLink(page).click();
    await page.waitForURL(/\/autoturisme\/anunt\//, { timeout: 20_000 });

    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toBeVisible();
    await expect(h1).not.toBeEmpty();
  });
});
