import { test } from '@playwright/test';

test('Nested Frames', async ({ page }) => {

  await page.goto('https://demo.automationtesting.in/Frames.html');

  // Click nested frame tab
  await page.locator('a[href="#Multiple"]').click();

  // Parent frame
  const parentFrame = page.frameLocator('#Multiple iframe');

  // Child frame inside parent
  await parentFrame
    .frameLocator('iframe')
    .locator('input')
    .fill('Nested Frame');

  await page.waitForTimeout(3000);
});
