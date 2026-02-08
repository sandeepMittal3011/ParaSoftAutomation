const { expect } = require('@playwright/test');
const RegistrationInfo = require('../pagesInfo/RegistrationInfo');
const CommonFunctions = require('../utils/commonFunctions');
const autoMethodLogger = require('../utils/autoMethodLogger');
const logger = require('../utils/Logger');

class RegistrationPage {
  constructor(page,dataStore) {
    this.page = page;
    this.dataStore = dataStore;

    const info = RegistrationInfo(page);
    this.selectors = info.selectors;
    this.constants = info.constants;
    this.vars = info.vars;
    autoMethodLogger(this.constructor); // Apply the autoMethodLogger 
  }

  async validateRegistrationPageTitle() {
    await this.selectors.registrationPageHeader.waitFor({
      state: 'visible',
      timeout: this.constants.timeout
    });
    logger.info("Registration Page Title is validated as " + this.constants.registrationPageTitle);
    await expect(this.page).toHaveTitle(this.constants.registrationPageTitle);
  }

  async fillRegistrationFormForNewUserLogin() {
    logger.info("Registration Page Header Text: Expected : " + this.constants.registrationPageHeader);
    logger.info(" Actual : " + await this.selectors.registrationPageHeader.textContent());
    await expect(this.selectors.registrationPageHeader).toHaveText(
      this.constants.registrationPageHeader
    );

    await this.selectors.firstNameInput.fill(CommonFunctions.createRandomValue(this.vars.defaultUserFirstName));
    await this.selectors.lastNameInput.fill(this.vars.defaultUserLastName);
    await this.selectors.addressInput.fill(this.vars.defaultAddress);
    await this.selectors.cityInput.fill(this.vars.defaultCity);
    await this.selectors.stateInput.fill(this.vars.defaultState);
    await this.selectors.zipCodeInput.fill(this.vars.defaultZipCode);
    await this.selectors.phoneNumberInput.fill(this.vars.defaultPhoneNumber);
    await this.selectors.ssnInput.fill(this.vars.defaultSsn);

    const username = CommonFunctions.createRandomValue('user_');
    const password = CommonFunctions.createRandomValue('pass_');
    // Save the username in
    this.dataStore.set(this.constants.randomUsernameKey, username);
    this.dataStore.set(this.constants.randomPasswordKey, password);
    
    await this.selectors.usernameInput.fill(username);
    await this.selectors.passwordInput.fill(password);
    await this.selectors.repeatedPasswordInput.fill(password);
  }
  
  async clickOnRegistrationButtonToCreateNewUserLogin() {
    await this.selectors.registrationButton.click();
  }
}

module.exports = { RegistrationPage };
