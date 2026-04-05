import { test, expect } from '@playwright/test';

test('Dropdown - select skill', async ({ page }) => {

  await page.goto('https://demo.automationtesting.in/Register.html', {
    waitUntil: 'domcontentloaded',
  });

  const skillsDropdown = page.locator('#Skills');

  await skillsDropdown.selectOption('Java');
  await expect(skillsDropdown).toHaveValue('Java');

  await page.waitForTimeout(2000);

  
});


