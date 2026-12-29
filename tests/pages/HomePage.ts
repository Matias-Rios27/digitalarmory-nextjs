import { expect, type Locator, type Page } from '@playwright/test';

export class HomePage {
  private readonly page: Page;
  private readonly botonCarrito: Locator;

  constructor(page: Page) {
    this.page = page;
    this.botonCarrito = page.getByRole('button', { name: /Abrir carrito/ });
  }

  async verificarTitulo(titulo: RegExp) {
    await expect(this.page).toHaveTitle(titulo);
  }

  async verificarCantidadEnCarrito(cantidad: number) {
    await expect(this.botonCarrito).toHaveAccessibleName(`Abrir carrito, ${cantidad} productos`);
  }
}
