import { TEST_DATA } from '../../data/test-data';
import { TEST_MESSAGES } from '../../data/test-messages';
import { expect,test } from '../../helpers/fixtures';


test.describe('Contact us tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });
  test('[AU-5] Contact us - Should submit a message via Contact Us form', async ({
    page,
    navigationPage,
    contactUsPage,
  }) => {
    await navigationPage.navigateTo('Contact us');
    await expect(page).toHaveURL(/contact_us/);
    await page.waitForLoadState('networkidle');
    await contactUsPage.submitForm(TEST_DATA.contactUsInformation
    );
    await expect(contactUsPage.successMessage).toHaveText(TEST_MESSAGES.contactUs.successMessage);
  });
});
