export class LoginPage {

  constructor(page) {
    this.page = page;

    // Locators
    this.username = page.locator('#username');
    this.password = page.locator('#password');
    this.loginBtn = page.locator('button[type="submit"]');
    this.message = page.locator('#flash');
  }

  async open() {
    await this.page.goto('https://the-internet.herokuapp.com/login');
  }

  async login(user, pass) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginBtn.click();
  }

  async getMessage() {
    return await this.message.textContent();
  }
}
