import { test, expect } from '@playwright/test';

test('button selector example', async ({ page }) => {
  await page.goto('https://www.wikipedia.org/');

  await page.getByRole('button', { name: /search/i }).click();
   
});


