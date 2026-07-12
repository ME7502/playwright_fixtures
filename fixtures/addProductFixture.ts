import { test as base, expect } from "@playwright/test";
import { productpom } from "../pages/productpom.page";
import { loginpom } from "../pages/loginpom.page";

type AddProductFixture = {
  addp: productpom;
};

export const test = base.extend<AddProductFixture>({
  addp: async ({ page }, use) => {
    await page.goto("https://www.saucedemo.com");

    const loginPage = new loginpom(page);
    await loginPage.connexionValide("standard_user", "secret_sauce");

    const addp = new productpom(page);
    await use(addp);
  },
});

export { expect };