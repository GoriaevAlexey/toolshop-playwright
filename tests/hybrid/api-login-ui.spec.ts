import { test, expect } from '../../fixtures';

// Hybrid tests: prepare state through the API, verify through the UI.
// Faster and more stable than clicking through the login form in every test.
test.describe('API login -> UI @hybrid', () => {
  test('user logged in via API lands on My account without the login form', async ({ loggedInPage }) => {
    await loggedInPage.goto('/account');

    await expect(loggedInPage.getByTestId('page-title')).toHaveText('My account');
    await expect(loggedInPage.getByTestId('nav-menu')).toBeVisible();
  });

  // TODO (your turn): register a new user via API, then log in with it through the UI
});
