import { test, expect } from '@playwright/test';
import { login } from '../global/global.calls';
test('Login with valid credentials', async ({ page }) => {
  await login(page, 'standard_user' , 'secret_sauce');
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  const productsTitle = page.locator('.title');
  await expect(productsTitle).toBeVisible();  
  await expect(productsTitle).toHaveText('Products');

});
