import { test , expect } from '@playwright/test';

test ('page screenshot' , async ({page}) => {

await page.goto('https://the-internet.herokuapp.com/login');

//Take screenshot
await page.screenshot({
path: 'screenshots/login-page.png', fullpage: true

});

});

