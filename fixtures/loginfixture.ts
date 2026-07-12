import { test as base, expect } from "@playwright/test";
import { loginpomrole } from "../pages/loginpomrole.page";

// on definit le type de nos fixtures personnalisees
type LoginFixtures = {
  lp: loginpomrole; // fixture qui fournit une instance du POM
};

// on etend le "test" de base de Playwright avec nos fixtures
export const test = base.extend<LoginFixtures>({

  lp: async ({ page }, use) => {
    // ===== BEFORE EACH =====
    await page.goto("https://www.saucedemo.com/"); // navigation vers le site
    const lp = new loginpomrole(page); // création de l'instance du POM

    await use(lp); // le test s execute ici, avec "lp" injecte

    // ===== AFTER EACH =====
    await page.context().clearCookies(); // suppression des cookies
    await page.evaluate(() => localStorage.clear()); // nettoyage du localStorage
  }

});

// on reexporte expect pour ne pas avoir a l importer depuis @playwright/test dans les specs
export { expect };