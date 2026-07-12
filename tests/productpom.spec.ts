import { test, expect } from "@playwright/test";
import { productpom } from "../pages/productpom.page";
import { loginpom } from "../pages/loginpom.page";

let lp: loginpom;
let pp: productpom;

//Hooks
test.beforeEach("Setup", async ({ page }) => {
  lp = new loginpom(page);
  pp = new productpom(page);
  await lp.connexionValide("standard_user", "secret_sauce");
});

//tests
test("Rajout produit Pom",{tag:"@pomProduct"}, async ({ page }) => {
  await pp.addProduct();
  await expect(pp.checkError()).toBeVisible();
  await expect(pp.checkCount()).toHaveText("1");
  await pp.clickCart();
  await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");
});
