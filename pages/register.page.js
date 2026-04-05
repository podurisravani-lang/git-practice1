export class RegisterPage {

constructor(page) {
    this.page = page;
    // Locators

    this.firstName = page.locator('//input[@placeholder="First Name"]');
    this.maleRadio = page.getByLabel('Male', {exact: true});
    this. submitBtn = page. getByRole('button', {name: ' Submit'});

}
async open()
{
    await this.page.goto('https://demo.automationtesting.in/Register.html');
}

async fillFirstName(name) {
  await this.firstName.waitFor({ state: 'visible' });
  await this.firstName.fill(name);
}


 async selectMale()
 {

    await this.maleRadio.check();

 }

 async submitForm()
 {

    await this.submitBtn.click();

 }

}

