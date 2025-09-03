const { createFile, readFile, appendFile } = require('./fileManager');

// Step 1: Create notes.txt
createFile('notes.txt', 'This is the original note.');

// Step 2: Read and print
readFile('notes.txt');

// Step 3: Append content
appendFile('notes.txt', ' - This is an appended note.');

// Step 4: Read and print again
readFile('notes.txt');
