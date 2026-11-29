const fs = require('fs');
const h = fs.readFileSync(__dirname + '/index.html', 'utf8');
const parts = h.split('<script>');
const main = parts[parts.length - 1].replace(/<\/script>[\s\S]*$/, '');
try {
  new Function(main);
  console.log('syntax ok', main.length);
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
