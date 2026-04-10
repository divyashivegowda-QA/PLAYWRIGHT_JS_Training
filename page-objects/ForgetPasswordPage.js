//import { expect, Locator, Page } from '@playwright/test'
import { expect, Locator, Page } from '@playwright/test';
import { AbstractPage } from './AbstractPage';

export class ForgotPassword extends AbstractPage {
//exports.LoginPage = class LoginPage {
  // Define selectors
  // readonly page: Page
  emailInput = Locator
  sendPasswordButton = Locator
  forgottenPwdTitletext = Locator
  forgottenPwdtext = Locator
  // Init selectors using constructor
  constructor(page = Page) {
    // this.page = page
    super(page)
    this.emailInput = page.getByRole('textbox', { name: 'Email' })
    this.sendPasswordButton = page.getByRole('button')
    this.forgottenPwdTitletext = page.getByRole('heading', { name: 'Forgotten Password' }) 
    this.forgottenPwdtext = page.getByText('So you forgot your password? Give us your email address and we will email it to you.', { exact: true })
  }

  // Define login page methods
  async assertforgottenPwdTitletext() {
    await expect(this.forgottenPwdTitletext).tobevisible();
  }
  
  async assertforgottenPwdtext() {
    await expect(this.forgottenPwdtext).tobevisible();
  }
  async assertenterEmail(email) {
    await this.emailInput.type(email) 
   
  }

   async assertclickOnSendPasswordbtn() {
    await this.sendPasswordButton.click()
    
  }

  async clickonForgetPasswordLink() {
    await this.Forgetpassword.click()
  }
}


  // async snapshotLoginForm() {
  //   await expect(this.page.screenshot()).toMatchSnapshot('login-form.png')
  // }

  // async snapshotErrorMessage() {
  //   await expect(this.errorMessage.screenshot()).toMatchSnapshot('login-error.png')
  // }

   // async enterUserName(username = string) {
  //   await this.usernameInput.type(username)
  // }
  
  // async enterPassword(password = string) {
  //   await this.passwordInput.type(password)
  // }

  // async clickOnSignInButton() {
  //   await this.submitButton.click()
  // }