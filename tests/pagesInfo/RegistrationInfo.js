
const RegistrationInfo = (page) => ({

  selectors: {
    registrationPageHeader: page.locator('.title'),
    firstNameInput: page.locator('#customer\\.firstName'),
    lastNameInput: page.locator('#customer\\.lastName'),
    addressInput: page.locator('#customer\\.address\\.street'),
    cityInput: page.locator('#customer\\.address\\.city'),
    stateInput: page.locator('#customer\\.address\\.state'),
    zipCodeInput: page.locator('#customer\\.address\\.zipCode'),
    phoneNumberInput: page.locator('#customer\\.phoneNumber'),
    ssnInput: page.locator('#customer\\.ssn'),
    usernameInput: page.locator('#customer\\.username'),
    passwordInput: page.locator('#customer\\.password'),
    repeatedPasswordInput: page.locator('#repeatedPassword'),
    registrationButton: page.locator("input[value='Register']")
  },

  constants: {
    registrationPageTitle: 'ParaBank | Register for Free Online Account Access',
    registrationPageHeader: 'Signing up is easy!',
    timeout: 60000,
    randomUsernameKey: 'USERNAME',
    randomPasswordKey: 'PASSWORD'
  },

  vars: {
    defaultUserFirstName: 'John',
    defaultUserLastName: 'Doe',
    defaultAddress: '123 Main St',
    defaultCity: 'Anytown',
    defaultState: 'CA',
    defaultZipCode: '12345',
    defaultPhoneNumber: '123-456-7890',
    defaultSsn: '123-45-6789'
  }
});

module.exports = RegistrationInfo;
