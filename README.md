# NavTool

**Maritime Navigation Workspace** · [navtool.de](https://navtool.de)

NavTool bündelt Navigation, Rechner, Wetterwissen, Seemannschaft und Geräte-Simulatoren in einer Website, die sich als **Offline-App** auf iPhone, iPad, Android und Computer installieren lässt. Gedacht für Ausbildung, Lehre und den Alltag an Bord. Die Oberfläche läuft auf Deutsch, Englisch und Filipino.

> **Hinweis:** NavTool ist ein Lern- und Hilfsmittel. Es ersetzt weder amtliche Seekarten und Nautische Veröffentlichungen noch zugelassene Navigationsgeräte. Die Simulatoren sind Ausbildungsmodelle, keine Originalgeräte.

---

## Inhalt

1. [Überblick](#überblick)
2. [Weather](#weather)
3. [Calc (Rechenblatt)](#calc-rechenblatt)
4. [COLREG & Seemannschaft](#colreg--seemannschaft)
5. [Simulatoren](#simulatoren): Steering, Radar, NAVTEX, Inmarsat-C
6. [Karte & Route (MAP)](#karte--route-map)
7. [SailingApp](#sailingapp)
8. [Konto, Admin, Status, App](#konto-admin-status-app)
9. [Technik](#technik)
10. [Repository-Struktur und Veröffentlichung](#repository-struktur-und-veröffentlichung)

---

## Überblick

| Bereich | Pfad | Kurzbeschreibung |
|---|---|---|
| Startseite | `/` | Einstieg mit Kategorien und Suche über alle Module |
| Karte & Route | `/map/` | Start, Ziel, Waypoints; Distanz, Fahrzeit, ETA |
| NAVTEX Stationen | `/navtext/navtext-stations.html` | Seekarte mit Sendestationen und Empfangsgebieten |
| Rechner | `/calc/` | 11 Rechner mit Rechenweg, Erklärung und Grafiken |
| Wetter | `/weather/` | Wind-Rechner, Wolken, Strömungen, Meteorologie-Wissen, Wetterkarten |
| COLREG | `/colreg/` | KVR, Lichter, Sektoren, Schall, Tonnen, Praxis, Knoten, Alphabet |
| Steering | `/simulator/` | Ruderganger-Simulator mit Telegraf, HAND/NFU/AUTO |
| Radar | `/radar/` | Furuno FAR-2228 NXT BB nachempfunden, mit AIS, EBL/VRM, CPA/TCPA |
| NAVTEX | `/navtext/` | Furuno NX-700 mit klickbaren Tasten |
| Inmarsat-C | `/inmarsat/` | Furuno FELCOM 15 mit EGC-Empfang |
| SailingApp | `/sailingapp/` | Reise-, Boots- und Crewverwaltung, Ankerwache, Logbuch |
| Konto | `/konto/` | Ein Konto für alle Apps, Reisen, Favoriten |
| App | `/app/`, `/app/start/` | Installation und die App selbst |
| Status / Admin | `/status/`, `/admin/` | Modulstatus und Verwaltung |

---

## Weather

Die Wetter-Seite fasst Meteorologie für Navigation und Seemannschaft zusammen.

### 01 · Overview: Meteorologie auf einen Blick
- **Wolkenstockwerke:** 0–2 km (Stratus, Stratocumulus, Cumulus), 2–7 km (Altostratus, Altocumulus), 7–13 km (Cirrus, Cirrocumulus, Cirrostratus), alle Höhen (Cumulonimbus)
- **Themen:** Wolkenbildung, Drucksysteme, Fronten, Wind, Seegang, Strömungen, GRIB-Daten

### 02 · Wind: Scheinbarer → wahrer Wind (Vektorrechner)
- **Eingabe:** Schiffskurs (°T), Fahrt durchs Wasser (kn), scheinbare Windgeschwindigkeit (kn), Winkel ab Bug (0–180°), Seite (Steuerbord/Backbord)
- **Ausgabe:** wahre Windgeschwindigkeit, wahre Windrichtung (°T), Beaufort-Stärke mit Wellenhöhe und Seegangsbeschreibung, scheinbare Windrichtung
- **Grafik:** Wind-Dreieck (wahrer Wind + Fahrtwind = scheinbarer Wind) und Windrose mit Kurs, scheinbarem und wahrem Wind
- **Beaufort-Skala:** Stufen 0–12 von „Windstille“ bis „Orkan“

**Rechnung** (Winkel ab Bug, + Steuerbord):

```
Quer   = AWS · sin(AWA)
Längs  = AWS · cos(AWA) − Fahrt
TWS    = √(Quer² + Längs²)
TWA    = atan2(Quer ; Längs)
wahre Windrichtung (°T) = Kurs + TWA   (mod 360)
```

### 03 · Pressure Systems: Hoch & Tief auf beiden Halbkugeln
- **Nordhalbkugel:** Tief gegen den Uhrzeigersinn, Hoch im Uhrzeigersinn
- **Südhalbkugel:** Tief im Uhrzeigersinn, Hoch gegen den Uhrzeigersinn
- **Wetterkarten-Merksatz:** enge Isobaren = großer Druckgradient = meist stärkerer Wind; Warmfront = Halbkreise, Kaltfront = Dreiecke, Okklusion = Kombination

### 04 · Dictionaries: Wolken-Buch und Strömungs-Lexikon
- **Wolken-Buch:** zehn Hauptgattungen (Cumulus, Stratocumulus, Stratus, Altocumulus, Altostratus, Nimbostratus, Cirrus, Cirrocumulus, Cirrostratus, Cumulonimbus) mit Höhe, Erscheinung und nautischer Bedeutung
- **Strömungs-Lexikon:** Golfstrom, Nordatlantikstrom, Kanarenstrom, Labradorstrom, Humboldtstrom, Benguelastrom, Agulhasstrom, Kuroshio, Oyashio, Ostaustralstrom; filterbar nach warm, kalt, alle; mit Verlauf, Gebieten, Nebel- und Seegangsrisiken

### 05 · Course Knowledge: Meteorologie aus den Kursunterlagen
- Wolkenbildung · Nebel (warm, kalt, Strahlung) · Warmfront, Kaltfront, Okklusion · Isobaren & Druckgradient · Fetch & Seegang · Freak Waves · GRIB-Daten · Ekman-Schicht · Wetter & Routenplanung · Wetterkarte systematisch lesen · Witterungs- vs. Klimanavigation

### 06 · Live Tools: Wetterkarten
- Windy als eingebettete Karten: **Regenradar**, **Windkarte**, **Druck / Isobaren**

### 07 · Weitere Wetterquellen
- DWD Bodenwetterkarten · Windy · NAVTEX-Wetterdaten · Canada Ice Conditions · OpenSeaMap · Link zum NavTool-Rechner

---

## Calc (Rechenblatt)

Alle Rechner zeigen Eingaben, Ergebnis und (wo vorhanden) den **Rechenweg** sowie eine **Erklärung**; Ergebnisse lassen sich drucken oder als PDF speichern. Mehrere Rechner rechnen live und zeichnen eine Grafik.

### Navigation

| Rechner | Beschreibung |
|---|---|
| **Besteckrechnung** | Mittelbreitensegeln: Distanz und rwK zwischen zwei Positionen |
| **Großkreisnavigation** | Distanz und Anfangskurs auf dem Großkreis |
| **Stromdreieck** | Fahrt und Kurs über Grund aus Kurs, Fahrt und Strom |
| **UTC-Rechner** | Ortszeit in UTC umrechnen |
| **Feuer in der Kimm** | geografische Sichtweite aus Augen- und Feuerhöhe |
| **Radarhorizont** | Radarreichweite aus Antennenhöhe |

```
Besteckrechnung (Mittelbreitensegeln)
  Δφ        = (φB − φA) · 60                 [sm]
  φm        = (φA + φB) / 2
  Abweitung = Δλ[′] · cos φm                 [sm]
  Distanz   = √(Δφ² + Abweitung²)
  rwK       = atan2(Abweitung ; Δφ)

Großkreis
  Distanz     = 3440,065 · arccos( sin φ1 · sin φ2 + cos φ1 · cos φ2 · cos Δλ )   [sm]
  Anfangskurs = atan2( sin Δλ · cos φ2 ; cos φ1 · sin φ2 − sin φ1 · cos φ2 · cos Δλ )

Stromdreieck (Vektoraddition)
  x = v · sin(Kurs) + Drift · sin(Setzung)
  y = v · cos(Kurs) + Drift · cos(Setzung)
  FüG = √(x² + y²)      KüG = atan2(x ; y)

UTC
  UTC = Ortszeit − Zeitzone

Feuer in der Kimm
  Sichtweite[sm] = 2,08 · (√Augeshöhe[m] + √Feuerhöhe[m])

Radarhorizont (4/3-Erdradius)
  Horizont[sm] = 2,21 · √Antennenhöhe[m]
```

### Kompass

| Rechner | Beschreibung |
|---|---|
| **Gyro Error (Sonnenazimut)** | Kreiselfehler aus einer Sonnenpeilung: TB, GE, TC, TE, D, MB |
| **Variation & Deviation** | rwK ↔ Kompasskurs mit Missweisung, Ablenkung und Kompass-Grafik |
| **Missweisung aktuell (Jahr)** | Missweisung aus Kartenwert, Kartenjahr und jährlicher Änderung |

```
Gyro Error
  Sonnenort (GHA, Deklination) aus Datum und UTC, Näherung nach Meeus (ca. 0,01°)
  LHA = GHA ± λ                (Ost +, West −)
  TB  = atan2( −sin LHA ; tan Dek · cos φ − sin φ · cos LHA )     True Bearing
  GE  = TB − Kreiselpeilung                                       Gyro Error
  TC  = Kreiselkurs + GE                                          True Course
  TE  = TC − Kurs magnetisch                                      Total Error
  D   = TE − Variation                                            Deviation
  MB  = TB − TE                                                   Magnetic Bearing

Variation & Deviation          (Ost = +, West = −)
  Kompass → rechtweisend :  rwK = KK + Dev + Var
  rechtweisend → Kompass :  KK  = rwK − Var − Dev
  Variation heute        :  Var = Kartenwert ± (aktuelles Jahr − Kartenjahr) · Minuten pro Jahr

Missweisung aktuell
  Änderung gesamt = (aktuelles Jahr − Kartenjahr) · Min/Jahr
  Missweisung     = Kartenwert ± Änderung gesamt      (Abnahme −, Zunahme +)
  Wird der Betrag negativ, wechselt die Richtung (E ↔ W)
  Beispiel: 3°20′ E (2018), Abnahme 8′/Jahr, heute 2026 → 3°20′ − 1°04′ = 2°16′ E
```

### Wetter & Segeln

| Rechner | Beschreibung |
|---|---|
| **Windrechner (Wind-Dreieck)** | wahrer ↔ scheinbarer Wind, mit Vektordiagramm und Beaufort |
| **Ankerrechner** | Kettenlänge, Scope und Katenarie-Grafik |

```
Windrechner (Winkel ab Bug)
  wahr → scheinbar :  Quer = TWS · sin(TWA)
                      Längs = TWS · cos(TWA) + Fahrt
                      AWS = √(Quer² + Längs²)     AWA = atan2(Quer ; Längs)
  scheinbar → wahr :  Quer = AWS · sin(AWA)
                      Längs = AWS · cos(AWA) − Fahrt
                      TWS = √(Quer² + Längs²)     TWA = atan2(Quer ; Längs)
  Beispiel: TWS 15 kn, TWA 60°, Fahrt 6 kn → AWS 18,7 kn, AWA 44°

Ankerrechner
  effektive Tiefe D = Wassertiefe + Tide bis HW + Bughöhe
  nur Kette         : Länge = 15 m + 2 · D
  Leine + Kette     : Länge = 15 m + 4 · D
  Windzuschlag      : bis 30 kn ×1,0 · bis 40 kn ×1,25 · bis 50 kn ×1,5 · darüber ×2
  Scope             = Länge ÷ D
  Beispiel: 5 m Tiefe, 1 m Bughöhe, 12 kn → D = 6 m, Kette 27,0 m, Scope 4,5 : 1
  Grafik: Kette als Katenarie, Teil liegt am Grund (vereinfachtes Modell)
```

---

## COLREG & Seemannschaft

Interaktives Nachschlagewerk zu den Kollisionsverhütungsregeln (KVR/COLREG) und zur Seemannschaft, zweisprachig (DE/EN).

- **KVR / COLREG:** Regeln gruppiert in 4–10 (Allgemeines/Steuern), 11–19 (Ausweichregeln), 20–31 (Lichter), 32–37 (Schall), 38 (Ausnahmen); Suche und Gruppenfilter
- **Lichter:** Lichterführung von 14 Fahrzeugtypen mit Grafik (Maschinenfahrzeug, Schlepper, Segler, Fischer, manövrierunfähig, manövrierbehindert, tiefgangbehindert, Lotse, vor Anker, auf Grund, Wasserflugzeug, Motorsegler, Bagger, Minenräumer)
- **Sichtbarkeit (Lichter-Sektoren):** Draufsicht auf das Schiff; per Regler siehst du, welche Lichter aus welcher Richtung sichtbar sind, samt Hinweis auf Ausweichpflicht
- **Sektorenfeuer:** Leuchtturm mit weißem, rotem und grünem Sektor; Schiff per Regler verschieben; Kennung lesen (z. B. `Oc WRG 10s 25m 15/12/12M`); Farbwechsel als Standlinie
- **Schall:** Schall- und Lichtsignale (Kurs- und Manöversignale, Überholen, Zweifel, Engstelle, verminderte Sicht, Notzeichen, Signale für Kanäle und Schleusen)
- **Tonnen:** Kardinalzeichen (N, O, S, W), Lateralzeichen (Backbord, Steuerbord), Mitte-Fahrwasser, Einzelgefahr, Sonderzeichen, Wrackmarkierung
- **Praxis:** animierte Begegnungssituationen (Kreuzende Kurse, Überholen, Gegenkurs, verminderte Sicht) zum Üben der Ausweichregeln
- **Knoten:** Palstek, Achtknoten, Webeleinenstek, Schotstek, Kreuzknoten, Rundtörn mit zwei halben Schlägen, Rollstek, Ankerstek, jeweils als Bildfolge mit Schritt-für-Schritt-Text und Verwendung
- **Alphabet:** NATO/IMO-Buchstabiertafel mit Aussprache und Morsezeichen; Text buchstabieren, Vorlesen, Morse-Ton

```
Lichter-Sektoren (Winkel ab Bug im Uhrzeigersinn)
  Topplicht       225°  = 2 · 112,5°    (recht voraus bis 22,5° achterlicher als querab)
  Seitenlichter   je 112,5°              (Grün Steuerbord, Rot Backbord)
  Hecklicht       135°  (Schlepplicht gelb, gleicher Sektor)
  112,5° + 112,5° + 135° = 360°
  Du siehst Grün → du bist Kurshalter · du siehst Rot → du bist ausweichpflichtig (Regel 15)
  Nur Hecklicht → du kommst von achtern auf (Regel 13)
```

---

## Simulatoren

### Steering Simulator
Ruderganger-Training mit Handrad und Maschinentelegraf.
- **Betriebsarten:** HAND, NFU (Non-Follow-Up, Tiller mit Feder-Rückstellung), AUTO (Sollkurs, ±1°, mit Shift ±10°)
- **Freie Fahrt** oder **Üben-Modus** mit vorgegebenen Kursen (Üben nur im Handbetrieb)
- **Fokus:** Steuern, Telegraf oder beides; **Genauigkeit:** Anfänger ±3°, Standard ±1°, Experte ±0,5°
- **Anzeigen:** Kurs, Rate of Turn (°/min), Fahrt (kn), Rudergerät, Maschinentelegraf von „Voraus“ bis „Achteraus“
- **Bedienung:** Handrad ziehen, ←/→ Ruder, ↑/↓ Telegraf, Leertaste Mittschiffs; läuft im Querformat

### Radar (Furuno FAR-2228 NXT BB nachempfunden)
- **Ziele:** Schiffe, Tonnen, Land, zufällig neu würfeln; Eigenschiff mit Kurs und Fahrt; Zeitraffer 1×, 5×, 15×
- **AIS:** ein/aus, Anzeige „Name & Daten“ oder „nur Distanz & Peilung“
- **Bedienung:** Messbereich ±, Gain / Sea / Rain, EBL und VRM, Parallel Index, Vektoren, Zielerfassung per Tab/Enter, Alarm quittieren, STBY/TX
- **Darstellung:** North-up, Head-up, Course-up
- **CPA/TCPA:** Alarmgrenzen einstellbar (Standard 0,5 sm CPA, 12 min TCPA)

```
CPA / TCPA (Relativbewegung)
  Relativposition P (Ziel − Eigenschiff), Relativgeschwindigkeit V (Ziel − Eigenschiff)
  TCPA = − (P · V) / |V|²
  CPA  = | P + V · TCPA |
```

### NAVTEX (Furuno NX-700)
Gerätebild mit klickbaren Tasten und LCD-Bildschirm.
- **Menü:** Message Display, Message List, Station Select, Message Type Select, Coverage Area, Receiver Status
- **Stationen (B1):** Pinneberg (L), Den Helder (K), Oostende (T), Niton (E), Cullercoats (C), Rogaland (F), Skagen (R), Tórshavn (M); Empfang nur, wenn das Schiff in der Reichweite liegt
- **Meldungstypen (B2):** A Navigationswarnung, B Wetterwarnung, C Eisbericht, D SAR/Piraterie, E Wettervorhersage, F Lotsendienst, G AIS, J Satnav, K andere Navigationshilfen, L Navigationswarnung 2 (A, B, D, L nicht abschaltbar)
- **Funktionen:** Meldungen lesen, blättern, quittieren (ACK), drucken, Alarm-LED, Distress-Taste, Selbsttest
- **Standorte:** Deutsche Bucht, Englischer Kanal, Skagerrak, nördliche Nordsee, NAVAREA I–IV, VIII
- **Stationskarte** (`/navtext/navtext-stations.html`): Sendestationen und Empfangsgebiete auf Esri-Ocean-Karte mit OpenSeaMap (online nötig)

### Inmarsat-C (Furuno FELCOM 15)
- **Startvorgang:** ROM/RAM/GNSS-Test, Login in die Ozeanregion
- **Ozeanregionen:** AOR-E, AOR-W, POR, IOR
- **EGC-Inbox (SafetyNET):** Prioritäten Distress, Urgency, Safety, Routine; ungelesene Meldungen markiert; lesen, drucken, löschen
- **EGC Setup:** NAV-Warnungen (NAVAREA), MET-Warnungen, MET-Vorhersagen, SAR/Distress-Relay, Piraterie/ASAM ein- und ausschalten
- **Weitere Menüs:** Terminal Status (Position per GNSS, Signal), Log, Self Test, Ocean Region
- **Bedienung:** Funktionstasten F1–F6, Zifferntastatur, Distress-Taste, Print, Log, Menu, Power

---

## Karte & Route (MAP)

- **Route planen:** Start und Ziel suchen oder auf der Karte setzen, beliebig viele Waypoints (per Drag & Drop verschiebbar), Start/Ziel tauschen
- **Routing:** direkt/Großkreis (lokal, funktioniert immer) oder Seeroute über einen Routing-Dienst
- **Ergebnis:** Distanz in sm und km, Fahrzeit, ETA aus Abfahrtszeit und Geschwindigkeit
- **Karte:** Leaflet mit Seekartenansicht

```
Fahrzeit = Distanz[sm] ÷ Geschwindigkeit[kn]
ETA      = Abfahrt + Fahrzeit
```

---

## SailingApp

Offline-fähige Verwaltung für Boot, Reise und Crew (Teil der NavTool-App).

- **Reisen:** Reise-Planer „Start. Ziel. Route.“, Stopps benennen, GPX-Export, Reise aus der Cloud laden, Mitglieder einladen
- **Logbuch:** Einträge mit Datum, Position, Kurs/Fahrt und Notiz
- **Ankerwache:** Ankerposition und Radius, Alarm bei Verlassen des Kreises, Standort teilen
- **Kompass & GPS:** Gerätekompass und GPS; Anbindung an einen **Signal-K**-Server
- **Notruf-Assistent:** Mayday und Pan-Pan mit geführter Eingabe
- **Boot und Bord:** Aufgaben, Wartungspläne (mit Intervall und Fälligkeit), Ausrüstung & Ersatzteile, Inventar & Stauorte, Checklisten, Dokumente, Bootsplan mit Aufgaben-Markern
- **Versorgung:** Ausgaben (Auswertung nach Kategorie und Monat), Proviant (Haltbarkeit), Rezepte, Bordapotheke (Ablaufdatum)
- **Crew & Rollen:** Eigentümer, Kapitän, Crew, Betrachter (Betrachter dürfen nichts ändern)
- **Daten:** CSV/Excel-Import, Sicherung, optional Cloud-Abgleich über das NavTool-Konto

---

## Konto, Admin, Status, App

- **Konto (`/konto/`):** Registrieren, Anmelden, Passwort zurücksetzen; Dashboard mit Reisen (SailingApp), Favoriten, einem Bereich für gespeicherte Kalkulationen und Profil; **ein Konto für alle Apps**
- **Admin (`/admin/`):** Anmeldung mit dem normalen Konto, Zugriff nur für Admin-Konten; Registrierungen der letzten 30 Tage, Website-Status, allgemeine Einstellungen, Konten bearbeiten, Passwort setzen, Konto löschen
- **Status (`/status/`):** zeigt, welche Module gerade aktiv sind
- **App (`/app/`, `/app/start/`):** Installationsanleitung für iPhone/iPad, Android und Computer; App-Start mit Kategorien (Navigation, Kalkulation, Simulatoren, Wetter, Regeln), Suche und Favoriten; lädt alle Inhalte automatisch für die Offline-Nutzung
- **Sprachen:** Deutsch, English, Filipino komplett offline; weitere Sprachen über den Übersetzungsdienst des Browsers
- **Cookies:** Hinweis auf allen Seiten außer Simulator und App; der anonyme Besucherzähler läuft nur nach Zustimmung

---

## Technik

- **Frontend:** reines HTML, CSS und JavaScript, keine Build-Schritte
- **Offline:** Service Worker (`sw.js`) und Web-App-Manifest; Version in `sw.js` bei Dateiänderungen erhöhen
- **Karten:** Leaflet, Esri Ocean, OpenSeaMap (online)
- **Konto und Daten:** Supabase (Tabellen in `supabase/schema.sql`, Admin-Rechte in `supabase/admin.sql`, Zugangsdaten in `assets/supabase-config.js`)
- **Design:** Violett, Mint und Gelb, SF-Schrift, Glas-Leisten und Federanimationen (`assets/navtool-global.css`, `assets/nt-doko.css`)
- **Geräte-Engine:** `assets/furuno.js` (Gerätebild, klickbare Tasten, LCD) für NAVTEX und Inmarsat-C
- **Grafiken:** SVG, gemeinsamer Wind-Code in `assets/wind-vector.js`

## Repository-Struktur und Veröffentlichung

```
/                     Startseite, sw.js, manifest, CNAME
/calc /weather /colreg /map /radar /simulator /navtext /inmarsat /sailingapp
/konto /admin /status /app /me
/assets               gemeinsame CSS, JS, Übersetzungen, Geräte-Engine
/pic                  Bilder (Logo, Wetter, NAVTEX, Inmarsat, App)
/data/config.json     Module und Marke
/supabase             Datenbank-Skripte
```

Veröffentlichen mit **GitHub Pages**: alle Dateien in das Repository legen (Hauptordner), unter *Settings › Pages* Branch `main`, Ordner `/ (root)` wählen; die Datei `CNAME` für die eigene Domain behalten.

---

© NavTool · Ersteller: Simon Fischer
