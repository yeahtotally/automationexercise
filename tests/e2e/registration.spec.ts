import { TEST_DATA } from '../../data/test-data';
import { TEST_MESSAGES } from '../../data/test-messages';
import { expect,test } from '../../helpers/fixtures';

test.describe('Registration tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });
  test.afterEach(async ({ navigationPage }) => {
    await navigationPage.deleteAccount();
  });
  test('[AU-1] Registration - Should register a new user successfully', async ({
    page,
    navigationPage,
    loginPage,
    signupPage,
    accountCreatedPage,
  }) => {
    await navigationPage.navigateTo('Signup / Login');
    await expect(loginPage.signupHeader).toBeVisible();
    await loginPage.signup(TEST_DATA.userInformation.firstName, TEST_DATA.userInformation.email);

    await expect(page).toHaveURL(/signup/);
    await expect(signupPage.name).toHaveValue(TEST_DATA.userInformation.firstName);
    await expect(signupPage.email).toHaveValue(TEST_DATA.userInformation.email);
    await signupPage.createAccount(TEST_DATA.userInformation);

    await expect(page).toHaveURL(/account_created/);
    await expect(accountCreatedPage.successMessage).toHaveText(
      TEST_MESSAGES.registration.successfullyCreatedAccount
    );
    await accountCreatedPage.clickContinue();
    await expect(page).toHaveURL('/');
    const loggedInInformation = 'Logged in as ' + TEST_DATA.userInformation.firstName;
    expect(navigationPage.getNavigationItem(loggedInInformation)).toBeVisible();
  });
});
