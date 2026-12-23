const fs = require('fs');
const page = 'outputs/index.html';
let html = fs.readFileSync(page, 'utf8');
const match = html.match(/<style>([\s\S]*?)<\/style>/);
if (!match) throw new Error('No inline style block found.');
fs.writeFileSync('outputs/styles.css', match[1].trim() + '\n');
html = html.replace(match[0], '<link rel="stylesheet" href="styles.css">');
fs.writeFileSync(page, html);
console.log('Extracted CSS to outputs/styles.css');
