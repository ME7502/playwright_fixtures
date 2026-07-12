import { test, expect } from "../fixtures/addProductFixture";

test("Rajout produit Pom", async ({addp,page}) => {
    
  await addp.addProduct();

  await expect(addp.checkError()).toBeVisible();
  await expect(addp.checkCount()).toHaveText("1");

  await addp.clickCart();

  await expect(page).toHaveURL(
    "https://www.saucedemo.com/cart.html",
  );
});