// on importe depuis loginfixture.ts et non plus depuis @playwright/test
import { test, expect } from "../fixtures/loginfixture";

// plus besoin de beforeEach, afterEach, ni de "let lp", tout est gere par la fixture

test("login + mdp valides", async ({ page, lp }) => {
  // lp est injecté automatiquement par la fixture
  await lp.connexionValide("standard_user", "secret_sauce") // login valide
  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
})

test("login invalide", async ({ lp }) => {
  await lp.connexionValide("standard_user11", "secret_sauce") // login invalide
  await expect(lp.errorMessage()).toBeVisible() // le message d erreur doit apparaitre
})