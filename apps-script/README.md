# Lebenskompass mit SOS (Google Apps Script)

Die App läuft als Google-Apps-Script-Web-App mit einem Google Sheet als Datenbasis. Die frühere Supabase-Variante ist entfernt (steht noch in der Git-Historie und im Branch `app-v1`).

## Einrichtung im bestehenden Lebenskompass-Projekt
1. Das Apps-Script-Projekt des Lebenskompass öffnen.
2. Den Inhalt von `Code.gs`, `Index.html` und allen `App*.html`- und `Styles*.html`-Dateien jeweils komplett ersetzen (fehlende als HTML-Datei mit gleichem Namen anlegen). Mit der automatischen Bereitstellung passiert das von selbst.
3. Optional: neue Skriptdatei `Datenuebernahme` anlegen (nicht im Repository, enthält persönliche Daten) und einmal `datenUebernehmen` ausführen.
4. **Projekteinstellungen → Skript-Eigenschaften**: `GEMINI_API_KEY` mit deinem Gemini-Schlüssel anlegen (optional `GEMINI_MODEL`, Standard `gemini-2.5-flash`).
5. **Bereitstellen → Bereitstellungen verwalten → Bearbeiten → Neue Version → Bereitstellen**.

Das vorhandene Daten-Sheet wird weiter genutzt. Neue Tabellenblätter (Skills, SkillLog, Dankbarkeit, GutGemacht, CheckIns, Fruehwarnzeichen, FwEintraege, FwEinstellungen, WerteSchritte, WerteCheck, Entschaerft, Energie, EnergieLog) und neue Spalten legt die App selbst an.

## Erinnerungen
In der App unter Einstellungen → Erinnerungen einschalten. Das legt einen stündlichen Zeit-Trigger an, der die Mails zu den gewählten Zeiten schickt. Links in der Mail führen direkt zum Check-in, zur Dankbarkeit oder zum Wochenrückblick.

## Menü
Unten: Heute, Kompass, SOS, Frühwarnzeichen, Rückblick. Der Kompass hat oben zwei Reiter, „Werte & Energie“ und „Regeln“, und öffnet den zuletzt benutzten. Die Einstellungen liegen als Zahnrad oben rechts.

## Gut gemacht
Wie die Dankbarkeit, nur für das, was du an dem Tag gut gemacht hast. Zweiter Ring neben der Dankbarkeit auf „Heute“, eigene Seite mit einstellbarer Anzahl (Seite selbst oder Zahnrad → Gut gemacht), Hinweis im Abend-Check-in und in der Abend-Mail, eigener Filter im Zeitstrahl und Abschnitt „Das hast du gut gemacht“ im Wochenrückblick (geht auch an die Gemini-Auswertung).

| Tabellenblatt | Inhalt |
|---|---|
| `GutGemacht` | id, datum, nr, text (eine Zeile pro Eintrag, wie `Dankbarkeit`) |

Direktlink: `?v=gut`.

## ACT: Werte leben, Gedanken entschärfen
Elemente aus der Akzeptanz- und Commitment-Therapie (ACT).

- **Richtung für heute** auf „Heute“: ein kleiner Schritt pro Wert (Vorschläge oder eigener Text), darunter der Nordstern für heute. Abends abhaken bei „Gut gemacht“: Geschafft, Ein Stück oder Heute nicht.
- **Wochen-Check**: jeden Wert einmal pro Woche von 0 bis 10 einschätzen (über die Werte-Karte oder „Mein Nordstern“). Im Wochenrückblick zeigt die **Werte-Landkarte** diese Woche im Vergleich zur Vorwoche und die Tagesschritte.
- **Gedanke entschärfen** im SOS: 5 Schritte (aufschreiben, „Ich habe den Gedanken …“, Geschichte benennen, „Danke, Kopf“, kleiner Schritt zu einem Wert). Im Wochenrückblick steht, wie oft und welche Geschichten.
- **Werte entdecken** unter „Mein Nordstern“: 16 typische Werte nach den Lebensbereichen der ACT-Zielscheibe (Beziehungen, Arbeit und Lernen, Für mich selbst, Freizeit und Erleben), mit einem Satz in Ich-Form. Antippen fügt den Wert hinzu, jeder bringt passende Schritt-Vorschläge mit.
- **Gemini-Wochenauswertung**: bekommt Wochen-Check, Tagesschritte und entschärfte Gedanken mit und schreibt einen eigenen Abschnitt „Deine Werte“.
- **Startseite**: Der Kompass zeigt das gerundete Tagesmittel der Anspannung. Eingetragen wird per Tipp auf den Kompass. Die Frühwarnzeichen sitzen als Stern unter dem Check-in, in der Farbe der Stufe, und leuchten und pulsieren stärker, je mehr Punkte es sind.

