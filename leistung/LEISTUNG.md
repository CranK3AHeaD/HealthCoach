# Leistung: Messungen, Grenzen und verworfene Ideen

Bitte vor jedem Optimierungsversuch lesen: Was hier als verworfen steht, wurde schon gemessen.

## Wie gemessen wird

Die echte App läuft in Apps Script und braucht den persönlichen Schlüssel. Gemessen wird deshalb eine **Testseite**:
`testseite.cjs` setzt `Index.html` mit allen `App*`- und `Styles*`-Teilen zusammen wie `doGet()` und ersetzt
`google.script.run` durch eine Nachbildung, die `ladeAlles` mit erfundenen Daten beantwortet (`testdaten.cjs`,
Standard: 1 Jahr tägliche Nutzung, etwa 1 MB). Echte Einträge kommen nie hinein.

```bash
node leistung/testseite.cjs                 # baut leistung/seite/
npx --yes @lhci/cli@0.16.1 autorun --config=leistung/lighthouserc.json   # Lighthouse, 3 Läufe, Grenzen prüfen
node leistung/seitenwechsel.cjs             # Warmstart und Tipps in der unteren Leiste (braucht Playwright)
```

Optionen: `TAGE=30` für weniger Daten, `LATENZ=1500` für eine langsame Apps-Script-Antwort, `GRENZE_MS=200` lässt
`seitenwechsel.cjs` mit Fehler enden, wenn ein Median darüber liegt.

**Nicht gemessen** wird die Zeit, die Google selbst braucht: `doGet()` und `ladeAlles` auf dem Server. Die lässt sich nur
in der echten Bereitstellung messen.

## Ausgangswerte (4. Dezember 2026, Stand `main` 26175bf)

Lighthouse, Handy-Profil (simuliertes langsames 4G, 4x CPU), Erststart ohne gespeicherte Daten, 3 Läufe:

| Wert | Ergebnis | Grenze in CI |
|---|---|---|
| Leistungs-Punkte | 88 | Warnung unter 85 |
| Erster Inhalt (FCP) | 1,1 bis 1,2 s | Fehler über 1,8 s |
| Größter Inhalt (LCP) | 3,8 bis 3,9 s | Warnung über 4,5 s |
| Blockierzeit (TBT) | 40 bis 60 ms | Fehler über 200 ms |
| Layout-Verschiebung (CLS) | 0,006 | Fehler über 0,1 |
| Seite (index.html, gepackt) | 95 KB (362 KB entpackt) | Fehler über 120 KB |

Der LCP ist der Moment, in dem die Google-Schriften (Fraunces, Literata, zusammen etwa 235 KB) ankommen und der Text
neu gezeichnet wird. Die App selbst steht schon nach etwa 0,5 s (beobachtet, ungedrosselt) da.

`seitenwechsel.cjs`, Daten schon im Gerät, 4x CPU, Median aus 5 Läufen (schwankt um etwa ±30 ms):

| Wert | Ergebnis |
|---|---|
| Warmstart bis Inhalt sichtbar | 560 bis 760 ms |
| Blockierzeit beim Start | etwa 100 ms |
| Tipp auf „Mein Kompass“ | 190 bis 200 ms |
| Tipp auf „Rückblick“ | 150 bis 190 ms |
| Tipp auf SOS, Frühwarnzeichen, Heute | 55 bis 100 ms |

Alle Werte liegen im grünen Bereich der Core Web Vitals (Reaktion unter 200 ms gilt als gut), „Mein Kompass“ knapp.

## Versuche

| Idee | Vorher → Nachher | Entscheidung | Warum |
|---|---|---|---|
| Weniger Daten im Browser (30 statt 365 Tage) | Tipps und Warmstart gleich (Mein Kompass 192 → 184 ms) | nicht nötig | Die Datenmenge bremst die Oberfläche nicht. Lesen und Schreiben von 1 MB im Zwischenspeicher: etwa 15 und 35 ms. |
| Körnung (`.korn`) und Weichzeichner (`backdrop-filter`) aus | Mein Kompass 192 → 136 ms, einzeln je im Rauschen | verworfen | Nur zusammen messbar, und die Testumgebung zeichnet ohne Grafikchip. Auf dem iPhone übernimmt das die GPU, der Gewinn ist dort nicht belegt. Wäre zudem eine Änderung am Aussehen. |
| `focus()` auf die Überschrift nach jedem Wechsel später ausführen | nicht umgesetzt | verworfen | Im Profil 90 ms, aber das ist das Layout, das ohnehin vor dem nächsten Bild läuft. Verschieben spart nichts. |
| Schriften ohne optische Größe (`opsz`) laden | 235 → 121 KB Schriften | offen, Entscheidung beim Gestalten | Spart die Hälfte, ändert aber das Schriftbild (Überschriften nutzen `opsz 96`). |

## Offene Frage: Serverzeit

`ladeAlles` liefert bei jedem Start die ganze Geschichte (nach einem Jahr etwa 1 MB). Im Browser kostet das kaum etwas,
auf dem Server (Sheet lesen, Antwort verpacken) wächst es aber mit jedem Tag. Ob das spürbar ist, zeigt nur eine Messung
in der echten Bereitstellung, zum Beispiel mit `console.time('ladeAlles')` im Ausführungsprotokoll von Apps Script.
Erst wenn die Zeit dort deutlich steigt, lohnt es sich, nur die letzten Monate zu laden.
