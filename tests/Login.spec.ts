import {test, expect} from '@playwright/test';

test.use({ storageState: { cookies: [], origins: [] } });

test('Login with valid credentials', async({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/", {
        waitUntil: 'domcontentloaded',
    });
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', {name: 'Dashboard'})).toBeVisible();
})