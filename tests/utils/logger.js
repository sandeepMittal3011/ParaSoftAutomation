const fs = require('fs');
const path = require('path');

const logsDir = path.join(__dirname, '../logs');
if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir);

const logFile = path.join(
  logsDir,
  `execution_${new Date().toISOString().slice(0, 10)}.log`
);

class Logger {
  static write(level, message) {
    const timestamp = new Date().toISOString();
    const logLine = `[${level}] [${timestamp}] ${message}\n`;
    fs.appendFileSync(logFile, logLine);
    console.log(logLine.trim());
  }

  static info(message) {
    this.write('INFO', message);
  }

  static error(message) {
    this.write('ERROR', message);
  }
}

module.exports = Logger;
