import {test, expect} from '@playwright/test';
import { testConfig } from '../Env/Env';
import {webutilities} from '../Utility/BasicUtility';

test('Login with valid credentials', async({page})=>{

    await page.goto('', {
        waitUntil: 'domcontentloaded',
    });
    let username: string;
    let password: string;
    if(process.env.CI === 'true'){
        username = process.env.USERNAME_SECRET_KEY ? process.env.USERNAME_SECRET_KEY: "";
        password = process.env.PASSWORD_SECRET_KEY ? process.env.PASSWORD_SECRET_KEY: "";

        if(!username || !password){
            throw new Error('username and password not provided');
        }
    }
    else{
        const wu = new webutilities();
        username = wu.decryptData(testConfig.Username);
        password = wu.decryptData(testConfig.Password);
    }
    
    await page.getByPlaceholder('Username').fill(username);
    await page.getByPlaceholder('Password').fill(password);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', {name: 'Dashboard'})).toBeVisible();
    await page.context().storageState({path: './auth/user.json'});
    
})