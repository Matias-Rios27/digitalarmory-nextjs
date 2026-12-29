import { expect, type Locator } from '@playwright/test';

export class ControlledAction {
  // Espera que el elemento este disponible y hace clic
  async clic(elemento: Locator) {
    await expect(elemento).toBeEnabled();
    await elemento.click();
  }
}
