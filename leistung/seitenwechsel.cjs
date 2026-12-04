/* Misst Warmstart (Daten schon im Gerät) und die Zeit vom Tipp in der unteren Leiste bis zum
   nächsten Bild, bei 4-fach gedrosselter CPU wie ein Mittelklasse-Handy. Braucht Playwright.
   Vorher: node leistung/testseite.cjs     Aufruf: node leistung/seitenwechsel.cjs
   LAEUFE=5 (Standard), GRENZE_MS=200: Abbruch mit Fehler, wenn ein Median darüber liegt. */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const LAEUFE = +(process.env.LAEUFE || 5);
const GRENZE = +(process.env.GRENZE_MS || 0);
const SEITE = path.join(__dirname, 'seite');
const med = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];

const server = http.createServer((q, s) => {
  const f = path.join(SEITE, q.url === '/' ? 'index.html' : path.basename(q.url.split('?')[0]));
  fs.readFile(f, (e, b) => { if (e) { s.statusCode = 404; return s.end(); } s.setHeader('Content-Type', f.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8'); s.end(b); });
}).listen(0);

(async () => {
  const url = 'http://localhost:' + server.address().port + '/';
  const daten = fs.readFileSync(path.join(SEITE, 'daten.json'), 'utf8');
  const b = await chromium.launch();
  const erg = { start: [], tbt: [], nav: {} };
  for (let i = 0; i < LAEUFE; i++) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    const p = await ctx.newPage();
    await p.addInitScript((d) => {
      if (!sessionStorage.getItem('befuellt')) { localStorage.setItem('lk_daten', d); sessionStorage.setItem('befuellt', '1'); }
      window.__lt = []; new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__lt.push(e.duration))).observe({ type: 'longtask', buffered: true });
      window.__ev = []; new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__ev.push({ n: e.name, d: e.duration }))).observe({ type: 'event', durationThreshold: 16, buffered: true });
    }, daten);
    const cdp = await ctx.newCDPSession(p);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await p.goto(url, { waitUntil: 'load' });
    await p.waitForFunction(() => document.querySelector('#view .laden') === null);
    erg.start.push(await p.evaluate(() => performance.now()));
    await p.waitForFunction(() => window.__LADE_ZEIT, null, { timeout: 30000 });
    await p.waitForTimeout(800);
    const lt = await p.evaluate(() => window.__lt);
    erg.tbt.push(lt.reduce((s, d) => s + Math.max(0, d - 50), 0));
    for (const n of ['regeln', 'sos', 'fwz', 'rueckblick', 'kompass']) {
      await p.evaluate(() => { window.__ev = []; });
      await p.click('#nav button[data-nav="' + n + '"]');
      await p.waitForTimeout(600);
      const ev = await p.evaluate(() => window.__ev.filter((e) => /click|pointer/.test(e.n)).map((e) => e.d));
      (erg.nav[n] = erg.nav[n] || []).push(Math.max(0, ...ev));
    }
    await ctx.close();
  }
  await b.close(); server.close();

  const zeile = (name, a) => console.log('  ' + name.padEnd(40) + String(Math.round(med(a))).padStart(5) + ' ms   (' + a.map(Math.round).join(' ') + ')');
  console.log('Median aus ' + LAEUFE + ' Läufen, CPU 4x gedrosselt');
  zeile('Warmstart: Inhalt sichtbar', erg.start);
  zeile('Blockierzeit beim Start (TBT)', erg.tbt);
  let zuLang = false;
  for (const [n, a] of Object.entries(erg.nav)) { zeile('Tipp auf ' + n + ' bis nächstes Bild', a); if (GRENZE && med(a) > GRENZE) zuLang = true; }
  if (zuLang) { console.error('Mindestens ein Seitenwechsel liegt über ' + GRENZE + ' ms.'); process.exit(1); }
})().catch((e) => { console.error(e); process.exit(1); });
