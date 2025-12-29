import { test, expect } from '@playwright/test';
import { login } from '../global/global.calls';

test('Login with valid credentials', async ({ page }) => {
  
  await login(page, 'standard_user', 'secret_sauce');
  await expect(page).toHaveURL('/inventory.html');
  const productsTitle = page.locator('.title');
  await expect(productsTitle).toBeVisible();
  await expect(productsTitle).toHaveText('Products');
  const shoppingCartIcon = page.locator('.shopping_cart_link');
  await expect(shoppingCartIcon).toBeVisible();
  const menuVisible = page.locator('#react-burger-menu-btn');
  await expect(menuVisible).toBeVisible(); 
});
