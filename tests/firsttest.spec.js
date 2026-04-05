import {test , expect} from '@playwright/test';


test('my first playwright test',async({page})=> {

await page.goto('https://www.google.com');
await expect(page).toHaveTitle(/Google/);
await page.waitForTimeout(3000);




});
