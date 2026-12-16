import { test, expect } from '../../fixtures';
import { USERS, INVALID_USER } from '../../test-data/users';

test.describe('Login @ui', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('customer can log in with valid credentials', async ({ page, loginPage, header }) => {
    await loginPage.login(USERS.customer.email, USERS.customer.password);

    await expect(page).toHaveURL(/\/account/);
    await expect(page.getByTestId('page-title')).toHaveText('My account');
    await expect(header.userMenu).toBeVisible();
  });

  test('shows an error for wrong password', async ({ page, loginPage }) => {
    await loginPage.login(INVALID_USER.email, INVALID_USER.password);

    await expect(loginPage.loginError).toBeVisible();
    await expect(page).toHaveURL(/\/auth\/login/);
  });

  test('shows validation errors when fields are empty', async ({ loginPage }) => {
    await loginPage.submitButton.click();

    await expect(loginPage.emailError).toBeVisible();
    await expect(loginPage.passwordError).toBeVisible();
  });

  // TODO (your turn): logout returns the user to a signed-out state
  //  - log in, call header.logout(), assert header.signIn is visible
});
