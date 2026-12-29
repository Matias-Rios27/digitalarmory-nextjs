import { expect, type Locator, type Page } from '@playwright/test';

export class CatalogPage {
  private readonly titulo: Locator;
  private readonly enlaceDetalle: (nombre: string) => Locator;

  constructor(page: Page) {
    this.titulo = page.getByRole('heading', { level: 1, name: 'Catálogo' });
    this.enlaceDetalle = (nombre) => page.getByRole('link', { name: `Ver detalles de ${nombre}` });
  }

  // La navegacion es del lado del cliente: se espera la vista antes de seguir
  async verificarCarga() {
    await expect(this.titulo).toBeVisible();
  }

  async abrirDetalle(nombre: string) {
    await this.enlaceDetalle(nombre).click();
  }
}
