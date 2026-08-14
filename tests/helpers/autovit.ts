import { expect, type Locator, type Page } from "@playwright/test";

export const SITE = {
  base: "https://www.autovit.ro",
  browseByBrand: (brand: string) => `/autoturisme/${brand}/`,
  listingLinkPattern: /\/autoturisme\/anunt\//,
};

export const listingLink = (page: Page): Locator =>
  page.locator(`a[href*="/autoturisme/anunt/"]`).first();

export const listingLinks = (page: Page): Locator =>
  page.locator(`a[href*="/autoturisme/anunt/"]`);

export async function gotoAutovit(page: Page, path = "/ro") {
  await page.goto(path, { waitUntil: "domcontentloaded", timeout: 45_000 });
  await dismissConsent(page);
}

export async function dismissConsent(page: Page) {
  await page.waitForSelector("#onetrust-consent-sdk", { state: "attached", timeout: 6_000 }).catch(() => {});

  const accept = page.locator("#onetrust-accept-btn-handler");
  if (await accept.isVisible({ timeout: 3000 }).catch(() => false)) {
    await accept.click({ force: true }).catch(() => {});
  }
  for (const label of ["Acceptă toate", "Accept all", "Sunt de acord", "OK"]) {
    const button = page.getByRole("button", { name: label, exact: true });
    if (await button.isVisible({ timeout: 500 }).catch(() => false)) {
      await button.click({ force: true }).catch(() => {});
      break;
    }
  }

  await page
    .locator("#onetrust-consent-sdk")
    .evaluate((el) => el.remove())
    .catch(() => {});
}

export async function expectListingsVisible(page: Page, min = 5) {
  await expect(listingLink(page)).toBeAttached({ timeout: 20_000 });
  await expect
    .poll(async () => listingLinks(page).count(), { timeout: 20_000 })
    .toBeGreaterThanOrEqual(min);
}

export const cardLocator = (page: Page): Locator =>
  page.locator(`a[href*="/autoturisme/anunt/"] >> xpath=ancestor::article[1]`);

export async function cardTexts(page: Page): Promise<string[]> {
  return cardLocator(page).evaluateAll((cards) =>
    cards.map((c) => (c as HTMLElement).innerText),
  );
}

export async function cardYears(page: Page): Promise<number[]> {
  const texts = await cardTexts(page);
  return texts
    .map((t) => t.match(/\b20\d{2}\b/))
    .filter((m): m is RegExpMatchArray => Boolean(m))
    .map((m) => Number(m[0]));
}

export async function cardKms(page: Page): Promise<number[]> {
  const texts = await cardTexts(page);
  return texts
    .map((t) => t.match(/([\d][\d\s.]*)\s*km/i))
    .filter((m): m is RegExpMatchArray => Boolean(m))
    .map((m) => Number(m[1].replace(/[\s.]/g, "")));
}

export async function searchForModel(page: Page, model: string) {
  const input = page.getByLabel("Căutare");
  await input.fill(model);
  await input.press("Enter");
  await page.waitForURL(/\/q-/, { timeout: 20_000 });
}
