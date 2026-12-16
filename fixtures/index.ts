import { test as base, type Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { Header } from '../pages/Header';
import { AuthApi } from '../api/AuthApi';
import { ProductsApi } from '../api/ProductsApi';
import { USERS } from '../test-data/users';

type Fixtures = {
  loginPage: LoginPage;
  homePage: HomePage;
  productPage: ProductPage;
  cartPage: CartPage;
  header: Header;
  authApi: AuthApi;
  productsApi: ProductsApi;
  /** A page where the customer is already logged in (via API, no UI clicks). */
  loggedInPage: Page;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  homePage: async ({ page }, use) => use(new HomePage(page)),
  productPage: async ({ page }, use) => use(new ProductPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  header: async ({ page }, use) => use(new Header(page)),
  authApi: async ({ request }, use) => use(new AuthApi(request)),
  productsApi: async ({ request }, use) => use(new ProductsApi(request)),

  loggedInPage: async ({ page, authApi }, use) => {
    const token = await authApi.getToken(USERS.customer.email, USERS.customer.password);
    // The Angular app reads the JWT from localStorage key "auth-token".
    // Injecting it before the app loads skips the login form entirely.
    await page.addInitScript((jwt) => {
      window.localStorage.setItem('auth-token', jwt);
    }, token);
    await use(page);
  },
});

export { expect } from '@playwright/test';
