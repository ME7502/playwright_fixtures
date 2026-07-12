import { test, expect } from "@playwright/test";

test.beforeEach("Setup", async ({ page }) => {
  //Login
  await page.goto("https://www.saucedemo.com/");
  await page.locator("#user-name").fill("standard_user");
  await page.locator("#password").fill("secret_sauce");
  await page.locator("#login-button").click();
  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
});

test("Parcours rajout produit", { tag: "@Regression" }, async ({ page }) => {
  //Add product
  await page.locator("#add-to-cart-sauce-labs-backpack").click();
  await expect(
    page.locator("[data-test='remove-sauce-labs-backpack']"),
  ).toBeVisible();
  await expect(page.locator("[data-test='shopping-cart-badge']")).toHaveText(
    "1",
  );
  await page.locator("[data-test='shopping-cart-link']").click();
  await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");

  // await expect(page.locator("[data-test='inventory-item']")).toBeVisible();
  // await expect(page.locator("[data-test='item-quantity']")).toHaveTe();
  // await expect(page.locator("[data-test='inventory-item']")).toBeVisible();
});
