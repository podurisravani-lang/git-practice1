import { test,expect } from '@playwright/test';
import { LoginPage } from '../PageObject/LoginPage';

test.beforeEach( async ({page})=> {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
});


test ( 'Valid login test', async ({page})=> {
    const loginPage = new LoginPage(page);

    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.verifyLoginSuccess();
});

test ( 'Invalid login test', async ({page})=> {
    const loginPage = new LoginPage(page);

 await loginPage.login('invalid_user', 'invalid_password');
    await loginPage.verifyLoginError();
});

