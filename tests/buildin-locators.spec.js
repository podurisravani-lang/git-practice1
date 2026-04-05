import { test, expect } from '@playwright/test';

test('Inbuilt locators', async ({ page }) => {

  // Step 1: Open Facebook

  await page.goto('https://www.facebook.com/');
await page.getByRole('link', { name: /Forgotten/i }).click();
  await page.waitForURL(/recover/i);

// getByRole (link)

  await page.goto('https://demo.automationtesting.in/Register.html');

  await expect(page).toHaveURL(/Register/);


await page.getByLabel('Male', { exact: true }).check();
await expect(page.getByLabel('Male', { exact: true })).toBeChecked();


await page.getByPlaceholder('First Name').fill('Abhinav');
await expect(page.getByPlaceholder('First Name')).toBeVisible();

await page.getByPlaceholder('Last Name').fill('Avyaan');

await page.getByRole('button', { name: 'Submit' }).click();

await page.pause();
});