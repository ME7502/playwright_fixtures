import { Page, expect } from "@playwright/test";

export class loginpomrole {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  elements = {
    username_field: () => this.page.getByRole("textbox", { name: "Username" }),
    password_field: () => this.page.getByRole("textbox", { name: "Password" }),
    login_button: () => this.page.getByRole("button", { name: "Login" }),
    error_message: () => this.page.locator("[data-test='error']"),
  };

  //Methodes
  async saisieUsername(username: string) {
    await this.elements.username_field().fill(username);
  }

  async saisiePassword(password: string) {
    await this.elements.password_field().fill(password);
  }

  async clickLoginButton() {
    await this.elements.login_button().click();
  }

  errorMessage() {
    return this.elements.error_message();
  }

  async connexionValide(username: string, password: string) {
    // await this.page.goto("https://www.saucedemo.com/");
    await this.saisieUsername(username);
    await this.saisiePassword(password);
    await this.clickLoginButton();
    // await expect(this.page).toHaveURL(
    //   "https://www.saucedemo.com/inventory.html",
    // );
  }
}
