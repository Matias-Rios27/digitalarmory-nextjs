import { test as base } from '@playwright/test';
import { Navigators } from './Helpers/Navigators';
import { CartPage } from './pages/CartPage';
import { CatalogPage } from './pages/CatalogPage';
import { HomePage } from './pages/HomePage';
import { ProductPage } from './pages/ProductPage';

type Paginas = {
  navegar: Navigators;
  homePage: HomePage;
  catalogPage: CatalogPage;
  productPage: ProductPage;
  cartPage: CartPage;
};

export const test = base.extend<Paginas>({
  navegar: async ({ page }, usar) => {
    await usar(new Navigators(page));
  },
  homePage: async ({ page }, usar) => {
    await usar(new HomePage(page));
  },
  catalogPage: async ({ page }, usar) => {
    await usar(new CatalogPage(page));
  },
  productPage: async ({ page }, usar) => {
    await usar(new ProductPage(page));
  },
  cartPage: async ({ page }, usar) => {
    await usar(new CartPage(page));
  },
});
