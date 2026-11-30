import {test, expect} from '@playwright/test';
import {webutilities} from '../Utility/BasicUtility';
import { testConfig } from '../Env/Env';
test.use({ storageState: { cookies: [], origins: [] } });

test('Login with valid credentials', async({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/", {
        waitUntil: 'domcontentloaded',
    });
    const wu = new webutilities();
    await page.getByPlaceholder('Username').fill(wu.decryptData(testConfig.Username));
    await page.getByPlaceholder('Password').fill(wu.decryptData(testConfig.Password));
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', {name: 'Dashboard'})).toBeVisible();
})