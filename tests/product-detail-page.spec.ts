import { test, expect } from '@playwright/test';
import { login } from '../global/global.calls';
test('Product Detail Page Verification', async ({ page }) => {

  await login(page, 'standard_user' , 'secret_sauce');
  await expect(page).toHaveURL('/inventory.html');
  await expect(page.locator('.title')).toHaveText('Products');
  const productItem = page.locator('[data-test="item-4-title-link"]');
  await expect(productItem).toBeVisible();
  await productItem.click();
  await expect(page).toHaveURL(/inventory-item.html/);
  const productTitle = page.locator('.inventory_details_name');
  await expect(productTitle).toHaveText('Sauce Labs Backpack');

});