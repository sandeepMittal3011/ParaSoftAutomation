const { expect } = require('@playwright/test');
const ContactPageInfo = require('../pagesInfo/ContactPageInfo.js');
const autoMethodLogger = require('../utils/autoMethodLogger');
const logger = require('../utils/Logger');

class ContactPage {
  constructor(page,dataStore) {
    this.page = page;
    this.dataStore = dataStore;

    const info = ContactPageInfo(page);
    this.selectors = info.selectors;
    this.constants = info.constants;
    this.vars = info.vars;
    autoMethodLogger(this.constructor); // Apply the autoMethodLogger
  }

  async validateContactPageHeader() {
    await this.selectors.pageHeader.waitFor({
      state: 'visible',
      timeout: this.constants.timeout
    });

    await expect(this.page).toHaveTitle(this.constants.title);
    logger.info(`Contact Page Title is validated as ${this.constants.title}`);
    logger.info(`Validating Contact Page Header Text: Expected - ${this.constants.headerText}`);
    logger.info(`Actual - ${await this.selectors.pageHeader.textContent()}`); 
    await expect(this.selectors.pageHeader).toHaveText(this.constants.headerText);
  }
}

module.exports = { ContactPage };
