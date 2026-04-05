import{ test } from '@playwright/test';

test ('Xpath contains()',async ({page}) => {

//open demo site
await page.goto('https://demo.automationtesting.in/Register.html');

//And used

await page.locator("//input[@type='text' and @placeholder='First Name']").fill('Avyaan');

await page.locator("//input[@type='text' and @placeholder='Last Name' ]").fill('Tester');

//Or used

await page.locator("//input[@placeholder='First Name' or @name='first name']").fill('QA');


await page.pause();

//just to see action


});
