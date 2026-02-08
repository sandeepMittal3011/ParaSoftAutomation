class CommonFunctions {
 
  static createRandomValue(prefix = '', max = 1000) {
    return `${prefix}${Math.floor(Math.random() * max)}`;
  }

  static addAmounts(amount1, amount2) {
    return this.formatCurrency(
      this.removeDollar(amount1) + this.removeDollar(amount2)
    );
  }

  static subtractAmounts(amount1, amount2) {
    return this.formatCurrency(
      this.removeDollar(amount1) - this.removeDollar(amount2)
    );
  }

  static removeDollar(amount) {
    if (typeof amount !== 'string') return Number(amount) || 0;
    return Number(amount.replace('$', '')) || 0;
  }

  static formatCurrency(value) {
    return `$${Number(value).toFixed(2)}`;
  }
}

module.exports = CommonFunctions;
