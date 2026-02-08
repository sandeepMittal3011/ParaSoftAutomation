const { expect } = require('@playwright/test');
const HomeInfo = require('../pagesInfo/HomeInfo');
const autoMethodLogger = require('../utils/autoMethodLogger');
const logger = require('../utils/Logger');

class HomePage {
  constructor(page,dataStore) {
    this.page = page;
    this.dataStore = dataStore;
    const info = HomeInfo(page);
    this.selectors = info.selectors;
    this.constants = info.constants;
    this.vars = info.vars;
    autoMethodLogger(this.constructor); // Apply the autoMethodLogger
  }

  async navigateToTheParaBankApplication() {
    await this.page.goto('/');
    await this.selectors.logoText.waitFor({
      state: 'visible',
      timeout: this.constants.timeout
    });
    await expect(this.page).toHaveTitle(this.constants.title);
    logger.info("Home Page Title is validated as " + this.constants.title);
  }
  
  async clickOnRegistrationLinkOnHomePage() {
    await this.selectors.registerLink.click();
  }
}

module.exports = { HomePage };
