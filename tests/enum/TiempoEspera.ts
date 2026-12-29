// Limites maximos en milisegundos; las esperas las resuelve Playwright de forma automatica
export enum TiempoEspera {
  Prueba = 30_000,
  Verificacion = 10_000,
  Servidor = 120_000,
}
