import {test , expect } from   '@playwright/test';
test ('country dropdown - non select ' ,async ({page }) => {

await page.goto ('https://demo.automationtesting.in/Register.html', {


    waitUntil: 'domcontentloaded',
});

//clibox cuntry dropdown

await page.locator ("//span[@role='combobox']").click();

//Type country name in search box

await page.locator ("//input[@type='search']").fill('india');

//select country frm list

const countryOption= page.locator ("//li[contains(text(),'India')]");
await  countryOption.waitFor({state: 'visible'});

await countryOption.click();

await page.waitForTimeout(3000);

});


