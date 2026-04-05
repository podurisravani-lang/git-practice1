import { test, expect } from '@playwright/test';

test('Auto suggest dropdown', async ({ page }) => {

  // 1️⃣ Open Google (IMPORTANT: await)
  await page.goto('https://www.google.com');

  // 2️⃣ Handle consent popup (correct selector)
  const acceptBtn = page.locator('button:has-text("Accept all")');

  if (await acceptBtn.isVisible()) {
    await acceptBtn.click();
  }

  // 3️⃣ Type in search box
  await page.locator('textarea[name="q"]').fill('playwright');

  // 4️⃣ Wait for auto suggestions
  const suggestions = page.locator('//ul[@role="listbox"]//li');
  await expect(suggestions.first()).toBeVisible();

  // 5️⃣ Count suggestions
  const count = await suggestions.count();
  console.log('Total suggestions:', count);

  // 6️⃣ Select required option
  for (let i = 0; i < count; i++) {
    const text = await suggestions.nth(i).innerText();
    console.log(text);

    if (text.toLowerCase().includes('playwright automation')) {
      await suggestions.nth(i).click();
      break;
    }
  }

  await page.waitForTimeout(3000);
});

