# Schälsick Dads – Startseite

Liegt unter https://schaelsickdads.github.io/ und verlinkt auf die anderen Repos.

- `tools.json`: Kacheln (name, pfad, icon, text). Neues Tool = ein Block mehr.
- `termine.json`: Termine. Alte verschwinden automatisch. Beispiel:
  `{"titel": "Stammtisch", "start": "2026-11-20T19:30", "ende": "2026-11-20T22:00", "ort": "Brauhaus", "text": "Kurzinfo", "link": "https://..."}`
  `ende`, `ort`, `karte` (Google-Maps-Link), `text`, `link`, `papas` und `kinder` (Zahlen) sind optional. Ohne Uhrzeit (`"2026-11-20"`) wird es ein Ganztagstermin.
- `sw.js`: Service Worker. Fasst nur die Startseite an, alle Unterpfade (/walking-dads/ usw.) laufen ungefiltert durch.

## Termine eintragen (nur für Admins)
`/termin/` ist die Eintragsseite (nicht auf der Startseite verlinkt, `noindex`). Beim ersten Mal auf dem Handy einen GitHub-Schlüssel
(Fine-grained token, nur dieses Repo, Contents: Read and write) einfügen. Danach Formular ausfüllen, Speichern: die Seite schreibt
`termine.json` direkt per GitHub-API ins Repo. Ändern, Löschen und „Vergangene entfernen" gehen dort ebenfalls.

## Zusagen
Dads tippen auf der Startseite „Bin dabei" oder „Kann nicht". Es öffnet sich WhatsApp mit fertiger Nachricht, den Namen merkt sich das Handy.
Gezählt wird im WhatsApp-Chat. Wer möchte, trägt die Zahl auf `/termin/` mit + und − nach, sie erscheint dann als „N dabei".

## Termin vorschlagen
Auf der Startseite gibt es das Feld „Termin fehlt? Schlag ihn vor". Es erzeugt eine fertige WhatsApp-Nachricht mit Titel, Datum, Uhrzeit und Ort.
In `index.html` kann bei `FABIAN_WA` optional eine WhatsApp-Nummer (z. B. `49151...`) eingetragen werden. Achtung: Sie steht dann öffentlich im Code.
Leer gelassen wählt der Absender den Chat selbst (Fabian oder Gruppe).

## Teilen und „Neu hier?"
- Pro Termin öffnet „💬 Teilen" einen Dialog mit einem Story-Bild (1080 x 1920) für WhatsApp-Status und Instagram-Story, plus den Text für WhatsApp.
- `config.json`: `community_link` (WhatsApp-Einladungslink, muss mit https://chat.whatsapp.com/ beginnen), `instagram` (Name ohne @) und `regeln` (Liste).
- Unten gibt es eine Tab-Leiste (Termine, Werkzeuge, Neu hier). `https://schaelsickdads.github.io/#neu` öffnet „Neu hier“ direkt, gedacht für die Instagram-Bio.

## Orte

- `orte.json`: Liste der Orte (name, art, stadtteil, text, karte, lat, lon). Arten mit eigener Farbe: Spielplatz, Kindercafé, Brunch, Ausflug, Kneipe (ohne Kids), Sonstiges.
- Eintragen, ändern und löschen geht auf `/termin/` im Reiter „📍 Orte“. „Suchen“ findet den Kartenpunkt über OpenStreetMap (Nominatim) und füllt Breite und Länge aus.
- Ohne `lat`/`lon` steht ein Ort nur in der Liste, nicht auf der Karte.
- Die Karte nutzt Leaflet (liegt unter `vendor/leaflet/`, wird erst beim Öffnen der Kartenansicht geladen) mit OpenStreetMap-Kacheln.

## Papa baut op

`/papa-baut-op/` ist ein Aufbauspiel nach dem Springfield-Prinzip: Nach dem Hochwasser die Schäl Sick wieder aufbauen, Leute auf Echtzeit-Aufgaben schicken, Gebäude einsammeln, Land freikaufen, andere Papas über ihren Nachbarn-Link besuchen.
- `daten.js`: Gebäude, Leute, Aufgaben und Story (Zahlen hier anpassen).
- `grafik.js`: alle Gebäude und Fahrzeuge als räumliche Zeichnung. `welt.js`: Boden, Licht, Wetter und Bewegung. `figuren.js`: Holzfiguren aus Einzelteilen. `art.js`: Kronkorken. `spiel.js`: Spiel-Logik.
- Kapitel 2 „Kalk“: eigene Karte, erreichbar mit der Linie 9 (Knopf oben rechts). Vier alte Fabrikhallen werden in je 3 Bauphasen umgebaut (`HALLS` in `daten.js`), alle 3 Stunden hält ein Güterzug für 30 Minuten.
- Spielstand nur im Browser (localStorage), Umzug aufs neue Handy per Sicherungscode im Menü. Im Dezember gibt es Schnee und das Advent-Event, abends gehen die Lichter an.

## Jupps Papa-Café

`/papa-cafe/` ist ein gemütliches 3D-Aufbauspiel: Läden an einer Straße einrichten, mit Stammgästen reden und eine Geschichte in fünf Kapiteln erleben.
- Alles steckt in `papa-cafe/index.html` (three.js r128 kommt von cdnjs). `og.jpg` ist das Vorschaubild für WhatsApp.
- Der Text der Hauptgeschichte steht im Block `STORYTEXT`, die Gespräche der Stammgäste in `REDEN`.
- Spielstand nur im Browser (localStorage, `papa-cafe-2`).
- Staffel 2 „Jlöcksgass“: Läden ab Index 5 in `LAEDEN`, Kapitel im selben `STORYTEXT`, offen nach der letzten Szene von Staffel 1. Der rote Hebel im Waschsalon (Block „Der rote Hebel“) schaltet in die Disco um. Jeder weitere Laden bekommt eine eigene Parallelwelt.
- Licht, kleine Animationen und Straßenleben stehen im Block „Glanz“, Figuren in `person()`. Wird es auf einem Handy zu langsam, schalten sich die feinsten Effekte ab.
- Kronkorken-Blatt (`SCHATZ`, `DEKO`, `LOOKS`) und „Du als Gast“ (`gastBlatt`, bleibt nur auf dem eigenen Handy).

## Jupp: Wo ist Hasi?

`/wo-ist-hasi/` ist ein kurzes Retro-Abenteuer (160 x 144 Pixel, vier Farbtöne) mit Steuerkreuz, A und B.
- Alles steckt in `wo-ist-hasi/index.html`, ohne externe Dateien. `og.png` ist das Vorschaubild für WhatsApp.
- Dialoge stehen in `reden`, der Trotzanfall in `wahl` und `ZUG`, die Karte bei `area` und `add`.
- Spielstand nur im Browser (localStorage, `jupp-hasi-1`), wird nach dem Durchspielen gelöscht. Pixelschrift: Press Start 2P (OFL).
