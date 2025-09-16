import { Page, expect } from "@playwright/test";

export class HomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Ir al home
  async goto() {
    await this.page.goto("/");
    await this.page.waitForLoadState("load");
    await expect(this.page).toHaveTitle(/Floristería/);
  }

  // Seleccionar una categoria desde el menu principal
  async seleccionarCategoria(nombreCategoria: string) {
    await this.page
      .locator("#primary-menu")
      .getByRole("link", { name: new RegExp(nombreCategoria, "i") })
      .click();
  }
}
