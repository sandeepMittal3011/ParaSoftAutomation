
const OpenNewAccountInfo = (page) => ({

  selectors: {
    openNewAccountHeader: page.locator('.title'),
    accountTypeSelect: page.locator('#type'),
    openNewAccountButton: page.locator("input[value='Open New Account']"),
    openedAccountHeader: page.locator('.title'),
    openAccountResult: page.locator('#openAccountResult'),
    accountNumberLink: page.locator('#newAccountId')
  },

  constants: {
    openNewAccountPageTitle: 'ParaBank | Open Account',
    openNewAccountPageHeader: 'Open New Account',
    openedAccountPageHeader: 'Account Opened!',
    congratulationMessage: 'Congratulations, your account is now open.',
    newAccountNumberKey: 'newAccountNumber',
    newAccountAmountKey: 'newAccountAmount',
    defaultAccountAmount: '$100.00',
    timeout: 60000
  },

  vars: {  
  }

});

module.exports = OpenNewAccountInfo;
