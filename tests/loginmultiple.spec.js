import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SecurePage } from '../pages/SecurePage';

let loginPage;
let securePage;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  securePage = new SecurePage(page);

  await loginPage.open();
});

test('Valid login and logout – Multi Page POM', async ({ page }) => {

  await loginPage.login('tomsmith', 'SuperSecretPassword!');

  const message = await securePage.getSuccessMessage();
  await expect(message).toContain('You logged into a secure area');

  await securePage.logout();
});
