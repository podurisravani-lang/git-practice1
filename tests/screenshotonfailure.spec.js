import { test , expect } from '@playwright/test';

test ('Screenshot on failure demo ' , async ({page}) => {

    await page.goto('https://the-internet.herokuapp.com/login');

    await page.fill('#username', ' wronguser');
    await page.fill('#password', 'wrongpassword');
    await page.click('button[type="submit"]');

    //Intentionally wrong assertion

    await expect(page.locator('#flash')) .toContainText('You logged into a secure area!');


});