import { test, expect } from '@playwright/test';

test('Static table validation', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/tables');

  const table = page.locator('#table1 tbody tr');

  // Total rows
  const rowCount = await table.count();
  console.log('Rows:', rowCount);

  // Validate specific cell
  const cellText = await table
    .nth(0)
    .locator('td')
    .nth(2)
    .textContent();

  expect(cellText).toBe('jdoe@hotmail.com');

});
