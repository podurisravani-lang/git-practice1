import { test, expect } from '@playwright/test';

test('Date Picker - select specific date', async ({ page }) => {

  await page.goto('https://demoqa.com/date-picker');

  // Open date picker
  await page.locator('#datePickerMonthYearInput').click();

  // Select Month
  await page.selectOption('.react-datepicker__month-select', '5'); // June

  // Select Year
  await page.selectOption('.react-datepicker__year-select', '2026');

  // Select Day
  await page.locator('.react-datepicker__day--015').click();

  // Assertion
  await expect(page.locator('#datePickerMonthYearInput'))
    .toHaveValue(/06\/15\/2026/);

});
