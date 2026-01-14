import { test, expect } from '@playwright/test'
import { login } from '../global/global.calls';
test('Add to Cart Verifictaion', async ({ page }) => {

    await login(page, 'standard_user', 'secret_sauce' );
    await expect(page).toHaveURL('/inventory.html');
    const productsTitle = page.locator('.title');
    await expect(productsTitle).toHaveText('Products',{timeout: 30000});
    const backpackAddToCartBtn = page.locator('#add-to-cart-sauce-labs-backpack'); //backpackAddToCartBtn
    await backpackAddToCartBtn.click();
    const removeBtn = page.locator('#remove-sauce-labs-backpack');
    await expect(removeBtn).toHaveText('Remove');
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toBeVisible();
    await expect(cartBadge).toHaveText('1');
    await cartBadge.click();
    const addedProduct = page.locator('.inventory_item_name');
    await expect(addedProduct).toHaveText('Sauce Labs Backpack');

})