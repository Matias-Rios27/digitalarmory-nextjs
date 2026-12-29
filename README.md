This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Estructura del proyecto

```
app/                  Rutas (App Router). Cada vista solo compone componentes
  api/                Endpoints del backend
components/
  account/  admin/  auth/  cart/  category/  checkout/  home/  layout/  orders/
  product/  product-detail/  search/  ui/
context/              Sesión, carrito y favoritos
hooks/                Lógica de la cuenta (account/), del panel (admin/) y de los pedidos
lib/
  db/                 Acceso a datos, separado por entidad
  format.ts           Formato de precios
  categories.ts       Catálogo de categorías
  checkout.ts         Envío, cupones, medios de pago y estados del pedido
  mercadopago.ts      Enlace de pago y confirmación con Mercado Pago (requiere MP_ACCESS_TOKEN)
  api.ts              Peticiones del navegador a la API
  api-route.ts        Exige sesión o rol Admin en cada endpoint
  admin-auth.ts       Token y verificación de rol en la API (requiere SUPABASE_SERVICE_ROLE_KEY)
scripts/              Generan las texturas y la fuente rúnica del tema
supabase/schema.sql   Esquema de la base de datos
docs/                 Notas de avance
tests/
  BaseTest.ts         Fixtures con los Page Objects
  e2e/                Pruebas
  pages/              Page Object Model
  Helpers/  utils/    Navegación y acciones reutilizables
  enum/  resource/    Tiempos, URLs y datos de prueba
```

Las variables de entorno necesarias están en `.env.example`; cópialas a `.env.local`.

Pruebas: `npx playwright test` (levanta `npm run dev` si no hay un servidor en el puerto 3000).

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
