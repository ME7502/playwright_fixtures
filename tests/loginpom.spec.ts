import { test, expect } from "@playwright/test";
import { loginpomrole } from "../pages/loginpomrole.page";

//Creer une instance de la classe loginpom
let lp: loginpomrole;

//Hooks
test.beforeEach("Setup", async ({ page }) => {
  lp = new loginpomrole(page);
  await page.goto("https://www.saucedemo.com/");
});

//Tests
test("Login Valide", async ({ page }) => {
  await lp.saisieUsername("standard_user");
  await lp.saisiePassword("secret_sauce");
  await lp.clickLoginButton();
  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
});

test("Login Invalide @InvalidePom", async () => {
  await lp.saisieUsername("Mouad");
  await lp.saisiePassword("secret_sauce");
  await lp.clickLoginButton();
  await expect(lp.errorMessage()).toHaveText(
    "Epic sadface: Username and password do not match any user in this service",
  );
});
