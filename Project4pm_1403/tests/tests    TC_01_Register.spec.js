import {test, expect} from '@playwright/test'
import {RegistrationPage} from '../PageObject/RegisterPage'
import {HomePage} from '../PageObject/HomePage'

test('Login Test', async({page})=>
  {

 await page.goto('https://www.saucedemo.com');
 await page.fill('#user-name','standard_user');
  await page.fill('#password','secret_sauce');
  await page.click('#login-button');
  

 await expect(page.locator('.title')).toHaveText('Products');


});
