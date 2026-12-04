/* Baut aus apps-script/ eine lokale Testseite für Leistungsmessungen:
   setzt die Includes ein wie doGet() und ersetzt google.script.run durch eine Nachbildung,
   die ladeAlles mit erfundenen Testdaten (daten.json) beantwortet.
   Aufruf: node leistung/testseite.cjs   → leistung/seite/index.html und leistung/seite/daten.json
   LATENZ=1500 node leistung/testseite.cjs  simuliert eine langsame Antwort von Apps Script (ms). */
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '..', 'apps-script');
const OUT = path.join(__dirname, 'seite');
const LATENZ = +(process.env.LATENZ || 0);
const TAGE = +(process.env.TAGE || 365);

const rd = (n) => fs.readFileSync(path.join(SRC, n + '.html'), 'utf8');
let html = rd('Index');
html = html.replace(/<\?!= include_\('(\w+)'\); \?>/g, (_, n) => rd(n));
html = html.replace('<?!= start ?>', JSON.stringify({ view: '', param: null, k: 'testschluessel' }));
if (/<\?/.test(html)) throw new Error('Unbekannter Platzhalter in Index.html');

const mock = `<script>
window.__LADE_ZEIT = null;
window.google = { script: {
  history: { setChangeHandler: function () {}, push: function () {}, replace: function () {} },
  get run() {
    var ok = function () {}, r = {
      withSuccessHandler: function (f) { ok = f; return r; },
      withFailureHandler: function () { return r; },
      api: function (k, fn, args) {
        setTimeout(function () {
          if (fn === 'ladeAlles') fetch('daten.json').then(function (x) { return x.json(); }).then(function (d) { ok(d); window.__LADE_ZEIT = performance.now(); });
          else if (fn === 'verarbeite') ok(args[0].length);
          else ok(null);
        }, ${LATENZ});
      }
    };
    return r;
  } } };
</script>`;
html = html.replace('<script>window.LK_START', mock + '\n<script>window.LK_START');
// Diese beiden setzt Apps Script über setTitle() und addMetaTag()
html = html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n    <title>Lebenskompass</title>');

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'index.html'), html);
const daten = JSON.stringify(require('./testdaten.cjs')(TAGE));
fs.writeFileSync(path.join(OUT, 'daten.json'), daten);
console.log('Testseite: index.html ' + Math.round(html.length / 1024) + ' KB, daten.json ' + Math.round(daten.length / 1024) + ' KB (' + TAGE + ' Tage), Latenz ' + LATENZ + ' ms');
