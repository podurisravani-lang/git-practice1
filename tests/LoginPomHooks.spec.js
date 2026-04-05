import { test , expect } from '@playwright/test';
import { LoginPage} from '../pages/LoginPage';

let login;


test.beforeEach(async ({page}) => 
{

login = new LoginPage(page);

  await login.open();
  await login.login('tomsmith', 'SuperSecretPassword!');
});


test ('User should login succesfully' , async () => {

const msg = await 
login.getMessage();
await expect(msg).toContain('You logged into a secure area');

});
test ('Logout button should be visible' , async({page}) => {


    await expect(page.locator('a[href="/logout"]')).toBeVisible();

});
