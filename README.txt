NAVTOOL v6 – Website, Offline-App, Status & Admin
Hochladen: Alle Dateien in dein GitHub-Repository (Hauptordner) legen, bestehende ersetzen, CNAME behalten.
Ordner: /app/ Download-Seite · /app/start/ die App · /simulator/ Steering Simulator · /status/ Status · /admin/ Admin-Tool
Bilder: /pic/allgemein/ (Logo, Icons) · /pic/weather/ · /pic/navtext/ · /pic/app/
Konfiguration: /data/config.json (wird vom Admin-Tool geschrieben). Bei Dateiänderungen in sw.js die Version (navtool-app-v10) erhöhen.
Admin: GitHub-Token (Contents: Read & Write) unter Admin > GitHub eintragen, damit "Speichern" ins Repository schreibt.
Besucherzähler: abacus.jasoncameron.dev, Namespace navtool.de.

Neu in v6: Simulator mit Hebel-Maschinentelegraf, Logo im Handrad, grafische Obere Leiste · Cookie-Hinweis (alle Seiten außer Simulator und App; Besucherzähler nur nach Zustimmung) · App-Werbung statt Admin-Link und ohne Impressum · App geräteabhängig (Handy hoch/quer, iPad, Desktop). Das Admin-Tool bleibt unter /admin/ erreichbar, nur ohne Link.

Neu in v7: Footer-Link "Ersteller" (neben Cookies und Status) führt zu /me/ (Über-mich-Website von Simon).

Neu in v10 – SailingApp, Konto und Supabase:
/sailingapp/ = SailingApp (eigene installierbare App, eigener Service Worker, eigene Offline-Daten).
/app/ = Download-Seite für beide Apps (NavTool und SailingApp).
/konto/ = Registrierung, Anmeldung, Dashboard (Reisen mit Mitgliedern, Favoriten, Kalkulationen). Ein Konto gilt für alle Apps auf navtool.de.
Einrichtung: siehe SUPABASE-ANLEITUNG.txt. Pflicht: supabase/schema.sql im Supabase SQL Editor ausführen und den anon-Key in assets/supabase-config.js eintragen.
Bei Dateiänderungen: in sw.js (navtool-app-v13) und sailingapp/sw.js (sailing-v4) die Version erhöhen.

Neu in v11 – Furuno-Simulatoren: /navtext/ = NAVTEX NX-700 (Gerätebild mit klickbaren Tasten), /navtext/navtext-stations.html = neue Seekarte mit Sendestationen und Empfangsgebieten (Leaflet, Esri Ocean, OpenSeaMap; online nötig), /inmarsat/ = Inmarsat-C FELCOM 15, /simulator/ = Steering mit HAND/NFU/AUTO. Neue Dateien: assets/furuno.js, furuno.css, sim-data.js. sw.js jetzt navtool-app-v14.

Neu in v12 – eine App, Menü, Sprachen, Admin:
/app/ = Download-Seite für EINE App (NavTool inklusive SailingApp). /sailingapp/ hat keine eigene Installation und keinen eigenen Service Worker mehr; sw.js (navtool-app-v15) cached sie mit. Alte SailingApp-Installationen räumen sich beim nächsten Öffnen selbst auf.
Kopfleiste: wenige Kategorien (Navigation, Regeln & Funk, Simulatoren, Segeln), Unterpunkte öffnen beim Darüberfahren. Menü-Einträge stehen in assets/navtool-global.js (const MENU). Rechts: App-Werbung, Sprachwahl DE/EN/FIL mit Drei-Punkte-Knopf für weitere Sprachen, Konto.
Sprachen: Deutsch, English und Filipino laufen komplett offline über assets/i18n-dict.js (Schlüssel = deutscher Originaltext). Weitere Sprachen (Drei-Punkte-Knopf) übersetzt der Browser-Übersetzungsdienst von Google maschinell, dafür ist Internet nötig. COLREG und WEATHER haben eigene englische Inhalte und folgen der gemeinsamen Sprachwahl; Filipino zeigt dort die englischen Fachtexte.
Fehlende Übersetzungen finden: Seite mit ?i18n=debug öffnen, in der Browser-Konsole erscheint die Liste der Texte ohne Übersetzung. Neue Texte einfach als Zeile in assets/i18n-dict.js ergänzen.
Admin (/admin/): Anmeldung mit dem normalen NavTool-Konto, Zugriff nur für Konten in der Tabelle public.admins. Einrichtung: supabase/admin.sql ausführen (E-Mail unten im Skript anpassen). Das feste Passwort im alten Admin-Code ist entfernt.
Bei Dateiänderungen: sw.js Version (navtool-app-v15) erhöhen.

