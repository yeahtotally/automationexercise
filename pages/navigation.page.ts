import { Locator, Page } from '@playwright/test';

export type NavItem =
  | 'Home'
  | 'Products'
  | 'Cart'
  | 'Signup / Login'
  | 'Test Cases'
  | 'API Testing'
  | 'Video Tutorials'
  | 'Contact us';

export class NavigationPage {
  private page: Page;
  private deleteAccountLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.deleteAccountLink = page.getByRole('link').filter({ hasText: 'Delete Account' });
  }

  async navigateTo(navItem: NavItem) {
    await this.page.getByRole('link').filter({ hasText: navItem }).click();
  }

  getNavigationItem(itemName: string) {
    return this.page.getByText(itemName);
  }

  async deleteAccount() {
    await this.deleteAccountLink.click();
  }
}
