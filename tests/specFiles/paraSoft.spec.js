const { test } = require('../fixtures/dataStoreFixture');
const { request: playwrightRequest } = require('@playwright/test');
const ParaSoftPOManager = require('../pages/ParaSoftPOManager');
const Constants = require('../utils/Constants');
const CommonFunctions = require('../utils/commonFunctions');
const { FindTransactions } = require('../api/FindTransactions');
const path = require('path');
const Logger = require('../utils/Logger');

test.describe.serial('ParaSoft UI and API Flow', () => {

  test('UI Flow: Register User, Open Account, Transfer, Bill Pay', async ({ page, dataStore }) => {
    const paraPOManager = new ParaSoftPOManager(page, dataStore);
    const {
      homePage, registrationPage, landingPage, aboutUsPage, contactPage,
      openNewAccountPage, accountsOverviewPage, transferFundsPage, billPayPage
    } = paraPOManager;

    await test.step('Navigate to ParaBank Application', async () => {
      await homePage.navigateToTheParaBankApplication();
      Logger.info('Navigated to ParaBank Application');
    });

    await test.step('Register New User', async () => {
      await homePage.clickOnRegistrationLinkOnHomePage();
      await registrationPage.validateRegistrationPageTitle();
      await registrationPage.fillRegistrationFormForNewUserLogin();
      await registrationPage.clickOnRegistrationButtonToCreateNewUserLogin();
      await landingPage.validateLandingPageHeader();
      Logger.info('New user registration completed and validated');
    });

    await test.step('Validate Global Links', async () => {
      await landingPage.clickOnHomeButtonLink();
      await landingPage.validateHomePageHeader();
      await landingPage.clickOnAboutUsButtonLink();
      await aboutUsPage.validateAboutUsPageHeader();
      await landingPage.clickOnContactButtonLink();
      await contactPage.validateContactPageHeader();
      Logger.info('Global links validated on landing page');
    });

    await test.step('Get Old Account Details', async () => {
      await landingPage.clickOnAccountsOverviewLinkOnLandingPage();
      await accountsOverviewPage.validateAccountOverviewPageHeader();
      await accountsOverviewPage.getAccountDetailsOnAccountOverviewPage(0, Constants.OLD);
      Logger.info(`OLD Account Number: ${dataStore.get(Constants.OLD_ACCOUNT_NUMBER)} | Amount: ${dataStore.get(Constants.OLD_ACCOUNT_AMOUNT)}`);
    });

    await test.step('Open New Savings Account', async () => {
      await landingPage.clickOnOpenNewAccountLinkOnLandingPage();
      await openNewAccountPage.validateOpenNewAccountPageHeader();
      await openNewAccountPage.selectAccountTypeFromTheDropDown(Constants.SAVINGS);
      await openNewAccountPage.clickOnOpenNewAccountButton();
      await openNewAccountPage.validateOpenedAccountPageHeader();
      await openNewAccountPage.getOpenAccountDetails();
      Logger.info(`Newly Created Account Number: ${dataStore.get(Constants.NEW_ACCOUNT_NUMBER)} | Amount: ${dataStore.get(Constants.NEW_ACCOUNT_AMOUNT)}`);
    });

    await test.step('Validate Account Balances', async () => {
      await landingPage.clickOnAccountsOverviewLinkOnLandingPage();
      await accountsOverviewPage.validateAccountOverviewPageHeader();
      await accountsOverviewPage.validateAmountForAccountOnAccountsOverviewPage(
        dataStore.get(Constants.NEW_ACCOUNT_NUMBER),
        dataStore.get(Constants.NEW_ACCOUNT_AMOUNT)
      );
      Logger.info(`Validated NEW account balance: ${dataStore.get(Constants.NEW_ACCOUNT_AMOUNT)}`);
    });

    await test.step('Transfer Funds from OLD to NEW Account', async () => {
      await landingPage.clickOnTransferFundsLinkOnLandingPage();
      await transferFundsPage.validateTransferFundsPageHeader();
      Logger.info(`Transferring Amount: ${Constants.AMOUNT_USED} From OLD Account: ${dataStore.get(Constants.OLD_ACCOUNT_NUMBER)} To NEW Account: ${dataStore.get(Constants.NEW_ACCOUNT_NUMBER)}`);
      await transferFundsPage.transferAmountFromOneAccountToAnotherAccount(
        CommonFunctions.removeDollar(Constants.AMOUNT_USED),
        dataStore.get(Constants.OLD_ACCOUNT_NUMBER),
        dataStore.get(Constants.NEW_ACCOUNT_NUMBER)
      );
      await transferFundsPage.validateAfterTransferFundsPageHeader();
      Logger.info('Transfer completed and validated');
    });

    await test.step('Bill Pay from OLD Account', async () => {
      await landingPage.clickOnBillPayLinkOnLandingPage();
      await billPayPage.validateBillPayPageHeader();
      Logger.info(`OLD Account ${dataStore.get(Constants.OLD_ACCOUNT_NUMBER)} Amount Before Bill Payment: ${dataStore.get(Constants.OLD_ACCOUNT_AMOUNT)}`);
      await billPayPage.enterDetailsOnBillPayPage(
        CommonFunctions.removeDollar(Constants.AMOUNT_USED),
        dataStore.get(Constants.OLD_ACCOUNT_NUMBER)
      );
      await billPayPage.validateBillPaymentCompletePageHeader();
      Logger.info(`Bill payment completed for account ${dataStore.get(Constants.OLD_ACCOUNT_NUMBER)}`);
    });

    await test.step('Save Authentication State', async () => {
      const authFile = path.join(__dirname, '../playwright/.auth/user.json');
      await page.context().storageState({ path: authFile });
      Logger.info(`Saved storageState to ${authFile}`);
    });

    Logger.info('UI Flow completed successfully');
  });


  test('API Flow: Validate Bill Payment Transaction', { tags: '@API' }, async ({ request, dataStore }) => {

    const authFile = path.join(__dirname, '../playwright/.auth/user.json');

    await test.step('Setup Authenticated API Context', async () => {
      const apiContext = await playwrightRequest.newContext({ storageState: authFile });
      dataStore.set('apiContext', apiContext);
      Logger.info(`API context created using auth file: ${authFile}`);
    });

    await test.step('Retrieve OLD Account and Order Amount', async () => {
      const accountId = dataStore.get(Constants.OLD_ACCOUNT_NUMBER);
      const orderAmount = Number(CommonFunctions.removeDollar(Constants.AMOUNT_USED));
      if (!accountId) throw new Error('OLD_ACCOUNT_NUMBER is missing in dataStore');
      dataStore.set('accountId', accountId);
      dataStore.set('orderAmount', orderAmount);
      Logger.info(`Using OLD_ACCOUNT_NUMBER: ${accountId} and Order Amount: ${orderAmount}`);
    });

    await test.step('Call Find Transaction API and Validate', async () => {
      const apiContext = dataStore.get('apiContext');
      const accountId = dataStore.get('accountId');
      const orderAmount = dataStore.get('orderAmount');

      const findTransactions = new FindTransactions(apiContext);
      Logger.info(`Calling Find Transaction API for accountId=${accountId} and amount=${orderAmount}`);
      await findTransactions.findAndValidateBillToPayTransactionDetails(accountId, orderAmount);
      Logger.info(`Bill Payment transaction validated successfully for accountId=${accountId}`);
    });

  });

});
