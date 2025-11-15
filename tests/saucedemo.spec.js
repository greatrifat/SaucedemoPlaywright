import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { ProductsPage } from '../pages/ProductsPage.js';
import { CartPage } from '../pages/CartPage.js';
import { MenuPage } from '../pages/MenuPage.js';

test('User logs in, adds product, verifies cart, logs out', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const menuPage = new MenuPage(page);

    // Step 1: Go to login page
    await loginPage.goto();

    // Step 2: Login
    await loginPage.login('standard_user', 'secret_sauce');

    // Step 3: Get product name
    const productName = await productsPage.getFirstProductName();

    // Step 4: Add product to cart
    await productsPage.addFirstProductToCart();

    // Step 5: Open cart
    await productsPage.openCart();

    // Step 6: Verify product name in cart
    const cartItem = await cartPage.getCartItemName();
    expect(cartItem.trim()).toBe(productName.trim());

    // Step 7: Logout
    await menuPage.logout();
});
