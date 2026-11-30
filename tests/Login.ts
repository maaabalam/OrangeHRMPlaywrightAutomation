import {test, expect} from '@playwright/test';
import { testConfig } from '../Env/Env';
import {webutilities} from '../Utility/BasicUtility';

test('Login with valid credentials', async({page})=>{

    await page.goto('', {
        waitUntil: 'domcontentloaded',
    });

    const wu = new webutilities();
    await page.getByPlaceholder('Username').fill(wu.decryptData(testConfig.Username));
    await page.getByPlaceholder('Password').fill(wu.decryptData(testConfig.Password));
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', {name: 'Dashboard'})).toBeVisible();
    await page.context().storageState({path: './auth/user.json'});
    
})