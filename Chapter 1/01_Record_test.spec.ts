import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await test.step('Navigating to the URL ', async () => {

    await page.goto('https://github.com/');
    await page.getByRole('link', { name: 'Sign in' }).click();

  });

  await test.step('Entering Username and password', async () => {

    await page.getByRole('textbox', { name: 'Username or email address' }).click();
    await page.getByRole('textbox', { name: 'Username or email address' }).fill('testerab');
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('tester123');

  });

  await test.step('Clicking on the signin ', async () => {

    await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  });

  await test.step('Validate error message ', async () => {
    await expect(page.getByRole('alert')).toContainText('Incorrect username or password.');
  });
});