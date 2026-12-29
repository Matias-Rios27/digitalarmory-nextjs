import { expect, type Locator, type Page } from '@playwright/test';
import { ControlledAction } from '../utils/ControlledAction';

// Panel lateral del carrito
export class CartPage {
  private readonly acciones: ControlledAction;
  private readonly panel: Locator;
  private readonly botonFinalizar: Locator;
  private readonly tituloCarrito: Locator;
  private readonly botonIniciarSesion: Locator;
  private readonly producto: (nombre: string) => Locator;
  private readonly total: (precio: string) => Locator;

  constructor(page: Page) {
    this.acciones = new ControlledAction();
    this.panel = page.getByRole('dialog', { name: 'Tu Carrito Gamer' });
    this.botonFinalizar = this.panel.getByRole('button', { name: 'Finalizar Compra' });
    this.tituloCarrito = page.getByRole('heading', { name: 'Carrito de Compras' });
    this.botonIniciarSesion = page.getByRole('button', { name: 'Inicia sesión para comprar' });
    this.producto = (nombre) => this.panel.getByRole('heading', { level: 4, name: nombre });
    this.total = (precio) => this.panel.getByText(precio, { exact: true });
  }

  async verificarProducto(nombre: string, precio: string) {
    await expect(this.panel).toBeVisible();
    await expect(this.producto(nombre)).toBeVisible();
    await expect(this.total(precio)).toBeVisible();
  }

  // Lleva al carrito, donde se elige el envio y el pago
  async finalizarCompra() {
    await this.acciones.clic(this.botonFinalizar);
    await expect(this.panel).toBeHidden();
    await expect(this.tituloCarrito).toBeVisible();
    await expect(this.botonIniciarSesion).toBeVisible();
  }
}
