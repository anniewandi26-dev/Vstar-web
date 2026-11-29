const fs = require('fs');
const h = fs.readFileSync(__dirname + '/index.html', 'utf8');
const start = h.indexOf('const i18n = {');
const zhStart = h.indexOf('zh: {', start);
const enStart = h.indexOf('\n      en: {', zhStart);
const close = h.indexOf('\n    };', enStart);
const zhBlock = h.slice(zhStart, enStart);
const enBlock = h.slice(enStart, close);

function parseBlock(block) {
  const obj = {};
  const re = /([a-z0-9_]+):\s*((?:'(?:\\.|[^'])*')|(?:"(?:\\.|[^"])*"))/g;
  let m;
  while ((m = re.exec(block))) {
    try {
      obj[m[1]] = Function('return (' + m[2] + ')')();
    } catch (e) {}
  }
  return obj;
}

const zh = parseBlock(zhBlock);
const en = parseBlock(enBlock);
console.log('zh', Object.keys(zh).length, 'en', Object.keys(en).length);
fs.writeFileSync(__dirname + '/_i18n_extract.json', JSON.stringify({ zh, en }, null, 2));
