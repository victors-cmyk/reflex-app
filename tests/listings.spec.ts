import { test, expect } from "@playwright/test";
import { gotoAutovit, listingLink, listingLinks } from "./helpers/autovit";

test.describe("Listing detail", () => {
  test("opens a listing and shows its offer title", async ({ page }) => {
    await gotoAutovit(page, "/autoturisme/dacia/");

    const first = listingLink(page);
    await expect(first).toBeAttached({ timeout: 20_000 });
    const expectedTitle = (await first.getAttribute("aria-label")) ?? null;
    const href = await first.getAttribute("href");

    await first.click();
    await page.waitForURL(/\/autoturisme\/anunt\//);

    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toBeVisible();
    await expect(h1).not.toBeEmpty();

    if (expectedTitle) {
      const slug = (href ?? "").split("/").pop()?.toLowerCase() ?? "";
      await expect(h1.textContent()).resolves.toContain(expectedTitle.split(" ")[0]);
      expect(slug.length).toBeGreaterThan(0);
    }
  });

  test("listing links point to detail pages", async ({ page }) => {
    await gotoAutovit(page, "/autoturisme/bmw/");

    await expect(listingLink(page)).toBeVisible();
    const hrefs = await listingLinks(page).evaluateAll((anchors) =>
      anchors.map((a) => a.getAttribute("href") ?? ""),
    );

    expect(hrefs.length).toBeGreaterThanOrEqual(5);
    expect(new Set(hrefs).size).toBeGreaterThanOrEqual(5);
    for (const href of hrefs) {
      expect(href).toMatch(/\/autoturisme\/anunt\//);
    }
  });
});
