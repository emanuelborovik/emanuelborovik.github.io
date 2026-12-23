# Koh Phangan Inselguide – Quellcode

Die Web-App liegt live unter https://emanuelborovik.github.io/kp-2612/ und wird als Symbol auf dem iPhone-Home-Bildschirm genutzt.
Dieser Ordner enthält den Quellcode. GitHub Pages veröffentlicht ihn nicht, weil der Ordnername mit `_` beginnt. Auf GitHub ist er trotzdem sichtbar, weil das Repo öffentlich ist. Deshalb heißen Unterkunft und Gym hier neutral.

## Arbeitsablauf

1. Repo klonen und die Dateien in `_kp-src/` ändern, nie direkt `kp-2612/index.html`.
2. `sh _kp-src/build.sh` baut `kp-2612/index.html` neu und schreibt einen neuen Zeitstempel in `kp-2612/version.json`.
3. Committen und `main` pushen. GitHub Pages braucht 1–10 Minuten.
   - Warten, bis `https://emanuelborovik.github.io/kp-2612/version.json` den neuen Wert zeigt.
   - Die App vergleicht beim Öffnen ihre Version mit `version.json` und lädt sich selbst neu.
4. Testen mit Playwright, am besten mit WebKit (gleiche Technik wie Safari auf dem iPhone), Ansicht 393×852.
   - Für eigene Fotos (IndexedDB) über `python3 -m http.server` testen, nicht über `file://`.
   - d3 lokal einbinden, falls das CDN nicht erreichbar ist.
5. Es gibt zusätzlich ein Claude-Artefakt „Koh Phangan Inselguide“ (Slug `f85dee33-16ad-46a5-887a-3e8d5e77fdfa`). Emanuel öffnet oft dieses, und es aktualisiert sich nicht über GitHub.
   - Jede Änderung auch dort einspielen, mit `edit_version` und gezielten Ersetzungen. Es entspricht `build/index.html` ohne `make_gh.py`, kann aber private Namen enthalten, deshalb nicht komplett überschreiben.
6. Neue Bilder als `.webp` nach `kp-2612/img/` legen und Urheber und Lizenz in `CR` in `js/parts_head.js` eintragen. Quelle: nur Wikimedia Commons mit freier Lizenz.

## Aufbau

- `head.html`: HTML und CSS im Apple-Stil, hell und dunkel. Spätere Regeln am Ende überschreiben frühere.
- `js/` (Reihenfolge wichtig, alles läuft in einem gemeinsamen Block):
  - `parts_head.js`: Regionen `R`, Kategorien `CAT`, Foto-Credits `CR`.
  - `parts_fz.js`: Essens-Gegenden `FZ`.
  - `parts_q.js`: Hilfsfunktionen.
  - `parts_map6.js`: Karte mit d3-Zoom. Enthält Marker, Routen, Beschriftungen und `pick(i)`.
    - Beschriftungen laufen über `LBL()` mit normaler Schriftgröße plus `scale(1/k)`. Sonst schiebt Safari beim Zoomen die Buchstaben ineinander.
  - `parts_sections.js`: aufklappbare Abschnitte, Sonnenuntergang, Knöpfe Zuhause und Gym.
  - `parts_marks.js`: eigene Orte („Meine“), gespeichert per Artefakt-DB oder in localStorage `kp_marks`.
  - `parts_legend.js`: Legende und Ebenen-Schalter unter der Karte (`LAY`, localStorage `kp_layers`) und `declutter()` gegen überlappende Namen.
  - `parts_where.js`: „Standort“ über GPS (`navigator.geolocation`) mit Ersatz durch Einfügen von Koordinaten oder Adresse (`parseAddr`, Tabelle `MOO` für die Dörfer), dazu die Vorschläge `sugg()`.
  - `parts_tap.js`: Antippen der Karte zeigt eine rote Nadel, den Straßenweg über `routeG()` (Dijkstra auf `GR`) und Vorschläge in der Nähe.
  - `parts_photos.js`: Fotos groß oben in der Spot-Karte und „Deine Fotos“. Eigene Fotos liegen nur auf dem iPhone, in IndexedDB `kp_photos` als ArrayBuffer.
  - `parts_live.js`: Live-Standort. Knopf unten rechts auf der Karte, die Karte folgt, Richtungskegel (Kompass oder GPS-Kurs). Bei einem gewählten Ziel: Straßenroute ab Standort, Leiste mit Restweg und Zeit, „Los“ startet das Mitfahren. Wake Lock hält den Bildschirm an.
  - `parts_wx.js`: Wetter live über Open-Meteo (ohne Schlüssel): Knopf oben rechts in der Kopfzeile und Kachel „Wetter jetzt“ in „Praktisch“ mit Regen, Wind, Wellen und Tipps (welche Küste ruhiger ist, Seegang für Boote). Letzter Stand in localStorage `kp_wx`, damit es auch ohne Netz etwas zeigt.
  - `parts_mine.js`: Modus „Nur meine Spots“ (Wunsch Emanuel, 18.12.2026): blendet Vorschläge, Schnellzugriff, Entdecken, Legende, Wetter und Fußzeile aus. Unter der Karte: „Neuen Spot eintragen“, „Hier, wo ich bin“ und die Liste „Meine Spots“. Zum Zurückholen die Datei aus `build.sh` nehmen.
  - `parts_sync.js`: Auto-Sicherung der eigenen Spots in ein privates GitHub-Repo (Standard `emanuelborovik/phangan-spots`, Datei `spots.json`). Zugangsschlüssel (fine-grained, nur dieses Repo, Contents: Read and write) liegt nur im localStorage `kp_sync` des Geräts, nie im Code. Gelöschte IDs in `del`. Nur in der GitHub-Version; das Artefakt sichert über seine eigene DB.
- `sw.js`: Offline-Modus (Service Worker), nur für die GitHub-Version. `make_gh.py` kopiert ihn mit Versionsnummer und Bildliste nach `kp-2612/sw.js` und registriert ihn. Seite: erst Netz (6 s), sonst Kopie. d3, Bilder und Symbol kommen aus dem Speicher. Neue Bilder landen automatisch in der Liste.
- `osm/`: Kartendaten aus OpenStreetMap.
  - `build.py` liest `osm.pkl` und `poi.json`. Daraus erzeugt es `mapdata.json` (Küste, Straßen, Routen ab der Unterkunft, POIs) und `graph.json` (Straßennetz für das Routing in der App).
  - Nach Änderungen an `poi.json` im Ordner `osm/` `python3 build.py` ausführen, danach `build.sh`.
  - Projektion: `x=(lon-99.95)*4000*cos(9.73°)`, `y=(9.81-lat)*4000`. 1 Einheit sind etwa 27,8 m.
- `make_gh.py`: ergänzt Meta-Tags für die Web-App, `noindex` und das Auto-Update-Skript.

## Regeln

- Echte Namen von Unterkunft und Gym und die genaue Adresse nicht in dieses öffentliche Repo schreiben.
- Den Rest der Website (`index.html`, `foto.jpg`, `logos/` im Hauptordner) nicht anfassen.
- Antworten an Emanuel auf Deutsch, kurz und fürs iPhone formatiert.
