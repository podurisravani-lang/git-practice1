import { test , expect} from '@playwright/test';

test ('Retry example', async ({page}) => {

    await page.goto('https://the-internet.herokuapp.com/login');

    await expect(page).toHaveTitle('Wrong Title');




});