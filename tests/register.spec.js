import { test } from '@playwright/test';
import { RegisterPage } from '../pages/register.page';

let register;

test.beforeEach(async ({ page }) => {
  register = new RegisterPage(page);
  await register.open();   // ✅ correct method
});

test('Register using POM', async ({ page }) => {
  await register.fillFirstName('Abhinav');
  await register.selectMale();
  await register.submitForm();

  await page.pause();
});

