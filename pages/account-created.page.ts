import { Locator, Page } from '@playwright/test';

export class AccountCreatedPage {
  private page: Page;
  public successMessage: Locator;
  private continueButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.successMessage = page.getByTestId('account-created');
    this.continueButton = page.getByTestId('continue-button');
  }

  async clickContinue() {
    await this.continueButton.click();
  }
}
