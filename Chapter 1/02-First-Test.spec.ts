//Import the playwright module 
import {test, expect} from '@playwright/test'
test('My first playwright test script', async({page})=>{
     await page.goto('https://www.google.com');
     await page.getByRole('combobox', { name: 'Search' }).fill('github.com');
     await page.getByRole('combobox', { name: 'Search' }).press('Enter');
     await page.getByRole('link', { name: 'https://github.com'}).first().click();
     await expect(page).toHaveTitle('Github');
})
//Write the code 