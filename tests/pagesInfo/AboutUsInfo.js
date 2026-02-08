const AboutUsInfo = (page) => ({
  selectors: {
    pageHeader: page.locator('.title')
  },

  constants: {
    title: 'ParaBank | About Us',
    headerText: 'ParaSoft Demo Website',
    timeout: 60000
  },
  vars: {  
  }
});

module.exports = AboutUsInfo;
