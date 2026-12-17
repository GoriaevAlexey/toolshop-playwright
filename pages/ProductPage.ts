import { type Page, type Locator } from '@playwright/test';

export class ProductPage {
  readonly name: Locator;
  readonly price: Locator;
  readonly quantity: Locator;
  readonly increaseQuantity: Locator;
  readonly addToCart: Locator;

  constructor(private readonly page: Page) {
    this.name = page.getByTestId('product-name');
    this.price = page.getByTestId('unit-price');
    this.quantity = page.getByTestId('quantity');
    this.increaseQuantity = page.getByTestId('increase-quantity');
    this.addToCart = page.getByTestId('add-to-cart');
  }

async addToCartTimes(times: number): Promise<void> {
  for (let i = 1; i < times; i++) {
    await this.increaseQuantity.click();
    }
    // Wait until the server confirms the item was added to the cart
    const addResponse = this.page.waitForResponse(
    (r) => r.request().method() === 'POST' && /\/carts\/[^/]+$/.test(new URL(r.url()).pathname) && r.ok(),
    );
    await this.addToCart.click();
    await addResponse;
 }
}