| Tabellenblatt | Inhalt |
|---|---|
| `WerteSchritte` | id (ws-Datum-Wert), datum, wertId, text, status (ja, teils, nein oder leer) |
| `WerteCheck` | id (wc-Woche-Wert), woche (Montag als Datum), wertId, wert (0 bis 10) |
| `Entschaerft` | id, datum, gedanke, geschichte, vorher, nachher, wertId |

## Werte & Energie
Was Energie gibt und was sie raubt, jeweils mit kurzer Erläuterung, und wie das mit den Werten zusammenhängt.

- **Kompass → Werte & Energie**: eine Karte pro Wert mit dem Schritt für heute, „Gibt dir Energie“ und „Steht im Weg“. Darunter die Energie der letzten 7 Tage (oben aufgetankt, unten Energie verloren) und alle Energiegeber und -räuber mit Häufigkeit der letzten 14 Tage.
- **Zuordnung zum Wert**: Jeder Eintrag kann einem Wert zugeordnet werden. Energiegeber eines Werts stehen beim Schritt-Wählen als erste Vorschläge da.
- **Startseite**: In „Ein kleiner Schritt pro Wert“ zeigen offene Werte einen passenden Energiegeber als Tipp. Stehen die Frühwarnzeichen auf Achtsam oder Handeln, heißt er „Tank auf: …“.
- **Abend-Check-in**: optionale Frage „Was hat dir heute Energie gegeben oder geraubt?“ mit Chips aus der Liste und „Neu“.
- **Frühwarnzeichen → Stand**: Bei Achtsam oder Handeln der Block „Tank auf“ mit den 3 häufigsten Energiegebern („Heute einplanen“) und dem Energieräuber der Woche.
- **Wochenrückblick**: Energie-Grafik der Woche.

| Tabellenblatt | Inhalt |
|---|---|
| `Energie` | id, art (`gibt` oder `raubt`), titel, text, wertId, reihenfolge |
| `EnergieLog` | id, datum, ids (Komma-Liste der Einträge aus dem Abend-Check-in) |

Direktlink: `?v=energie`.

## Frühwarnzeichen
Eigene Zeichen mit Bereich, „Woran ich es merke“, Gewicht (1 bis 3), Alarm, Hilfe-Schritten und Skill, auf Wunsch mit KI formuliert. Die App zählt die Punkte der letzten Tage und zeigt eine von drei Stufen: Stabil (Welle), Achtsam (Dreieck) und Handeln (Raute), immer mit Symbol und Wort statt nur Farbe.

| Tabellenblatt | Inhalt |
|---|---|
| `Fruehwarnzeichen` | id, name, kategorie, woran, gewicht, alarm, hilfe (ein Schritt pro Zeile), skill, auto (schlaf, anspannung oder leer), reihenfolge |
| `FwEintraege` | eine Zeile pro Tag: datum und die angetippten Zeichen (IDs, durch Komma getrennt) |
| `FwEinstellungen` | eine Zeile „einstellungen“: Grenzen (achtsam, handeln, tage) und Kontakte (person, personNr, praxis, praxisNr) |

Direktlink: `?v=fwz`.

## Ohne blauen Google-Hinweis (Hülle auf GitHub Pages)
Öffnet man die `/exec`-Adresse direkt, blendet Google oben „Diese Anwendung wurde von einem Google Apps Script-Nutzer erstellt“ ein. Die Hülle im Ordner `kompass/` bettet die App stattdessen ein, dann ist der Hinweis weg.

