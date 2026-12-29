import { test } from '../BaseTest';
import { productos } from '../resource/datos';
import { formatearPrecio } from '../utils/Utils';

const { raton } = productos;

test.describe('Digital Armory - Carrito', () => {
  test('Debe agregar un producto al carrito y pedir sesion para finalizar la compra', async ({
    navegar, catalogPage, productPage, cartPage, homePage,
  }) => {
    await navegar.ingresar();
    await navegar.irAlCatalogo();
    await catalogPage.verificarCarga();
    await catalogPage.abrirDetalle(raton.nombre);
    await productPage.verificarProducto(raton.nombre);
    await productPage.agregarAlCarrito();
    await cartPage.verificarProducto(raton.nombre, formatearPrecio(raton.precioEfectivo));
    await cartPage.finalizarCompra();
    await homePage.verificarCantidadEnCarrito(1);
  });
});
