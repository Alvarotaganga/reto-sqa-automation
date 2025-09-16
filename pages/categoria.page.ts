import { Page } from '@playwright/test';

export class CategoriaPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Abrir producto por nombre (case-insensitive)
  async abrirProducto(nombreProducto: string) {
    await this.page.getByRole('link', { name: new RegExp(nombreProducto, 'i') }).first().click();
  }

  // Alternativa: abrir producto por posición en la lista
  async abrirProductoPorIndice(indice: number) {
    await this.page.locator('.product-item').nth(indice).click();
  }
}
