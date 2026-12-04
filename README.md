# Lebenskompass mit Notfall-Coach

Eine persönliche Web-App für den Alltag mit Anspannung und Krisen: Regeln nach Lebensbereichen, Notfall-Skills mit SOS-Ansicht, Frühwarnzeichen, Anspannung tracken, Dankbarkeit und „Gut gemacht“, Werte nach ACT, Check-ins und Wochenrückblick. Die KI-Hilfe läuft über Gemini.

> **Wichtig:** Die App ist ein Hilfsmittel zur Selbsthilfe und ersetzt keine Therapie und keine ärztliche Hilfe. In akuten Krisen: **Notruf 112** oder **TelefonSeelsorge 0800 111 0 111** und **0800 111 0 222** (kostenlos, rund um die Uhr).

## Was die App kann

- **Heute**: Kompass mit dem Tagesmittel der Anspannung (Eintrag per Tipp), Check-ins am Morgen und Abend, Dankbarkeit und „Gut gemacht“ als Ringe, „Richtung für heute“ mit einem kleinen Schritt pro Wert.
- **Meine Regeln**: eigene Regeln, sortiert nach Lebensbereichen und Situationen, dazu „Mein Nordstern“ mit Werten.
- **SOS**: Notfall-Skills je nach Anspannung, „Gedanke entschärfen“ in 5 Schritten (ACT), Kontakte und Krisennummern mit einem Tipp erreichbar.
- **Frühwarnzeichen**: eigene Zeichen mit Gewicht, Stärke 1 bis 5 und Hilfe-Schritten, einzutragen im Check, im Abend-Check-in und direkt beim Anspannungs-Eintrag im Kompass. Jeder Tag bekommt Punkte (Gewicht mal Stärke); eine Stufe (Stabil, Achtsam, Handeln) gilt erst, wenn sie an 2 von 3 Tagen erreicht ist. Immer mit Symbol und Wort statt nur Farbe.
- **Rückblick**: Zeitstrahl, Tagesverlauf als Stimmungsband, Werte-Landkarte im Wochenvergleich und eine Wochenauswertung durch Gemini.
- **Erinnerungen** per Mail zu festen Zeiten, mit Direktlinks zu Check-in, Dankbarkeit und Wochenrückblick.

Die App ist auf Deutsch, für das Handy gebaut und lässt sich zum Home-Bildschirm hinzufügen. Am Rechner (ab 1024 px Breite) zeigt sie eine Desktop-Ansicht: Seitenleiste links mit SOS immer sichtbar, „Heute“ mit Kompass und Richtung nebeneinander, Tasten 1 bis 4 wechseln die Bereiche und S öffnet SOS.

## So ist sie gebaut

Die App ist eine **Google-Apps-Script-Web-App**. Die Daten liegen in einem Google Sheet, der Gemini-Schlüssel in den Skript-Eigenschaften. Damit oben kein blauer Google-Hinweis erscheint, bettet eine kleine Hülle auf GitHub Pages die App ein: `https://crank3ahead.github.io/MentalHealthCoach/kompass/`. Sie braucht den persönlichen Link aus der App (Zahnrad → Auf den Startbildschirm).

Einrichtung, Tabellenblätter, Direktlinks und die automatische Bereitstellung stehen in [`apps-script/README.md`](apps-script/README.md).

| Datei oder Ordner | Inhalt |
|---|---|
| `apps-script/Code.gs` | Server-Seite: Sheet-Zugriff, Gemini, Erinnerungen, Zugangsschlüssel |
| `apps-script/Index.html` | Grundgerüst der Oberfläche, bindet die Teile unten ein |
| `apps-script/App*.html` | Programm der Oberfläche in Teilen: Kern, Frühwarnzeichen, Kompass, ACT, Start (ohne eigenes `<script>`, Index.html fasst sie zusammen) |
| `apps-script/Styles*.html` | Gestaltung in Teilen: Grundlage, Frühwarnzeichen, Kompass, ACT, Energie, Barrierefreiheit, Desktop |
| `apps-script/appsscript.json`, `.claspignore` | Projekt-Einstellungen für Apps Script und clasp |
| `kompass/` | Hülle ohne Google-Hinweis (GitHub Pages) |
| `icons/` | App-Symbole für Home-Bildschirm und Hülle |
| `index.html` | leitet die alte Adresse zur Hülle weiter |
| `sw.js` | räumt auf Geräten mit der früheren App den alten Zwischenspeicher ab |
| `.github/workflows/pages.yml` | veröffentlicht Hülle, Weiterleitung und Symbole auf GitHub Pages |
| `.github/workflows/apps-script.yml` | stellt `apps-script/` nach jedem Merge per clasp bereit |
| `leistung/`, `.github/workflows/leistung.yml` | Leistungsmessung mit Testdaten und Lighthouse CI als Grenze bei jedem Pull Request ([`leistung/LEISTUNG.md`](leistung/LEISTUNG.md)) |

Persönliche Daten (Datenübernahme-Dateien, Schlüssel) liegen nie im Repository.

## Frühere Supabase-Variante

Bis November 2026 gab es zusätzlich eine eigenständige PWA mit Supabase als Datenbank. Sie ist aus `main` entfernt, liegt aber weiter in der Git-Historie und im Branch `app-v1`.