Neu in V13 – Radar-Simulator: /radar/ (Furuno FAR-2228 NXT BB nachempfunden, mit AIS, Parallel Index, EBL/VRM, CPA/TCPA, Zufallsziele). Eingebunden in Menü, App-Kacheln, Suche, sw.js (navtool-app-v16) und data/config.json (Modul radar).

Neu in V14 – App im iOS-Look (große Titel, gruppierte Listen, Tab-Leiste in voller Breite, Wischen zurück), Kategorien in App und Startseite (Navigation, Kalkulation, Simulatoren, Wetter, Regeln), Radar eingebunden, automatischer Offline-Download aller Inhalte (sw.js navtool-app-v17), Radar-Werte per Antippen eintippbar.

Neu in V15 – Apple-Stil: Website und App im neuen Design (SF-Schrift, Glas-Leisten, Federanimationen, Einblenden beim Scrollen, Parallax). App: kollabierender Titel, schwebende Tab-Leiste mit gleitender Markierung, Wischen zurück mit Mitzieh-Effekt. Alle Änderungen stehen am Ende von assets/navtool-global.css, assets/navtool-global.js, app/start/app.css und app/start/app.js (sw.js navtool-app-v18).

Neu in V16 – Wind, Anker, Variation, Lichter-Sektoren:
CALC: neue Rechner Variation & Deviation (rwK <-> Kompasskurs, mit Rechenweg, Merkregeln und Kompass-Grafik), Windrechner (wahr <-> scheinbar mit Wind-Dreieck, Vorbild ClearShip) und Ankerrechner (Kettenlaenge, Scope, Katenarie-Grafik). Die Rechner koennen jetzt Auswahlfelder, Live-Berechnung, Grafiken und eine Erklaerung unter dem Ergebnis.
WEATHER: Wind-Abschnitt mit Wind-Dreieck und Windrose (assets/wind-vector.js, gemeinsam mit CALC).
COLREG: neue Abschnitte Lichter-Sektoren (SICHTBARKEIT), Sektorenfeuer und Buchstabiertafel (NATO/IMO mit Morse und Vorlesen) in colreg/extras.js; Knoten als Bildfolge (Schritt 1 bis fertig).
Neue Dateien: assets/wind-vector.js, colreg/extras.js. sw.js jetzt navtool-app-v19.

Neu in V17 – Redesign Violett / Mint / Gelb:
- Alle Seiten: Farbwelt von Teal/Blau auf Violett (Flächen), Mint (Akzente) und Gelb umgestellt (Skript-Umstellung aller Farbwerte, semantische Farben wie Rot/Grün/Gelb bleiben).
- Neues handgeschriebenes Logo (violetter Hintergrund, Nav in Mint, Tool in Gelb): pic/allgemein/logo.svg (schreibt sich im Header selbst), logo.png, Icons, favicon.ico, apple-touch-icon.
- assets/nt-doko.css: gemeinsame Design-Ebene (federnde Buttons, gestaffelte Einlauf-Animation, Handschrift-Akzente). Auf allen Seiten eingebunden.
- /me/: komplett neu (farbige Seiten, dicke Konturen, Handschrift-Überschriften mit gezeichneter Unterstreichung, Lauftext-Band).
- Hinweis: Farben/Schrift/Animation sind an doko.studio angelehnt, aber nicht 1:1 aus dessen Code übernommen. Schrift: Caveat (Google Fonts), offline Fallback Handschrift-System-Fonts.
sw.js jetzt navtool-app-v20, logoVersion 2 in data/config.json.

Update V17 (nautisches Logo + Missweisungs-Rechner):
- Logo nautisch: Navy-Violett mit Wellen, Mint "Nav", gelbes "Tool" mit Tau und Anker (animiert). Alle Icons und das Favicon neu. logoVersion 3.
- CALC: neuer Rechner "Missweisung aktuell (Jahr)": Kartenjahr, Grad/Minuten, Minuten pro Jahr, aktuelles Jahr -> Missweisung heute, mit Rechenweg.
- sw.js navtool-app-v21.

Update V18 (Korrekturen und GitHub-Beschreibung):
- CALC korrigiert: Besteckrechnung rechnet jetzt mit Abweitung (Δλ · cos Mittelbreite), Feuer in der Kimm mit 2,08 · (√Auge + √Feuer), Radarhorizont mit 2,21 · √Höhe (4/3-Erdradius). Label "Stromdreieck" statt "Stromdreck".
- data/config.json: Markenfarbe auf Mint (#7cf2b6), damit die Akzentfarbe nicht mehr Teal überschreibt.
- README.md: Beschreibung aller Funktionen für GitHub. sw.js navtool-app-v22.

