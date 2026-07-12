import { test, expect, Page } from "@playwright/test";

test.beforeEach("Setup", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
});

test.afterEach("TearDown", async ({ page }) => {
  //clear cookies/data
  await page.context().clearCookies();
  await page.evaluate(() => localStorage.clear());
});

//Fonction pour remplir les informations de connexion et cliquer sur le bouton login
let connexion = async (page: Page, username: string, password: string) => {
  await page.locator("#user-name").fill(username);
  await page.locator("#password").fill(password);
  await page.locator("#login-button").click();
};

//test pour un jeu de donnees valide
test(
  "Login test",
  { tag: ["@Regression", "@Smoke", "@Valide"] },
  async ({ page }) => {
    await connexion(page, "standard_user", "secret_sauce");
  },
);

//test pour un jeu de donnes invalide
test(
  "Parcours invalide",
  { tag: ["@Regression", "@Invalide"] },
  async ({ page }) => {
    await connexion(page, "Mouad", "secret_sauce");
    await expect(page.locator("[data-test='error']")).toHaveText(
      "Epic sadface: Username and password do not match any user in this service",
    );
  },
);
