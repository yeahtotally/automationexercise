import { test as base } from '@playwright/test';

import { AccountCreatedPage } from '../pages/account-created.page';
import { ContactUsPage } from '../pages/contact-us.page';
import { LoginPage } from '../pages/login.page';
import { NavigationPage } from '../pages/navigation.page';
import { ProductsPage } from '../pages/products.page';
import { SignupPage } from '../pages/signup.page';
import { ViewCartPage } from '../pages/view-cart.page';

type PageFixtures = {
  navigationPage: NavigationPage;
  loginPage: LoginPage;
  signupPage: SignupPage;
  accountCreatedPage: AccountCreatedPage;
  productsPage: ProductsPage;
  viewCartPage: ViewCartPage;
  contactUsPage: ContactUsPage;
};

const pageFixtures = base.extend<PageFixtures>({
  page: async ({ page }, use) => {
    await page.route('**/*', (route) => {
    const url = route.request().url();
    if (
      url.includes('doubleclick.net') ||
      url.includes('googlesyndication.com') ||
      url.includes('googleadservices.com') ||
      url.includes('googletagmanager.com') ||
      url.includes('google-analytics.com') ||
      url.includes('adsystem.com') ||
      url.includes('securepubads') ||
      url.includes('/pagead/') ||
      url.includes('google_vignette')
    ) {
      return route.abort();
    }

    return route.continue();
  });
  await use(page);
  },
  navigationPage: async ({ page }, use) => {
    const navigationPage = new NavigationPage(page);
    await use(navigationPage);
  },
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
  signupPage: async ({ page }, use) => {
    const signupPage = new SignupPage(page);
    await use(signupPage);
  },
  accountCreatedPage: async ({ page }, use) => {
    const accountCreatedPage = new AccountCreatedPage(page);
    await use(accountCreatedPage);
  },
  productsPage: async ({ page }, use) => {
    const productsPage = new ProductsPage(page);
    await use(productsPage);
  },
  viewCartPage: async ({ page }, use) => {
    const viewCartPage = new ViewCartPage(page);
    await use(viewCartPage);
  },
  contactUsPage: async ({ page }, use) => {
    const contactUsPage = new ContactUsPage(page);
    await use(contactUsPage);
  },
});

export const test = pageFixtures;
export const {expect} = pageFixtures;
