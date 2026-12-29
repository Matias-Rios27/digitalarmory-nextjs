import { test } from '../BaseTest';
import { textos } from '../resource/datos';

test.describe('Digital Armory - Smoke Tests', () => {
  test('Debe cargar la página principal y verificar el título', async ({ navegar, homePage }) => {
    await navegar.ingresar();
    await homePage.verificarTitulo(textos.tituloInicio);
  });
});
