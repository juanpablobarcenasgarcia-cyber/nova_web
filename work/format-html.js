const fs = require('fs');
let html = fs.readFileSync('outputs/index.html', 'utf8');

function format(source) {
  let output = '';
  let indent = 0;
  let quote = '';
  let escaped = false;
  const newline = () => { output = output.replace(/[ \t]*$/, '') + '\n' + '  '.repeat(indent); };
  for (let index = 0; index < source.length; index += 1) {
    const char = source[index];
    if (quote) {
      output += char;
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === quote) quote = '';
      continue;
    }
    if (char === '"' || char === "'" || char === '`') { quote = char; output += char; continue; }
    if (char === '{') { output += ' {'; indent += 1; newline(); }
    else if (char === '}') { indent = Math.max(0, indent - 1); newline(); output += '}'; if (!';,)'.includes(source[index + 1])) newline(); }
    else if (char === ';') { output += ';'; newline(); }
    else output += char;
  }
  return output.replace(/\n[ \t]*\n/g, '\n').trim();
}

const style = html.match(/<style>([\s\S]*?)<\/style>/)[1];
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
html = html.replace(style, '@@STYLE@@').replace(script, '@@SCRIPT@@');
html = html.replace(/></g, '>\n<');
html = html.replace('@@STYLE@@', `\n${format(style)}\n`).replace('@@SCRIPT@@', `\n${format(script)}\n`);
fs.writeFileSync('outputs/index.html', html);
console.log('Formatted index.html for readability');
