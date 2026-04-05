import { test } from '@playwright/test';

test('XPath axes - parent & child', async ({ page }) => {

  await page.goto('https://demo.automationtesting.in/Register.html');

  // CHILD axis
  await page
    .locator("//div[@class='col-md-4']/child::input[@placeholder='First Name']")
    .fill('Avyaan');

  // PARENT axis
  const parentDiv = page.locator("//input[@placeholder='First Name']/parent::div");

  await page.pause();
});






