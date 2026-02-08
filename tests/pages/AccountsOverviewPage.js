const { expect } = require('@playwright/test');
const AccountsOverviewInfo = require('../pagesInfo/AccountsOverviewInfo');
const autoMethodLogger = require('../utils/autoMethodLogger');
const logger = require('../utils/Logger');

class AccountsOverviewPage {
  constructor(page,dataStore) {
    this.page = page;
    this.dataStore = dataStore;
    const info = AccountsOverviewInfo(page);
    this.selectors = info.selectors;
    this.constants = info.constants;
    this.vars = info.vars;
    autoMethodLogger(this.constructor); // Apply the autoMethodLogger
  }

  async validateAccountOverviewPageHeader() {
    await this.selectors.pageHeader.first().waitFor({
      state: 'visible',
      timeout: this.constants.timeout
    });

    await expect(this.page).toHaveTitle(this.constants.title);
    logger.info("Account Overview Page Header Text: actual : " + await this.selectors.pageHeader.first().textContent() + " expected : " + this.constants.headerText);
    await expect(this.selectors.pageHeader.first()).toHaveText(this.constants.headerText);
  }

  async getAccountDetailsOnAccountOverviewPage(counter, accountName) {
    await this.selectors.accountsTable.locator('tr a').first().waitFor({ state: 'attached' });

    const accountNumber = await this.selectors.accountsTable.locator('tr a').nth(counter).textContent();
    const accountAmount = await this.selectors.accountsTable.locator('tr td:nth-child(2)').nth(counter).textContent();

    logger.info(accountName + " Account Number: " + accountNumber.trim());
    logger.info(accountName + " Account Amount: " + accountAmount.trim());
    this.dataStore.set(accountName + 'AccountNumber', accountNumber.trim());
    this.dataStore.set(accountName + 'AccountAmount', accountAmount.trim());
  }

  async validateAmountForAccountOnAccountsOverviewPage(account, amount) {
    await this.selectors.accountsTable.locator('tr a').first().waitFor({ state: 'attached' });

    const optionsCount = await this.selectors.accountsTable.locator('tr a').count();
    for (let i = 0; i < optionsCount; ++i) {
      const accountNumber = await this.selectors.accountsTable.locator('tr a').nth(i).textContent();
      if (accountNumber.trim() === account) {
        logger.info("Validating Amount for Account Number: " +  accountNumber.trim() + " Expected Amount: " + amount);
        await expect(this.selectors.accountsTable.locator(`tr td:nth-child(2)`).nth(i)).toHaveText(amount);
        break;
      }
    }
  }
}

module.exports = { AccountsOverviewPage };
