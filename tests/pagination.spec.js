import { test, expect } from '@playwright/test';

test('Pagination table demo', async ({ page }) => {
  await page.goto('https://demoqa.com/webtables');

  const searchName = 'Cierra';
  let found = false;

  for (let pageCount = 1; pageCount <= 5; pageCount++) {
    const rows = page.locator('.rt-tbody .rt-tr-group');

    for (let i = 0; i < await rows.count(); i++) {
      const rowText = await rows.nth(i).textContent();

      if (rowText?.includes(searchName)) {
        console.log(`Found ${searchName} on page ${pageCount}`);
        found = true;
        break;
      }
    }

    if (found) break;

    const nextBtn = page.locator('button[aria-label="Next Page"]');

    // click only if button is visible
    if (await nextBtn.isVisible()) {
      await nextBtn.click();
      await page.waitForTimeout(1000);
    } else {
      break;
    }
  }

  expect(found).toBeTruthy();
});
