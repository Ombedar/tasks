const fs = require('fs');

const source = 'source.txt';
const destination = 'destination.txt';

if (fs.existsSync(source)) {
  const content = fs.readFileSync(source, 'utf8');
  fs.writeFileSync(destination, content);
  console.log('File copied successfully.');
} else {
  console.log('Source file does not exist.');
}
