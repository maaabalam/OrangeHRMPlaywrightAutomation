import {test, expect} from '@playwright/test';
import {webutilities} from '../Utility/BasicUtility';
import { testConfig } from '../Env/Env';
test.use({ storageState: { cookies: [], origins: [] } });

test('Login with valid credentials', async({page})=>{

    await page.goto('', {
        waitUntil: 'domcontentloaded',
    });

    let username: string;
    let password: string;
    if (process.env.CI === 'true') {
        username = process.env.USERNAME_SECRET_KEY ?? '';
        password = process.env.PASSWORD_SECRET_KEY ?? '';

        if (!username || !password) {
            throw new Error('USERNAME_SECRET_KEY and PASSWORD_SECRET_KEY must be set in CI.');
        }
    } else {
        const utilities = new webutilities();
        username = utilities.decryptData(testConfig.Username);
        password = utilities.decryptData(testConfig.Password);
    }

    await page.getByPlaceholder('Username').fill(username);
    await page.getByPlaceholder('Password').fill(password);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', {name: 'Dashboard'})).toBeVisible();
})