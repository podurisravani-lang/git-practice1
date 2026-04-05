export class LoginPage {

  constructor(page) {
    this.page = page;   // ✅ VERY IMPORTANT
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com');
  }

  async login(username, password) {
    await this.page.fill('#user-name', username);
    await this.page.fill('#password', password);
    await this.page.click('#login-button');
  }

  async verifyLoginSuccess() {
    await this.page.locator('.title').isVisible();
  }

  async verifyLoginError() {
    await this.page.locator('[data-test="error"]').isVisible();
  }
}