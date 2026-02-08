const { expect } = require('@playwright/test');
const TransferFundsInfo = require('../pagesInfo/TransferFundsInfo');
const autoMethodLogger = require('../utils/autoMethodLogger');
const logger = require('../utils/Logger'); 

class TransferFundsPage {
  constructor(page,dataStore) {
    this.page = page;
    this.dataStore = dataStore;

    const info = TransferFundsInfo(page);
    this.selectors = info.selectors;
    this.constants = info.constants;
    this.vars = info.vars;
    autoMethodLogger(this.constructor); // Apply the autoMethodLogger
  }

  async validateTransferFundsPageHeader() {
    await this.selectors.transferFundsHeader.first().waitFor({
      state: 'visible',
      timeout: this.constants.timeout
    });

    logger.info("Transfer Funds Page Title is validated as " + this.constants.transferFundsPageTitle);
    await expect(this.page).toHaveTitle(this.constants.transferFundsPageTitle);
    logger.info("Transfer Funds Page Header Text: Expected : " + this.constants.transferFundsPageHeader);
    logger.info(" Actual : " + await this.selectors.transferFundsHeader.first().textContent());
    await expect(this.selectors.transferFundsHeader.first()).toHaveText(
      this.constants.transferFundsPageHeader
    );
  }

  async transferAmountFromOneAccountToAnotherAccount(amount, fromAccountNumber, toAccountNumber) {
    await this.selectors.fromAccountSelect.waitFor({ state: 'attached' });
    await this.selectors.amountInput.fill(String(amount));
    await this.selectors.fromAccountSelect.selectOption({ value: String(fromAccountNumber) });
    await this.selectors.toAccountSelect.selectOption({ value: String(toAccountNumber) });
    await this.selectors.transferButton.click();
  }

  async validateAfterTransferFundsPageHeader() {
    await this.selectors.transferFundsHeader.nth(1).waitFor({
      state: 'visible',
      timeout: this.constants.timeout
    });

    logger.info("After Transfer Funds Page Title is validated as " + this.constants.transferFundsPageTitle);
    await expect(this.page).toHaveTitle(this.constants.transferFundsPageTitle);
    logger.info("After Transfer Funds Page Header Text: Expected : " + this.constants.afterTransferFundsPageHeader);
    logger.info(" Actual : " + await this.selectors.transferFundsHeader.nth(1).textContent());
    await expect(this.selectors.transferFundsHeader.nth(1)).toHaveText(
      this.constants.afterTransferFundsPageHeader
    );
  }

  async validateTransferAmountMessage(amount, fromAccountNumber, toAccountNumber) {
    const expectedValue = `${amount} has been transferred from account #${fromAccountNumber} to account #${toAccountNumber}.`;
    logger.info("Transfer Amount Message: Expected : " + expectedValue);
    logger.info(" Actual : " + await this.selectors.transferMessage.first().textContent());
    await expect(this.selectors.transferMessage.first()).toContainText(expectedValue);
  }
}

module.exports = { TransferFundsPage };
