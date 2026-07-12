//POM (Page Object Model): Design pattern qui permet de separer la logique metier de la logique test.
// Reelement c'est une classe qui regroupe les locators et methodes/actions de chaque de notre application.
//But: rendre les scripts plus maintenable et mieux utilisables
import { expect, Page } from "@playwright/test";

export class loginpom {
  readonly page: Page;
  constructor(p: Page) {
    this.page = p;
  }

  //Définir les locators
  elements = {
    username: () => this.page.locator("#user-name"),
    password: () => this.page.locator("#password"),
    login_button: () => this.page.locator("#login-button"),
    message_erreur: () => this.page.locator("[data-test='error']"),
  };

  //Définir les méthodes
  async saisieUsername(name: string) {
    await this.elements.username().fill(name);
  }

  async saisiePassword(pass: string) {
    await this.elements.password().fill(pass);
  }

  async clickerLoginButton() {
    await this.elements.login_button().click();
  }

  msgError() {
    return this.elements.message_erreur();
  }

  async connexionValide(username: string, password: string) {
    await this.page.goto("https://www.saucedemo.com/");
    await this.saisieUsername(username);
    await this.saisiePassword(password);
    await this.clickerLoginButton();
  }
}
