const TransferFundsInfo = (page) => ({

  selectors: {
    transferFundsHeader: page.locator('.title'),
    fromAccountSelect: page.locator('#fromAccountId'),
    toAccountSelect: page.locator('#toAccountId'),
    amountInput: page.locator('#amount'),
    transferButton: page.locator("input[value='Transfer']"),
    transferCompletedHeader: page.locator('#showResult .title'),
    transferMessage: page.locator('#showResult p')
  },

  constants: {
    transferFundsPageTitle: 'ParaBank | Transfer Funds',
    transferFundsPageHeader: 'Transfer Funds',
    afterTransferFundsPageHeader: 'Transfer Complete!',
    timeout: 60000
  },

  vars: {  
  }

});

module.exports = TransferFundsInfo;
