import { test } from '@playwright/test';

test('XPath parent axis - practice again', async ({ page }) => {

  await page.goto('https://demo.automationtesting.in/Register.html');

  // PARENT: go from input → parent div
  const parentDiv = page.locator(
    "//input[@placeholder='First Name']/parent::div"
  );

  // Just to see where we are
  await parentDiv.hover();

  await page.pause();
});
