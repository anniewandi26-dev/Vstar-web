const fs = require('fs');
const h = fs.readFileSync(__dirname + '/index.html', 'utf8');
eval(fs.readFileSync(__dirname + '/langs.js', 'utf8').replace(/window\./g, 'global.'));
const keys = Object.keys(global.VSTAR_I18N.en || {});
const codes = Object.keys(global.VSTAR_I18N);
const same = {};
for (const c of codes) {
  if (c === 'en' || c === 'zh') continue;
  let s = 0, n = 0;
  for (const k of keys) {
    const v = global.VSTAR_I18N[c][k];
    if (v != null) {
      n++;
      if (v === global.VSTAR_I18N.en[k]) s++;
    }
  }
  same[c] = Math.round((100 * s) / n);
}
const html = {
  langZhBlocks: (h.match(/class="lang-zh/g) || []).length,
  langEnBlocks: (h.match(/class="lang-en/g) || []).length,
  dataI18n: (h.match(/data-i18n="/g) || []).length,
  langEqZh: (h.match(/lang === 'zh'/g) || []).length,
  contentLangCalls: (h.match(/contentLang\(\)/g) || []).length,
  nameZhEnOnly: (h.match(/name:\s*\{\s*zh:/g) || []).length,
  taglineZhEn: (h.match(/tagline:\s*\{\s*zh:/g) || []).length,
};
console.log(JSON.stringify({ langs: codes.length, keys: keys.length, sameAsEnPct: same, html }, null, 2));
