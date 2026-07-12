import { Page } from "@playwright/test";

export class productpom {
  readonly page: Page;
  constructor(p: Page) {
    this.page = p;
  }

  //locators
  elements = {
    add_product_button: () =>
      this.page.locator("#add-to-cart-sauce-labs-backpack"),
    remove_product_button: () =>
      this.page.locator("#remove-sauce-labs-backpack"),
    product_count: () => this.page.locator("[data-test='shopping-cart-badge']"),
    cart_button: () => this.page.locator("[data-test='shopping-cart-link']"),
  };  

  //Methodes
  async addProduct() {
    await this.elements.add_product_button().click();
  }

  checkError() {
    return this.elements.remove_product_button();
  }

  checkCount() {
    return this.elements.product_count();
  }

  async clickCart() {
    this.elements.cart_button().click();
  }
}
