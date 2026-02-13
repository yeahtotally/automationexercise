import { Locator, Page } from '@playwright/test';

export class LoginPage {
  private page: Page;
  public signupHeader: Locator;
  private signupForm: Locator;
  private nameField: Locator;
  private emailField: Locator;
  private signupButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.signupHeader = page.getByRole('heading', { name: 'New User Signup!' });
    this.signupForm = page.locator('form').filter({ hasText: 'Signup' });
    this.nameField = this.signupForm.getByPlaceholder('Name');
    this.emailField = this.signupForm.getByPlaceholder('Email Address');
    this.signupButton = this.signupForm.getByRole('button', { name: 'Signup' });
  }

  async signup(name: string, email: string) {
    await this.nameField.fill(name);
    await this.emailField.fill(email);
    await this.signupButton.click();
  }
}
