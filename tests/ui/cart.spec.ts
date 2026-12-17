import { test, expect } from '../../fixtures';

test.describe('Shopping cart @ui', () => {
  test('adding a product with quantity 2 updates cart badge and line total', async ({
    homePage,
    productPage,
    header,
    cartPage,
  }) => {
    await homePage.open();
    await homePage.openProduct('Combination Pliers');

    const unitPrice = Number((await productPage.price.innerText()).replace(/[^0-9.]/g, ''));
    await productPage.addToCartTimes(2);

    await expect(header.cartQuantity).toHaveText('2');

    await header.cart.click();
    await expect(cartPage.productTitles.first()).toContainText('Combination Pliers');
    await expect(cartPage.productQuantities.first()).toHaveValue('2');

    const lineTotal = Number((await cartPage.linePrices.first().innerText()).replace(/[^0-9.]/g, ''));
    expect(lineTotal).toBeCloseTo(unitPrice * 2, 2);
  });

  // TODO (your turn): remove a product from the cart and verify the cart is empty
  // TODO (your turn): full checkout E2E as a logged-in user (use the loggedInPage fixture)
});
