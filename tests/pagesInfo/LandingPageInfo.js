
const LandingPageInfo = (page) => ({

  selectors: {
    welcomePageHeader: page.locator('.title'),
    homeLink: page.locator('#headerPanel .home a'),
    aboutLink: page.locator('#headerPanel .aboutus a'),
    contactLink: page.locator('#headerPanel .contact a'),
    atmServicesLink: page.getByText('ATM Services'),
    newAccountLink: page.getByText('Open New Account'),
    accountsOverviewLink: page.getByText('Accounts Overview'),
    transferFundsLink: page.getByText('Transfer Funds'),
    billPayLink: page.getByText('Bill Pay')
  },

  constants: {
    landingPageTitle: 'ParaBank | Customer Created',
    welcomeHeaderText: 'Welcome ', // Username will be appended dynamically
    timeout: 60000,
    atmServicesText: 'ATM Services'
  },

  vars: {  
  }

});

module.exports = LandingPageInfo;
