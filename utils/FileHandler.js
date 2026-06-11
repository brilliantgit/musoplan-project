const fs = require("fs");

/**
 * Reads data from a file.
 * @param {string} filename - File to read.
 * @returns {string}
 */
function readFromFile(filename) {
  return fs.readFileSync(filename, "utf8");
}

/**
 * Writes data to a file.
 * @param {string} filename - File to write to.
 * @param {string} data - Data to write.
 */
function writeToFile(filename, data) {
  fs.writeFileSync(filename, data);
}

module.exports = {
  readFromFile,
  writeToFile
};