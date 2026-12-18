import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { CartPage } from '../pages/cartPage';
import { CheckoutPage } from '../pages/checkoutPage';

test.describe('End-to-End Checkout Flow', () => {
  test('logs in, adds product to cart, and completes checkout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // 1. Login
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(inventoryPage.pageTitle).toHaveText('Products');

    // 2. Add item to cart
    await inventoryPage.addItemToCart('sauce-labs-backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await inventoryPage.openCart();

    // 3. Review cart & proceed to checkout
    await expect(cartPage.cartItems).toHaveCount(1);
    await cartPage.proceedToCheckout();

    // 4. Fill shipping details & complete order
    await checkoutPage.fillShippingDetails('Prit', 'Modi', '401101');
    await checkoutPage.completeOrder();

    // 5. Verify confirmation
    await expect(checkoutPage.confirmationHeader).toHaveText('Thank you for your order!');
  });
});
