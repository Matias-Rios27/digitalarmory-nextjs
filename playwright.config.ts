import { defineConfig, devices } from '@playwright/test';
import { TiempoEspera } from './tests/enum/TiempoEspera';
import { Urls } from './tests/enum/Urls';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: TiempoEspera.Prueba,
  expect: { timeout: TiempoEspera.Verificacion },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: Urls.Base,
    trace: 'on-first-retry', // Graba traza si un test falla
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  /* Inicia automáticamente tu servidor Next.js si no está corriendo */
  webServer: {
    command: 'npm run dev',
    url: Urls.Base,
    reuseExistingServer: !process.env.CI,
    timeout: TiempoEspera.Servidor,
  },
});
