# BioLern – Der Mensch: Informationssysteme

Webbasierte Lern-App (deutschsprachige UI) zu den Kapiteln 6, 7, 10 und 11 des
Biologiebuchs. Läuft komplett im Browser ohne Backend – einfach `index.html` öffnen
(auch über `file://` möglich, da keine `fetch`-Aufrufe verwendet werden).

## Funktionen

- **Themenauswahl** als erste Ansicht – jedes Thema liegt in einem eigenen Verzeichnis
- **4 Fragetypen:**
  1. `label` – Abbildung beschriften (Begriff-Chips auf nummerierte Hotspots klicken)
  2. `fill` – Skizze mit nummerierten Markierungen ausfüllen (Textfelder unten, automatische Auswertung)
  3. `text` – Freitext-Frage mit Musterlösung und Selbstbewertung
  4. `mc` – Multiple-Choice mit sofortigem Feedback
- **Ergebnisanzeige** mit animiertem Punktekreis, Count-up, Sternen und Konfetti

## Aufbau

```
bio-lernapp/
├── index.html                  # lädt assets/app.js + alle topics/*/topic.js + assets/categories.js
├── assets/
│   ├── style.css
│   ├── app.js                  # kompletter App-Kern (Registry, Quiz-Logik, Animation)
│   └── categories.js           # Kategorien (oberste Ebene): Kategorie -> Themen
└── topics/                     # ein Verzeichnis pro Thema
    ├── hormone/topic.js        # Hormone und Hormondrüsen (Kap. 6)
    ├── blutzucker/topic.js     # Blutzucker-Regulation (Kap. 7)
    ├── pubertaet/topic.js      # Pubertät und Geschlechtsentwicklung (Kap. 10)
    └── menstruationszyklus/topic.js  # Der Menstruationszyklus (Kap. 11)
```

## Neues Thema / neue Kategorie hinzufügen

1. Neues Verzeichnis `topics/<name>/` anlegen
2. Datei `topics/<name>/topic.js` mit `window.LERNAPP.registerTopic({...})` erstellen
3. Ein `<script src="topics/<name>/topic.js"></script>` in `index.html` eintragen
4. Thema-ID in `assets/categories.js` bei der passenden Kategorie in `topicIds` eintragen
5. Neue Kategorie: `window.LERNAPP.registerCategory({ id, title, emoji, description, topicIds: [...] })` in `assets/categories.js`

### Frageformate

```js
{ type: "mc",    title: "…", options: ["…","…"], correct: 0, explanation: "…" }
{ type: "text",  title: "…", instruction: "…", modelAnswer: "…" }
{ type: "label", title: "…", instruction: "…",
  // Variante A: Bilddatei (z. B. aus dem Buch, Labels entfernt) + Hotspots in Prozent
  image: "topics/<name>/images/bild.jpg",
  hotspots: [{ id: "x", answer: "Begriff", x: 43, y: 9 }],
  terms: ["Begriff", "…"] }
// Variante B: inline SVG
{ type: "label", title: "…",
  svg: "<svg …>…<g class='hs' data-id='x'><circle class='marker' …/><text>1</text></g>…</svg>",
  hotspots: [{ id: "x", answer: "Begriff" }],
  terms: ["Begriff", "…"] }

// Skizze ausfüllen: nummerierte Markierungen + Textfelder (Auto-Auswertung)
{ type: "fill", title: "…", instruction: "…",
  image: "topics/<name>/images/bild.jpg",   // oder svg: "<svg …>…</svg>"
  hotspots: [{ id: "x", answer: "Begriff", x: 44, y: 23, // x/y nur bei image nötig
               alternatives: ["andere Schreibweise"] }] }
```
