// 2026-12: limite de robustețe la import (copie de siguranță >20 MB respinsă, chei/valori nerezonabile ignorate). Rulare: node tests/robust.test.mjs
import {createRequire} from 'module'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require('playwright');
const FILE = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let ok = 0, bad = 0; const t = (n, c, x) => { if (c) { ok++; console.log('  ok  ' + n); } else { bad++; console.log('  FAIL ' + n, x ?? ''); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({viewport: {width: 1100, height: 900}}); await ctx.route(/^https?:/, r => r.abort());
const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(FILE); await p.waitForTimeout(800);
const PFX = 'decibel.';
const msg = await p.evaluate(() => Decibel.t('imp_bad'));
await p.setInputFiles('#impIn', {name: 'mare.fff.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({format: 'fff-bundle', schema: 1, app: 'decibel', data: {[PFX + 'x']: 'a'.repeat(21e6)}}))});
await p.waitForTimeout(800);
t('copie >20 MB respinsă cu mesajul „invalid”', (await p.textContent('#logMsg')) === msg);
const before = await p.evaluate(() => Object.keys(localStorage).length);
t('niciun dialog de confirmare deschis', await p.locator('.fff-dlg[open], .fff-dlg:visible').count() === 0);
t('stocarea neatinsă', (await p.evaluate(() => Object.keys(localStorage).length)) === before);
t('fără erori de pagină', errs.length === 0, errs);
await b.close(); console.log(`${ok} reușite, ${bad} eșuate`); process.exit(bad ? 1 : 0);
