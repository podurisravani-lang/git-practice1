import { test , expect } from '@playwright/test';

test ( 'Login to title @smoke ' , async({page}) =>
    
    {
await page.goto('https://the-internet.herokuapp.com/login');
await expect (page).toHaveTitle(' The Internet');
});

test('Login form visible @regression', async({page}) =>
{
await page.goto('https://the-internet.herokuapp.com/login');

await expect(page.locator('#login button')).toBeVisible();

});