const fs = require('fs');

const file1 = 'file1.txt';
const file2 = 'file2.txt';
const merged = 'merged.txt';

try {
  const content1 = fs.readFileSync(file1, 'utf8');
  const content2 = fs.readFileSync(file2, 'utf8');

  fs.writeFileSync(merged, content1 + '\n' + content2);
  console.log('Files merged successfully.');
} catch (err) {
  console.error('Error merging files:', err.message);
}
