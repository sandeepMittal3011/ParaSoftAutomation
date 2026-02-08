const Logger = require('./Logger');

function autoMethodLogger(PageClass) {
  if (PageClass.__isLogged) return;
  PageClass.__isLogged = true;

  const className = PageClass.name;

  Object.getOwnPropertyNames(PageClass.prototype).forEach(methodName => {
    const originalMethod = PageClass.prototype[methodName];

    if (methodName === 'constructor' || typeof originalMethod !== 'function') {
      return;
    }

    PageClass.prototype[methodName] = async function (...args) {
      const start = Date.now();
      Logger.info(`➡️ Entering ${className}.${methodName}`);

      try {
        const result = await originalMethod.apply(this, args);
        Logger.info(
          `Exiting ${className}.${methodName} | ${Date.now() - start} ms`
        );
        return result;
      } catch (error) {
        Logger.error(
          `Error in ${className}.${methodName} | ${Date.now() - start} ms | ${error.message}`
        );
        throw error;
      }
    };
  });
}

module.exports = autoMethodLogger;
