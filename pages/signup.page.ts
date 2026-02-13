import { Locator, Page } from '@playwright/test';

import { UserInformation } from '../data/test-data';

export class SignupPage {
  private page: Page;
  public name: Locator;
  public email: Locator;
  private password: Locator;
  private createAccountButton: Locator;
  private dayOfBirth: Locator;
  private monthOfBirth: Locator;
  private yearOfBirth: Locator;
  private specialOffers: Locator;
  private firstName: Locator;
  private lastName: Locator;
  private address: Locator;
  private country: Locator;
  private state: Locator;
  private city: Locator;
  private zipcode: Locator;
  private mobileNumber: Locator;

  constructor(page: Page) {
    this.page = page;
    this.name = page.getByTestId('name');
    this.email = page.getByTestId('email');
    this.password = page.getByTestId('password');
    this.dayOfBirth = page.getByTestId('days');
    this.monthOfBirth = page.getByTestId('months');
    this.yearOfBirth = page.getByTestId('years');
    this.specialOffers = page.getByRole('checkbox', { name: 'Receive special offers from' });
    this.firstName = page.getByTestId('first_name');
    this.lastName = page.getByTestId('last_name');
    this.address = page.getByTestId('address');
    this.country = page.getByTestId('country');
    this.state = page.getByTestId('state');
    this.city = page.getByTestId('city');
    this.zipcode = page.getByTestId('zipcode');
    this.mobileNumber = page.getByTestId('mobile_number');
    this.createAccountButton = page.getByRole('button', { name: 'Create Account' });
  }

  async createAccount(info: UserInformation) {
    await this.page.getByRole('radio', { name: info.title, exact: true }).check();
    await this.password.fill(info.password);
    await this.dayOfBirth.selectOption(info.dayOfBirth);
    await this.monthOfBirth.selectOption(info.monthOfBirth);
    await this.yearOfBirth.selectOption(info.yearOfBirth);
    await this.specialOffers.check();
    await this.firstName.fill(info.firstName);
    await this.lastName.fill(info.lastName);
    await this.address.fill(info.address);
    await this.country.selectOption(info.country);
    await this.state.fill(info.state);
    await this.city.fill(info.city);
    await this.zipcode.fill(info.zipcode);
    await this.mobileNumber.fill(info.mobileNumber);
    await this.createAccountButton.click();
  }
}
