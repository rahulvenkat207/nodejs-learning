const fs = require('fs');

fs.readFile('C:/fullstack/nodejs/content/one.txt', 'utf-8', (err, data) => {
  if (err) {
    return console.error('Error reading file:', err);
  }

  console.log('File content:', data);

  fs.writeFile('three.txt', data, 'utf-8', (err) => {
    if (err) {
      return console.error('Error writing file:', err);
    }
    console.log('File written successfully!');
  });
});
