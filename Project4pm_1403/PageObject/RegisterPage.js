exports.RegistrationPage = class RegistrationPage {

constructor(page){
 this.page = page;

 this.firstName = page.locator('#customer\\.firstName');
 this.lastName = page.locator('#customer\\.lastName');
 this.address = page.locator('#customer\\.address\\.street');
 this.city = page.locator('#customer\\.address\\.city');
 this.state = page.locator('#customer\\.address\\.state');
 this.zipCode = page.locator('#customer\\.address\\.zipCode');
 this.phone = page.locator('#customer\\.phoneNumber');
 this.ssn = page.locator('#customer\\.ssn');
 this.username = page.locator('#customer\\.username');
 this.password = page.locator('#customer\\.password');
 this.confirmPassword = page.locator('#repeatedPassword');
 this.registerButton = page.getByRole('button',{name:'Register'});
}

async registerNewUser(fname,lname,address,city,state,zipCode,phone,ssn,username,password){

 await this.firstName.fill(fname);
 await this.lastName.fill(lname);
 await this.address.fill(address);
 await this.city.fill(city);
 await this.state.fill(state);
 await this.zipCode.fill(zipCode);
 await this.phone.fill(phone);
 await this.ssn.fill(ssn);
 await this.username.fill(username);
 await this.password.fill(password);
 await this.confirmPassword.fill(password);
 await this.registerButton.click();

}

}