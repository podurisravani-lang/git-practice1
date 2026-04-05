import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Valid login using POM', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.login('tomsmith', 'SuperSecretPassword!');
  
  const message = await loginPage.getMessage();
  await expect(message).toContain('You logged into a secure area');
});
