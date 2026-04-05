import{ test } from '@playwright/test';

test ('Xpath contains()',async ({page}) => {

//open demo site
await page.goto('https://demo.automationtesting.in/Register.html');

//wait till opens
await page.waitForSelector("//input[contains(@placeholder,'First')]");

//xpath contains() with attribute

await page.locator("//input[contains(@placeholder, 'First')]").fill('Avyaan');

await page.locator("//input[contains(@placeholder,'Last' )]").fill('Tester');

await page.pause();

//just to see action



});
