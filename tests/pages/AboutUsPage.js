const { expect } = require('@playwright/test');
const AboutUsInfo = require('../pagesInfo/AboutUsInfo');
const autoMethodLogger = require('../utils/autoMethodLogger');
const logger = require('../utils/Logger');

class AboutUsPage {
  constructor(page,dataStore) {
    this.page = page;
    this.dataStore = dataStore;
    const info = AboutUsInfo(page);
    this.selectors = info.selectors;
    this.constants = info.constants;
    this.vars = info.vars;
    autoMethodLogger(this.constructor); // Apply the autoMethodLogger
  }

  async validateAboutUsPageHeader() {
    await this.selectors.pageHeader.waitFor({
      state: 'visible',
      timeout: this.constants.timeout
    });

    await expect(this.page).toHaveTitle(this.constants.title);
    logger.info("About Us Page Header Text: actual : " + await this.selectors.pageHeader.textContent() + " expected : " + this.constants.headerText);
    await expect(this.selectors.pageHeader).toHaveText(this.constants.headerText);
  }
}

module.exports = { AboutUsPage };
