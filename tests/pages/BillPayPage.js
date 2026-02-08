const { expect } = require('@playwright/test');
const BillPayPageInfo = require('../pagesInfo/BillPayPageInfo.js');
const autoMethodLogger = require('../utils/autoMethodLogger');
const logger = require('../utils/Logger');

class BillPayPage {
  constructor(page,dataStore) {
    this.page = page;
    this.dataStore = dataStore;

    const info = BillPayPageInfo(page);
    this.selectors = info.selectors;
    this.constants = info.constants;
    this.vars = info.vars;
    autoMethodLogger(this.constructor); // Apply the autoMethodLogger
  }

  async validateBillPayPageHeader() {
    await this.selectors.pageHeader.first().waitFor({
      state: 'visible',
      timeout: this.constants.timeout
    });

    await expect(this.page).toHaveTitle(this.constants.pageTitle);
    logger.info("Bill Pay Page Header Text: actual : " + await this.selectors.pageHeader.first().textContent() + " expected : " + this.constants.pageHeaderText);
    await expect(this.selectors.pageHeader.first()).toHaveText(this.constants.pageHeaderText);
  }

  async enterDetailsOnBillPayPage(amount, fromAccountNumber) {
    await this.selectors.payeeNameTextBox.fill(this.constants.payeeName);
    await this.selectors.addressTextBox.fill(this.vars.address);
    await this.selectors.cityTextBox.fill(this.vars.city);
    await this.selectors.stateTextBox.fill(this.vars.state);
    await this.selectors.zipcodeTextBox.fill(this.vars.zipCode);
    await this.selectors.phoneNumberTextBox.fill(this.vars.phoneNumber);
    await this.selectors.accountNumberTextBox.fill(this.vars.accountNumber);
    await this.selectors.verifyAccountNumberTextBox.fill(this.vars.accountNumber);
    await this.selectors.amountTextBox.fill(String(amount));
    await this.selectors.fromAccountSelectBox.selectOption({ value: String(fromAccountNumber) });
    await this.selectors.sendPaymentButton.scrollIntoViewIfNeeded();
    await this.selectors.sendPaymentButton.click();
  }

  async validateBillPaymentCompletePageHeader() {
    await this.selectors.pageHeader.nth(1).waitFor({
      state: 'visible',
      timeout: this.constants.timeout
    });

    await expect(this.page).toHaveTitle(this.constants.billPaymentCompletePageTitle);
    logger.info("Bill Payment Complete Page Header Text: actual : " + await this.selectors.pageHeader.nth(1).textContent() + " expected : " + this.constants.billPaymentCompleteHeaderText);
    await expect(this.selectors.pageHeader.nth(1)).toHaveText(this.constants.billPaymentCompleteHeaderText);
  }

  async validateBillPaymentCompleteMessage(amount, fromAccountNumber) {
    const expectedValue = `Bill Payment to ${this.constants.payeeName} in the amount of ${amount} from account ${fromAccountNumber} was successful.`;
    logger.info("Bill Payment Complete Message: actual : " + await this.selectors.billToPayMessage.first().textContent() + " expected : " + expectedValue);
    await expect(this.selectors.billToPayMessage.first()).toContainText(expectedValue);
  }
}

module.exports = { BillPayPage };
