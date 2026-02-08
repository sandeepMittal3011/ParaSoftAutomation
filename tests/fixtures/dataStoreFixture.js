const { test: base } = require('@playwright/test');

class DataStore {
  constructor() {
    this.store = new Map();
  }

  set(key, value) {
    this.store.set(key, value);
  }

  get(key) {
    return this.store.get(key);
  }
}

const sharedDataStore = new DataStore();

const test = base.extend({
  dataStore: async ({}, use) => {
    await use(sharedDataStore);
  },

});


module.exports = { test, expect: test.expect };
