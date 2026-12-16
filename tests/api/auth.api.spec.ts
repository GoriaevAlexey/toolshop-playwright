import { test, expect } from '../../fixtures';
import { USERS, INVALID_USER } from '../../test-data/users';

test.describe('Auth API @api', () => {
  test('POST /users/login returns a JWT for valid credentials', async ({ authApi }) => {
    const response = await authApi.login(USERS.customer.email, USERS.customer.password);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toEqual(
      expect.objectContaining({
        access_token: expect.any(String),
        token_type: 'bearer',
        expires_in: expect.any(Number),
      }),
    );
  });

  test('POST /users/login returns 401 for invalid credentials', async ({ authApi }) => {
    const response = await authApi.login(INVALID_USER.email, INVALID_USER.password);
    expect(response.status()).toBe(401);
  });

  test('GET /users/me returns the profile for a valid token', async ({ authApi }) => {
    const token = await authApi.getToken(USERS.customer.email, USERS.customer.password);
    const response = await authApi.me(token);

    expect(response.status()).toBe(200);
    expect((await response.json()).email).toBe(USERS.customer.email);
  });

  test('GET /users/me without a token is rejected with 401', async ({ authApi }) => {
    const response = await authApi.me();
    expect(response.status()).toBe(401);
  });

  // TODO (your turn): POST /users/register creates a user with a unique email
  //   (generate it, e.g. `qa+${Date.now()}@example.com`), then log in with it
});