- `Code.gs` erlaubt das Einbetten (`XFrameOptionsMode.ALLOWALL`).
- Die Bereitstellung steht auf **Zugriff: Jeder**, damit das Einbetten auch auf dem iPhone klappt (Safari schickt in eingebetteten Seiten keine Google-Anmeldung mit). Geschützt ist die App dann durch einen geheimen Schlüssel (`APP_SCHLUESSEL` in den Skript-Eigenschaften, wird automatisch angelegt). Jeder Aufruf aus dem Browser läuft über `api()` und prüft ihn. Du selbst kommst angemeldet auch ohne Schlüssel hinein.
- In den Skript-Eigenschaften `APP_ID` mit der Bereitstellungs-ID anlegen (Bereitstellen → Bereitstellungen verwalten, die lange ID). Im Editor liefert Google sonst die Test-Adresse (`/dev`), die nur angemeldet funktioniert.
- Den persönlichen Link bekommst du im Editor mit `linkOhneBanner` (steht im Ausführungsprotokoll) oder in der App unter Zahnrad → Auf den Startbildschirm. Danach führen auch die Erinnerungs-Mails zur Hülle.
- Adresse der Hülle: `https://crank3ahead.github.io/MentalHealthCoach/kompass/?a=…&k=…` (Konstante `APP.huelle` in `Code.gs`).
- Neuen Schlüssel erzeugen: Im Editor `schluesselErneuern` ausführen. Der neue Link steht im Ausführungsprotokoll; alte Links (Home-Bildschirm, ältere Mails) funktionieren danach nicht mehr.

## Sicherheit
- Funktionen ohne Unterstrich am Ende kann jeder Besucher der Web-App direkt aufrufen (`google.script.run`). Darum enden alle Funktionen für die App auf `_` und laufen nur über `api()` mit Schlüssel. Funktionen für den Editor (`linkOhneBanner`, `schluesselErneuern`, `testeKI`, `einrichten`) prüfen zuerst, ob du selbst sie ausführst. Neue Funktionen bitte nach derselben Regel anlegen.
- Gemini: In der kostenlosen Stufe darf Google Eingaben zur Verbesserung seiner Dienste nutzen und von Menschen prüfen lassen. Für diese Daten deshalb in Google AI Studio die Abrechnung für das Projekt des `GEMINI_API_KEY` aktivieren (bezahlte Stufe).
- `CLASPRC_JSON` ist ein dauerhafter Zugang zu deinem Google-Konto. Wer auf `main` schreiben darf, kann darüber Code einspielen, der als du läuft. Keine weiteren Mitarbeiter ins Repository holen. Falls der Zugang je nach außen gerät: unter https://myaccount.google.com/permissions den Zugriff von clasp entfernen und neu anmelden.

## Automatisch aus GitHub bereitstellen
Der Ablauf `.github/workflows/apps-script.yml` lädt nach jedem Merge mit Änderungen in `apps-script/` den Code per [clasp](https://github.com/google/clasp) ins Apps-Script-Projekt und macht daraus eine neue Version der bestehenden Bereitstellung. Der Link bleibt gleich.

Einmalig nötig:
1. Apps-Script-API einschalten: https://script.google.com/home/usersettings
2. Am Rechner (Node.js nötig): `npx @google/clasp@2.4.2 login`, dann den Inhalt von `~/.clasprc.json` als Secret `CLASPRC_JSON` anlegen.
3. Secrets `APPS_SCRIPT_ID` (Projekteinstellungen → Skript-ID) und `APPS_SCRIPT_DEPLOY_ID` (Bereitstellungs-ID, wie `APP_ID`).

Achtung: `clasp push` ersetzt alle Dateien im Apps-Script-Projekt. Dateien, die nur dort liegen (z. B. `Datenuebernahme`), werden entfernt. `appsscript.json` steht deshalb auf Zugriff „Jeder“ (`ANYONE_ANONYMOUS`), passend zur Hülle.
