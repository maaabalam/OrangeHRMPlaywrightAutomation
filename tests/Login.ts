import {test, expect} from '@playwright/test';
import { testConfig } from '../Env/Env';

test('Login with valid credentials', async({page})=>{

    await page.goto('', {
        waitUntil: 'domcontentloaded',
    });
    await page.getByPlaceholder('Username').fill(testConfig.Username);
    await page.getByPlaceholder('Password').fill(testConfig.Password);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', {name: 'Dashboard'})).toBeVisible();
    await page.context().storageState({path: './auth/user.json'});
    
})