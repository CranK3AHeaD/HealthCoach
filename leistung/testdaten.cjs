/* Erfundene Testdaten wie nach `tage` Tagen täglicher Nutzung (keine echten Einträge).
   Feste Zufallsfolge, damit jede Messung dieselben Daten sieht. */
module.exports = function testdaten(tage) {
  let n = 0, seed = 7;
  const id = (p) => p + '-' + (++n).toString(36);
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = (a) => a[Math.floor(r() * a.length)];
  const zahl = (max) => String(Math.floor(r() * max));
  const tag = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const satz = 'Heute habe ich mir Zeit genommen und bewusst auf meinen Atem geachtet, das hat gutgetan.';
  const jetzt = new Date().toISOString();
  const D = { sheetUrl: '' };

  D.Bereiche = ['Körper & Ruhe', 'Beziehungen', 'Grenzen', 'Innere Anteile', 'Gefühle & Krisen', 'Arbeit & Pflichten', 'Alltag & Zuhause']
    .map((name, i) => ({ id: 'b' + i, name, farbe: '#7E9C86', symbol: 'blatt', reihenfolge: String(i) }));
  D.Situationen = ['Morgens', 'Abends', 'Unterwegs', 'Bei der Arbeit', 'Allein', 'Mit anderen', 'Nach Streit', 'Vor Terminen', 'Nachts']
    .map((name, i) => ({ id: 's' + i, name, symbol: 'stern', reihenfolge: String(i) }));
  D.Werte = ['Verbundenheit', 'Gesundheit', 'Neugier', 'Ehrlichkeit', 'Ruhe']
    .map((name, i) => ({ id: 'w' + i, name, beschreibung: 'Ich möchte ' + name.toLowerCase() + ' leben.', reihenfolge: String(i) }));
  D.Skills = Array.from({ length: 40 }, (_, i) => ({
    id: 'Skill_' + String(i).padStart(4, '0'), titel: 'Skill ' + i, kategorie: '', ansatz: pick(['Atmung', 'Körper', 'Sinne', 'Ablenkung']),
    einsatz: pick(['Akut', 'Vorbeugend']), dauer: String(1 + i % 10), von: String(i % 5), bis: String(5 + i % 6), diskret: pick(['ja', 'nein']),
    material: '', hinweis: '', favorit: i % 7 ? 'nein' : 'ja', schritte: 'Schritt eins\nSchritt zwei\nSchritt drei', wirkung: '', ausloeser: '', quelle: '', status: 'aktiv'
  }));
  D.Regeln = Array.from({ length: 35 }, (_, i) => ({
    id: id('r'), titel: 'Regel ' + i, kernsatz: satz, warum: satz, schritte: 'a\nb\nc', vorlagen: '', skills: D.Skills[i % 40].id,
    bereichId: 'b' + (i % 7), situationen: 's' + (i % 9), werte: 'w' + (i % 5), status: 'aktiv', favorit: i % 5 ? '' : 'ja', erstellt: jetzt, geaendert: jetzt
  }));
  D.Energie = Array.from({ length: 20 }, (_, i) => ({ id: id('en'), art: i % 2 ? 'raubt' : 'gibt', titel: 'Energie ' + i, text: satz, wertId: 'w' + (i % 5), reihenfolge: String(i) }));
  D.Fruehwarnzeichen = [];
  D.FwEinstellungen = [{ id: 'einstellungen', achtsam: '', handeln: '', tage: '3', person: '', personNr: '', praxis: '', praxisNr: '', achtsamTag: '15', handelnTag: '30' }];
  ['Reflexionen', 'SkillLog', 'Dankbarkeit', 'GutGemacht', 'CheckIns', 'FwEintraege', 'WerteSchritte', 'WerteCheck', 'Entschaerft', 'EnergieLog'].forEach((k) => { D[k] = []; });

  const FW = ['fw-schlaf', 'fw-gereizt', 'fw-freudlos', 'fw-gruebeln', 'fw-rueckzug', 'fw-haushalt', 'fw-anspannung', 'fw-erschoepft'];
  for (let t = tage - 1; t >= 0; t--) {
    const d = new Date(); d.setDate(d.getDate() - t); d.setHours(9, 0, 0, 0);
    const T = tag(d);
    for (let k = 0; k < 4; k++) {
      const z = new Date(d); z.setHours(8 + k * 4);
      D.SkillLog.push({ id: id('sl'), skillId: k % 2 ? pick(D.Skills).id : '', datum: z.toISOString(), vorher: zahl(10), nachher: k % 2 ? zahl(6) : '',
        sterne: k % 2 ? '3' : '0', notiz: k === 3 ? satz : '', ausloeser: '', zeichen: k === 0 ? pick(FW) : '' });
    }
    for (let k = 1; k <= 3; k++) {
      D.Dankbarkeit.push({ id: id('d'), datum: T, nr: String(k), text: satz });
      D.GutGemacht.push({ id: id('g'), datum: T, nr: String(k), text: satz });
    }
    ['morgen', 'abend'].forEach((art) => D.CheckIns.push({ id: 'ci-' + T + '-' + art, datum: T, art, schlaf: String(1 + +zahl(5)), energie: String(1 + +zahl(5)), stimmung: String(1 + +zahl(5)), tag: '', notiz: satz }));
    const z = [pick(FW), pick(FW)];
    D.FwEintraege.push({ id: 'fw-' + T, datum: T, zeichen: z.join(','), staerke: z.map((x) => x + ':' + (1 + +zahl(5))).join(',') });
    for (let w = 0; w < 3; w++) D.WerteSchritte.push({ id: 'ws-' + T + '-w' + w, datum: T, wertId: 'w' + w, text: 'Kleiner Schritt', status: pick(['ja', 'teils', 'nein', '']) });
    D.EnergieLog.push({ id: 'en-' + T, datum: T, ids: D.Energie.slice(0, 3).map((e) => e.id).join(',') });
    if (t % 7 === 0) for (let w = 0; w < 5; w++) D.WerteCheck.push({ id: 'wc-' + T + '-w' + w, woche: T, wertId: 'w' + w, wert: zahl(11) });
    if (t % 3 === 0) D.Entschaerft.push({ id: id('e'), datum: d.toISOString(), gedanke: satz, geschichte: 'Ich schaffe das nicht', vorher: '3', nachher: '6', wertId: 'w1' });
    if (t % 2 === 0) D.Reflexionen.push({ id: id('rf'), regelId: pick(D.Regeln).id, datum: d.toISOString(), wirkung: 'gut', notiz: satz });
  }
  return D;
};
