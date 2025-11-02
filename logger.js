
const fs = require("fs");
const path = require("path");

const logFile = path.join(__dirname, "app.log");

function log(message) {
  const timestamp = new Date().toISOString();
  const fullMessage = `[${timestamp}] ${message}\n`;
  
  // Append the message to the log file
  fs.appendFileSync(logFile, fullMessage);
  
  console.log(fullMessage.trim()); // Optional: also print to console
}

module.exports = log;
