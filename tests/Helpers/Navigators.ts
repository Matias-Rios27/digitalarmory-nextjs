import { type Locator, type Page } from '@playwright/test';
import { Urls } from '../enum/Urls';

export class Navigators {
  private readonly page: Page;
  private readonly enlaceCatalogo: Locator;

  constructor(page: Page) {
    this.page = page;
    this.enlaceCatalogo = page
      .getByRole('navigation', { name: 'Secciones' })
      .getByRole('link', { name: 'Catálogo' });
  }

  async ingresar() {
    await this.page.goto(Urls.Inicio);
  }

  async irAlCatalogo() {
    await this.enlaceCatalogo.click();
  }
}
