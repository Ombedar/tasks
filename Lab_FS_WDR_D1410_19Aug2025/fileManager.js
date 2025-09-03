const fs = require('fs');

function createFile(filename, content) {
  fs.writeFileSync(filename, content);
}

function readFile(filename) {
  const data = fs.readFileSync(filename, 'utf8');
  console.log("File Content:", data);
}

function appendFile(filename, content) {
  fs.appendFileSync(filename, content);
}

module.exports = { createFile, readFile, appendFile };
