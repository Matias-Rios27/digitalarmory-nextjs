import { expect, type Locator, type Page } from '@playwright/test';

export class ProductPage {
  private readonly titulo: Locator;
  private readonly botonAgregar: Locator;

  constructor(page: Page) {
    this.titulo = page.getByRole('heading', { level: 1 });
    this.botonAgregar = page.getByRole('button', { name: 'Agregar al Carrito' });
  }

  async verificarProducto(nombre: string) {
    await expect(this.titulo).toHaveText(nombre);
  }

  async agregarAlCarrito() {
    await this.botonAgregar.click();
  }
}
