const { expect } = require('@playwright/test');
const OpenNewAccountInfo = require('../pagesInfo/OpenNewAccountInfo');
const autoMethodLogger = require('../utils/autoMethodLogger');
const logger = require('../utils/Logger');


class OpenNewAccountPage {
  constructor(page,dataStore) {
    this.page = page;
    this.dataStore = dataStore;

    const info = OpenNewAccountInfo(page);
    this.selectors = info.selectors;
    this.constants = info.constants;
    this.vars = info.vars;
    autoMethodLogger(this.constructor); 
  }

  async validateOpenNewAccountPageHeader() {
    await this.selectors.openNewAccountHeader.first().waitFor({
      state: 'visible',
      timeout: this.constants.timeout
    });

    logger.info("Open New Account Page Title is validated as " + this.constants.openNewAccountPageTitle);
    await expect(this.page).toHaveTitle(this.constants.openNewAccountPageTitle);
    logger.info("Open New Account Page Header Text: Expected : " + this.constants.openNewAccountPageHeader);
    logger.info(" Actual : " + await this.selectors.openNewAccountHeader.first().textContent());
    await expect(this.selectors.openNewAccountHeader.first()).toHaveText(
      this.constants.openNewAccountPageHeader
    );
  }

  async selectAccountTypeFromTheDropDown(accountName) {
    await this.selectors.accountTypeSelect.selectOption(accountName);
  }

  async clickOnOpenNewAccountButton() {
    await this.selectors.accountTypeSelect.waitFor({ state: 'attached' });
    await this.page.waitForTimeout(4000);
    await this.selectors.openNewAccountButton.click();
  }

  async validateOpenedAccountPageHeader() {
    await this.selectors.openedAccountHeader.nth(1).waitFor({
      state: 'visible',
      timeout: this.constants.timeout
    });

    logger.info("Opened Account Page Title is validated as " + this.constants.openNewAccountPageTitle);
    await expect(this.page).toHaveTitle(this.constants.openNewAccountPageTitle);
    logger.info("Opened Account Page Header Text: Expected : " + this.constants.openedAccountPageHeader);
    logger.info(" Actual : " + await this.selectors.openedAccountHeader.nth(1).textContent());
    await expect(this.selectors.openedAccountHeader.nth(1)).toHaveText(
      this.constants.openedAccountPageHeader
    );
  }

  async validateOpenedAccountTextMessage() {
    await this.selectors.openAccountResult.waitFor({ state: 'visible' });
    await expect(this.selectors.openAccountResult).toBeVisible();
    logger.info("Opened Account Text Message: Expected : " + this.constants.congratulationMessage);
    logger.info(" Actual : " + await this.selectors.openAccountResult.locator('p').first().textContent());
    await expect(this.selectors.openAccountResult.locator('p').first()).toHaveText(
      this.constants.congratulationMessage
    );
  }

  async getOpenAccountDetails() {
    const accountNumber = await this.selectors.accountNumberLink.textContent();
    logger.info("Newly Opened Account Number is : " + accountNumber.trim());
    this.dataStore.set(this.constants.newAccountNumberKey, accountNumber.trim());
    this.dataStore.set(this.constants.newAccountAmountKey, this.constants.defaultAccountAmount);
  }
}

module.exports = { OpenNewAccountPage };
