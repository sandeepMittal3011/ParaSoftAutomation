const BillPayPageInfo = (page) => ({

  selectors: {
    pageHeader: page.locator('.title'),
    payeeNameTextBox: page.locator("[name='payee.name']"),
    addressTextBox: page.locator("[name='payee.address.street']"),
    cityTextBox: page.locator("[name='payee.address.city']"),
    stateTextBox: page.locator("[name='payee.address.state']"),
    zipcodeTextBox: page.locator("[name='payee.address.zipCode']"),
    phoneNumberTextBox: page.locator("[name='payee.phoneNumber']"),
    accountNumberTextBox: page.locator("[name='payee.accountNumber']"),
    verifyAccountNumberTextBox: page.locator("[name='verifyAccount']"),
    amountTextBox: page.locator("[name='amount']"),
    fromAccountSelectBox: page.locator("[name='fromAccountId']"),
    sendPaymentButton: page.locator("input[value='Send Payment']"),
    billToPayMessage: page.locator("#billpayResult p")
  },

  constants: {
    pageTitle: 'ParaBank | Bill Pay',
    pageHeaderText: 'Bill Payment Service',
    billPaymentCompletePageTitle: 'ParaBank | Bill Payment Complete',
    billPaymentCompleteHeaderText: 'Bill Payment Complete',
    timeout: 60000,
    payeeName: 'John Doe' // replacing Constants.PAYEE_NAME
  },

  vars: {
    address: '123 Main St',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    phoneNumber: '123-456-7890',
    accountNumber: '987654'
  }
});

module.exports = BillPayPageInfo;
