const { expect } = require('@playwright/test');
const Constants = require('../utils/Constants');
const logger = require('../utils/Logger');
const loginAuth = require('../playwright/.auth/user.json');

class FindTransactions {
 
  constructor(apiContext) {
    if (!apiContext) throw new Error('API context is required to initialize FindTransaction');
    this.apiContext = apiContext;
  }

  async findAndValidateBillToPayTransactionDetails(accountId, orderAmount) {
    if (!accountId) throw new Error('accountId is missing.');
    if (orderAmount === undefined || orderAmount === null) throw new Error('orderAmount is missing.');

    logger.info(`Calling Find Transaction API with accountId=${accountId}, amount=${orderAmount}`);

    const response = await this.apiContext.get(
      `https://parabank.parasoft.com/parabank/services_proxy/bank/accounts/${accountId}/transactions/amount/${orderAmount}`,
      {
        headers: {
          Cookie: `JSESSIONID=${loginAuth.cookies[0].value}`,
        },
      }
    );

    logger.info(`Find Transaction API Status: ${response.status()}`);

    expect(response.ok(), `Find Transaction API failed. Status: ${response.status()}`).toBeTruthy();

    const responseJson = await response.json();

    logger.info(`Find Transaction API Response: ${JSON.stringify(responseJson, null, 2)}`);

    if (!responseJson || responseJson.length === 0) {
      throw new Error(`No transactions found for accountId=${accountId} and amount=${orderAmount}`);
    }

    const matchingTransaction = responseJson.find(
      (txn) => txn.description && txn.description.includes(Constants.BILL_PAYMENT_TO)
    );

    if (!matchingTransaction) {
      throw new Error(
        `Transaction with description containing '${Constants.BILL_PAYMENT_TO}' not found`
      );
    }

    logger.info(`Matching Bill Payment transaction found. Validating details...`);

    expect(Number(matchingTransaction.accountId)).toBe(Number(accountId));
    expect(matchingTransaction.type).toBe(Constants.DEBIT);
    expect(Number(matchingTransaction.amount)).toBe(Number(orderAmount));

    logger.info(`Bill Payment transaction validated successfully for accountId=${accountId}`);
  }
}

module.exports = { FindTransactions };
