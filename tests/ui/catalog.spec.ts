import { test, expect } from '../../fixtures';

test.describe('Product catalog @ui', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
  });

  test('search returns only matching products', async ({ homePage }) => {
    const term = 'Pliers';
    await homePage.search(term);

    await expect(homePage.searchCaption).toContainText(term);

    // The product list re-renders asynchronously after the search request,
    // so poll until every visible product matches the search term.
    await expect
      .poll(async () => {
        const names = await homePage.getProductNames();
        return names.length > 0 && names.every((n) => n.toLowerCase().includes(term.toLowerCase()));
      }, { message: `all products should contain "${term}"` })
      .toBe(true);
  });

  test('search with unknown term shows "no results"', async ({ homePage }) => {
    await homePage.search('xyz-no-such-product-123');
    await expect(homePage.noResults).toBeVisible();
  });

  test('sort by price ascending orders products from cheap to expensive', async ({ homePage }) => {
    await homePage.sortBy('price,asc');

    // The list re-renders asynchronously, so poll until the order is correct
    // instead of using a fixed sleep (a common source of flaky tests).
    await expect
      .poll(async () => {
        const prices = await homePage.getProductPrices();
        return prices.length > 0 && prices.every((p, i) => i === 0 || prices[i - 1] <= p);
      })
      .toBe(true);
  });

  // TODO (your turn): sort by name Z-A ('name,desc') and verify the order
  // TODO (your turn): filter by a category checkbox and verify results
});
