// Checks a built copy: node tools/check.js [dist]
const fs = require('fs'), path = require('path');
const root = process.argv[2] || 'dist', cfg = require('../site.config.js'), bad = [];
const files = fs.readdirSync(root, { recursive: true }).map(String).filter((f) => f.endsWith('.html'));
const titles = {};
for (const f of files) {
  const h = fs.readFileSync(path.join(root, f), 'utf8'), say = (m) => bad.push(f + ': ' + m);
  const text = h.replace(/<script[\s\S]*?<\/script>/g, '');
  if (/>[^<]*\b(null|undefined|NaN)\b|\[object|\$\{/.test(text)) say('placeholder text leaked');
  const urls = [...h.matchAll(/(?:href|src|data-full|data-book-base)="(\/[^"#?]*)/g)].map((m) => m[1]).concat([...h.matchAll(/srcset="([^"]*)/g)].flatMap((m) => m[1].split(', ').map((q) => q.split(' ')[0])));
  for (const u of new Set(urls)) if (!fs.existsSync(path.join(root, u, u.endsWith('/') ? 'index.html' : ''))) say('broken ' + u);
  const ids = [...text.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  ids.filter((v, i) => ids.indexOf(v) !== i).forEach((v) => say('duplicate id ' + v));
  for (const m of text.matchAll(/(?:aria-labelledby|aria-controls|for)="([^"]+)"/g)) if (!ids.includes(m[1])) say('missing id ' + m[1]);
  for (const m of text.matchAll(/href="#([^"]+)"/g)) if (!ids.includes(m[1])) say('missing anchor #' + m[1]);
  for (const m of text.matchAll(/<img (?![^>]*alt=)[^>]*>/g)) say('img without alt');
  if ((text.match(/<h1[\s>]/g) || []).length !== 1) say('needs exactly one h1');
  let last = 0; for (const m of text.matchAll(/<h([1-6])[\s>]/g)) { if (last && +m[1] > last + 1) say(`heading jumps h${last} to h${m[1]}`); last = +m[1]; }
  const t = h.match(/<title>(.*?)<\/title>/)[1]; if (titles[t] && f !== 'index.html') say('same title as ' + titles[t]); titles[t] = f;
  for (const s of cfg.services) { const row = h.split(`<th scope="row">${s.name.replace('&', '&amp;')}</th>`)[1]; if (row) { const got = row.split('</tr>')[0].match(/RM\d+/g).map((q) => +q.slice(2)); const p = s.prices, ok = [[p[60], p[90], p[120]], [p[90], 20, p[120]]].some((w) => w.join() === got.join()); if (!ok) say('wrong price row ' + s.name); } }
}
console.log(`${root}: ${files.length} pages checked, ${bad.length} problems`); bad.slice(0, 40).forEach((b) => console.log('  ' + b)); process.exitCode = bad.length ? 1 : 0;
