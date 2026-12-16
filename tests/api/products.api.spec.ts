import { test, expect } from '../../fixtures';
import type { PaginatedProducts } from '../../api/ProductsApi';

test.describe('Products API @api', () => {
  test('GET /products returns a paginated list with valid product fields', async ({ productsApi }) => {
    const response = await productsApi.list();
    expect(response.status()).toBe(200);

    const body = (await response.json()) as PaginatedProducts;
    expect(body.current_page).toBe(1);
    expect(body.data.length).toBeGreaterThan(0);

    for (const product of body.data) {
      expect(product.id).toEqual(expect.any(String));
      expect(product.name).toEqual(expect.any(String));
      expect(product.price).toBeGreaterThan(0);
    }
  });

  test('GET /products/{id} returns 404 for a non-existent id', async ({ productsApi }) => {
    const response = await productsApi.getById('non-existent-id-000');
    expect(response.status()).toBe(404);
  });

  test('GET /products/{id} returns the same product as in the list', async ({ productsApi }) => {
    const list = (await (await productsApi.list()).json()) as PaginatedProducts;
    const first = list.data[0];

    const response = await productsApi.getById(first.id);
    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual(
      expect.objectContaining({ id: first.id, name: first.name, price: first.price }),
    );
  });

  // TODO (your turn): GET /products/search?q=hammer returns only hammers
  // TODO (your turn): GET /products?sort=price,asc returns prices in ascending order
});
