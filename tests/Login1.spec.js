import { test , expect } from '@playwright/test';
import { LoginPage} from '../pages/LoginPage';

test ('Login using POM' , async ({page}) => 
{

const login = new LoginPage(page);

  await login.open();
  await login.login('tomsmith', 'SuperSecretPassword!');
  
  const msg = await 
  login.getMessage();

  await expect(msg).toContain('You logged into a secure area');


}



); 