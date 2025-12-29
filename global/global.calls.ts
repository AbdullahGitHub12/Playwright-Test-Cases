
import { Page } from '@playwright/test';

export async function login(page: Page, standard_user: string, secret_sauce: string) {
  await page.goto('/');
  const usernameInput = page.locator('#user-name');
  const passwordInput = page.locator('#password');
  const loginButton = page.locator('#login-button');

  await usernameInput.fill('standard_user');
  await passwordInput.fill('secret_sauce');
  await loginButton.click();
}
