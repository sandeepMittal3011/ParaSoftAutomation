// HomeInfo.js
// PageInfo for Home page
// Includes: selectors, constants, vars
// Pass Playwright page to create locators

const HomeInfo = (page) => ({

  selectors: {
    logoText: page.locator('.caption'),
    registerLink: page.getByText('Register')
  },

  constants: {
    title: 'ParaBank | Welcome | Online Banking',
    timeout: 60000
  },

  vars: {  
  }

});

module.exports = HomeInfo;
