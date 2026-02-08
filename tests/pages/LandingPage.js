const { expect } = require('@playwright/test');
const LandingPageInfo = require('../pagesInfo/LandingPageInfo');
const autoMethodLogger = require('../utils/autoMethodLogger');
const logger = require('../utils/Logger')


class LandingPage {
  constructor(page,dataStore) {
    this.page = page;
    this.dataStore = dataStore;

    const info = LandingPageInfo(page);
    this.selectors = info.selectors;
    this.constants = info.constants;
    this.vars = info.vars;
    autoMethodLogger(this.constructor); // Apply the autoMethodLogger
  }

  async validateLandingPageHeader(username = 'USERNAME') {
    await this.selectors.welcomePageHeader.waitFor({
      state: 'visible',
      timeout: this.constants.timeout
    });

    await expect(this.page).toHaveTitle(this.constants.landingPageTitle);
    logger.info("Landing Page Title is validated as " + this.constants.landingPageTitle);
    logger.info("Welcome Header Text: actual : " + this.constants.welcomeHeaderText + " expected : " + this.dataStore.get(username));
    await expect(this.selectors.welcomePageHeader).toHaveText(
      this.constants.welcomeHeaderText + this.dataStore.get(username)
    );
  }

  async clickOnHomeButtonLink() {
    await this.selectors.homeLink.waitFor({ state: 'visible' });
    await this.selectors.homeLink.click();
  }

  async clickOnAboutUsButtonLink() {
    await this.selectors.aboutLink.click();
  }

  async clickOnContactButtonLink() {
    await this.selectors.contactLink.click();
  }

  async validateHomePageHeader() {
    await this.selectors.atmServicesLink.waitFor();
    logger.info("ATM Services Link Text: actual : " + await this.selectors.atmServicesLink.textContent() + " expected : " + this.constants.atmServicesText);
    await expect(this.selectors.atmServicesLink).toHaveText(this.constants.atmServicesText);
  }

  async clickOnOpenNewAccountLinkOnLandingPage() {
    await this.selectors.newAccountLink.click();
  }

  async clickOnAccountsOverviewLinkOnLandingPage() {
    await this.selectors.accountsOverviewLink.click();
  }

  async clickOnTransferFundsLinkOnLandingPage() {
    await this.selectors.transferFundsLink.click();
  }

  async clickOnBillPayLinkOnLandingPage() {
    await this.selectors.billPayLink.click();
  }
}

module.exports = { LandingPage };
