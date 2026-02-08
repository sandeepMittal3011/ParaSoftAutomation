// ContactInfo.js
// PageInfo for Contact page
// Includes: selectors, constants, vars
// Pass Playwright page to create locators

const ContactPageInfo = (page) => ({
  
  selectors: {
    pageHeader: page.locator('.title')
  },

  constants: {
    title: 'ParaBank | Customer Care',
    headerText: 'Customer Care',
    timeout: 60000
  },

  vars: {  
  }
});

module.exports = ContactPageInfo;
