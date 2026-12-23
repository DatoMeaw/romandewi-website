#!/usr/bin/env node
/**
 * Tiny local preview server (no dependencies). For local preview only, not production.
 *
 *   node serve.js              -> serves ./dist on http://localhost:4321
 *   node serve.js --test       -> serves ./.test-build and a MOCK Web3Forms endpoint at
 *                                 POST /__mock/web3forms. The mock never sends email:
 *                                 a name containing "fail" returns an error, "slow" waits 3s,
 *                                 anything else returns Web3Forms' success shape.
 *   PORT=5000 node serve.js    -> use another port
 */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');

const TEST = process.argv.includes('--test');
const DEMO = process.argv.includes('--demo');
const ROOT = path.join(__dirname, TEST ? '.test-build' : DEMO ? '.demo-build' : 'dist');
const PORT = Number(process.env.PORT) || 4321;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json',
};

if (!fs.existsSync(ROOT)) {
  console.error(`Nothing to serve: run "node build.js${TEST ? ' --test' : DEMO ? ' --demo' : ''}" first.`);
  process.exit(1);
}

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');

  if (TEST && url.pathname === '/__mock/web3forms') {
    if (req.method !== 'POST') { res.writeHead(405).end(); return; }
    let raw = '';
    req.on('data', (c) => { raw += c; if (raw.length > 1e5) req.destroy(); });
    req.on('end', () => {
      let data = {};
      try { data = JSON.parse(raw); } catch { /* invalid */ }
      console.log('[mock web3forms] received fields:', Object.keys(data).join(', '));
      const name = String(data.name || '').toLowerCase();
      const reply = (status, body) => { res.writeHead(status, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(body)); };
      if (!data.access_key) return reply(400, { success: false, body: { message: 'Missing access key' } });
      if (name.includes('fail')) return reply(500, { statusCode: 500, error: 'Something went wrong on server.' });
      const ok = () => reply(200, { success: true, body: { data, message: 'Email sent successfully!' } });
      if (name.includes('slow')) setTimeout(ok, 3000); else ok();
    });
    return;
  }

  let p = decodeURIComponent(url.pathname);
  let file = path.normalize(path.join(ROOT, p));
  if (!file.startsWith(ROOT)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    if (!p.endsWith('/')) { res.writeHead(301, { Location: p + '/' + url.search }).end(); return; }
    file = path.join(file, 'index.html');
  }
  if (!fs.existsSync(file)) {
    res.writeHead(404, { 'Content-Type': TYPES['.html'] });
    fs.createReadStream(path.join(ROOT, '404.html')).pipe(res);
    return;
  }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
  fs.createReadStream(file).pipe(res);
}).listen(PORT, () => {
  console.log(`Serving ${path.basename(ROOT)} at http://localhost:${PORT}/${TEST ? '  (TEST build with mock form endpoint)' : ''}`);
});
