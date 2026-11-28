# Lebenskompass mit Notfall-Coach

Eine persönliche Web-App für den Alltag mit Anspannung und Krisen: Regeln nach Lebensbereichen, Notfall-Skills mit SOS-Ansicht, Frühwarnzeichen, Anspannung tracken, Dankbarkeit und „Gut gemacht“, Werte nach ACT, Check-ins und Wochenrückblick. Die KI-Hilfe läuft über Gemini.

> **Wichtig:** Die App ist ein Hilfsmittel zur Selbsthilfe und ersetzt keine Therapie und keine ärztliche Hilfe. In akuten Krisen: **Notruf 112** oder **TelefonSeelsorge 0800 111 0 111** und **0800 111 0 222** (kostenlos, rund um die Uhr).

## Was die App kann

- **Heute**: Kompass mit dem Tagesmittel der Anspannung (Eintrag per Tipp), Check-ins am Morgen und Abend, Dankbarkeit und „Gut gemacht“ als Ringe, „Richtung für heute“ mit einem kleinen Schritt pro Wert.
- **Kompass**: eigene Regeln, sortiert nach Lebensbereichen und Situationen, dazu „Mein Nordstern“ mit Werten.
- **SOS**: Notfall-Skills je nach Anspannung, „Gedanke entschärfen“ in 5 Schritten (ACT), Kontakte und Krisennummern mit einem Tipp erreichbar.
- **Frühwarnzeichen**: eigene Zeichen mit Gewicht und Hilfe-Schritten. Die App zählt die Punkte der letzten Tage und zeigt eine von drei Stufen (Stabil, Achtsam, Handeln), immer mit Symbol und Wort statt nur Farbe.
- **Rückblick**: Zeitstrahl, Tagesverlauf als Stimmungsband, Werte-Landkarte im Wochenvergleich und eine Wochenauswertung durch Gemini.
- **Erinnerungen** per Mail zu festen Zeiten, mit Direktlinks zu Check-in, Dankbarkeit und Wochenrückblick (Apps-Script-Variante).

Die App ist auf Deutsch, für das Handy gebaut und lässt sich zum Home-Bildschirm hinzufügen.

## Zwei Varianten

| | Apps Script (aktuell genutzt) | Supabase-PWA |
|---|---|---|
| Ordner | [`apps-script/`](apps-script/) | Hauptverzeichnis (`index.html`, `js/`, `css/`) |
| Daten | Google Sheet | Supabase-Datenbank mit Anmeldung |
| KI | Gemini über Skript-Eigenschaften | Gemini über Supabase Edge Function |
| Offline | nein | ja (Service Worker, Warteschlange) |
| Bereitstellung | automatisch per clasp aus GitHub | GitHub Pages |
| Anleitung | [`apps-script/README.md`](apps-script/README.md) | [unten](#supabase-pwa-einrichten) |

Neue Funktionen (Frühwarnzeichen, Gut gemacht, ACT-Werte, Erinnerungs-Mails) entstehen in der **Apps-Script-Variante**. Die Supabase-PWA hat den älteren Funktionsumfang.

Die Hülle in [`kompass/`](kompass/) bettet die Apps-Script-App auf GitHub Pages ein, damit der blaue Google-Hinweis oben wegfällt: `https://crank3ahead.github.io/HealthCoach/kompass/`. Sie braucht den persönlichen Link aus der App (Zahnrad → Auf den Startbildschirm).

## Aufbau

| Datei oder Ordner | Inhalt |
|---|---|
| `apps-script/Code.gs` | Server-Seite der Apps-Script-App: Sheet-Zugriff, Gemini, Erinnerungen, Zugangsschlüssel |
| `apps-script/Index.html`, `App.html`, `Styles.html` | Oberfläche der Apps-Script-App |
| `kompass/` | Hülle ohne Google-Hinweis (GitHub Pages) |
| `index.html`, `css/app.css`, `js/app.js` | Supabase-PWA |
| `sw.js`, `manifest.webmanifest`, `icons/` | Offline-Betrieb und Installation |
| `supabase/schema.sql` | Tabellen und Zugriffsschutz (Row Level Security) |
| `supabase/functions/ki/` | Server-Funktion für Gemini |
| `.github/workflows/pages.yml` | veröffentlicht PWA und Hülle auf GitHub Pages |
| `.github/workflows/apps-script.yml` | stellt `apps-script/` nach jedem Merge per clasp bereit |

Persönliche Daten (Datenübernahme-Dateien, Schlüssel) liegen nie im Repository.

## Supabase-PWA einrichten

### 1. Datenbank anlegen
1. Supabase öffnen, Projekt wählen, links **SQL Editor**.
2. Den Inhalt von [`supabase/schema.sql`](supabase/schema.sql) einfügen und **Run** drücken.

### 2. Anmeldung einstellen
1. **Authentication → URL Configuration**: bei **Site URL** die Adresse der App eintragen (zum Beispiel `https://crank3ahead.github.io/HealthCoach/`) und dieselbe Adresse auch unter **Redirect URLs** hinzufügen.
2. **Authentication → Sign In / Providers → Email**: aktiviert lassen. Wer nicht per Mail bestätigen will, kann „Confirm email“ ausschalten.

### 3. KI-Funktion (Gemini) einrichten
1. **Edge Functions → Deploy a new function → Via Editor**.
2. Name: `ki`. Den Inhalt von [`supabase/functions/ki/index.ts`](supabase/functions/ki/index.ts) einfügen.
3. In den Einstellungen der Funktion **Verify JWT** ausschalten (die Funktion prüft die Anmeldung selbst).
4. **Edge Functions → Secrets**: neuen Eintrag `GEMINI_API_KEY` mit deinem Gemini-Schlüssel anlegen. Optional `GEMINI_MODEL` (Standard: `gemini-2.5-flash`).

Der Gemini-Schlüssel steht nur in Supabase, nie im Code.

### 4. Konto anlegen und Daten übernehmen
1. Die App öffnen und **Konto anlegen**.
2. Danach im SQL Editor die Datei `datenuebernahme.sql` ausführen (liegt nicht im Repository, weil sie persönliche Daten enthält). Sie trägt Skills, Einträge und Regeln aus den Google Sheets ein und kann gefahrlos mehrfach laufen.

### 5. Aufs Handy
- **iPhone**: Adresse in Safari öffnen → Teilen → „Zum Home-Bildschirm“.
- **Android**: in Chrome öffnen → Menü → „App installieren“.

### Am Rechner bearbeiten
Alle Listen (Regeln, Skills, Bereiche, Situationen, Einträge) lassen sich in Supabase unter **Table Editor** wie eine Tabelle bearbeiten. Änderungen erscheinen beim nächsten Öffnen der App.

Der Supabase-Schlüssel in `js/app.js` ist der öffentliche „publishable“ Schlüssel. Er darf im Code stehen; die Daten schützt der Zugriffsschutz (Row Level Security) in der Datenbank.
