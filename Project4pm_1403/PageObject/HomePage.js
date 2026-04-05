exports.HomePage = class HomePage {

constructor(page){
   this.page = page;
   this.signupLink = page.getByRole('link',{name:'Register'});
}

async goto(){
   await this.page.goto('https://www.saucedemo.com');
}

async clickSignup(){
   await this.signupLink.click();
}

}