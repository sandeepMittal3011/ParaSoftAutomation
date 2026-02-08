const AccountsOverviewInfo = (page) => ({
  selectors: {
    pageHeader: page.locator('.title'),
    accountsTable: page.locator('#accountTable tbody'),
  },

  constants: {
    title: 'ParaBank | Accounts Overview',
    headerText: 'Accounts Overview',
    timeout: 60000
  },
  
  vars: {
  }
});

module.exports = AccountsOverviewInfo;
