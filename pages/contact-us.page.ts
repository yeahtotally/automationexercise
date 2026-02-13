import { Locator, Page } from '@playwright/test';

import { ContactUsInformation } from '../data/test-data';

export class ContactUsPage {
  private page: Page;
  public pageHeading: Locator;
  private name: Locator;
  private email: Locator;
  private subject: Locator;
  private message: Locator;
  private fileChooser: Locator;
  private submitButton: Locator;
  public successMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageHeading = page.getByRole('heading', { name: 'Contact Us' });
    this.name = page.getByTestId('name');
    this.email = page.getByTestId('email');
    this.subject = page.getByTestId('subject');
    this.message = page.getByTestId('message');
    this.fileChooser = page.locator('input[name = "upload_file"]');
    this.submitButton = page.getByTestId('submit-button');
    this.successMessage = page.locator('.status.alert-success');
  }

  async submitForm(info: ContactUsInformation
  ) {
    await this.name.fill(info.name);
    await this.email.fill(info.email);
    await this.subject.fill(info.subject);
    await this.message.fill(info.message);
    await this.fileChooser.setInputFiles(info.filePath);
    this.page.once('dialog', (dialog) => dialog.accept());
    await this.submitButton.click();
  }
}
