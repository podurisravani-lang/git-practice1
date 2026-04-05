// tests/open_example.spec.js
import { test, expect } from '@playwright/test';

test('Open example.com', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle('Example Domain');
});