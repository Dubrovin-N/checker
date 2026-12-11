import { expect, test } from "@playwright/test";

test("test", async ({ page }) => {
  await page.goto(
    "https://outletbenetton.com/en-de/products/dolcevita-in-misto-cotone-leggero-benetton-uomo-blu-scuro-10cvu2519-016",
  );

  const priceLocator = page.locator('.current[class*="price-item"]').first();

  const rawText = await priceLocator.innerText();

  const price = parseFloat(rawText.replace("€", "").replace(",", ".").trim());

  console.log(`Current price: €${price}`);

  expect(price, `Price drop €${price}! Time to buy!`).toBeGreaterThanOrEqual(
    27.95,
  );
});
