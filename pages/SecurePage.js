export class SecurePage {

  constructor(page) {
    this.page = page;
    this.successMessage = page.locator('#flash');
    this.logoutBtn = page.locator('a[href="/logout"]');
  }

  async getSuccessMessage() {
    return await this.successMessage.textContent();
  }

  async logout() {
    await this.logoutBtn.click();
  }
}
