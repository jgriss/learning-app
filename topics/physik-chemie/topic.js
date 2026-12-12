/* Thema: Physik oder Chemie? (Chemie 4C) */
window.LERNAPP.registerTopic({
  id: "physik-chemie",
  title: "Physik oder Chemie?",
  emoji: "🔥",
  description: "Physikalische Vorgänge und chemische Reaktionen unterscheiden, Aggregatzustände, Reaktionsgleichungen.",
  questions: [
    {
      type: "mc",
      title: "Was ist ein physikalischer Vorgang?",
      options: [
        "Ein Vorgang, bei dem neue Stoffe mit neuen Eigenschaften entstehen",
        "Ein Vorgang, bei dem sich nur der Zustand ändert, aber keine neuen Stoffe entstehen",
        "Ein Vorgang, der nur bei hohen Temperaturen abläuft",
        "Ein Vorgang, bei dem immer Gas entsteht"
      ],
      correct: 1,
      explanation: "Bei physikalischen Vorgängen ändern sich Form oder Aggregatzustand, die Stoffe bleiben aber dieselben (z. B. Schmelzen, Lösen)."
    },
    {
      type: "mc",
      title: "Was ist eine chemische Reaktion?",
      options: [
        "Jeder Vorgang mit Wasser",
        "Ein Vorgang, bei dem aus Ausgangsstoffen neue Stoffe mit neuen Eigenschaften entstehen (Stoffumwandlung)",
        "Das Auflösen von Zucker in Wasser",
        "Das Zerbrechen eines Glases"
      ],
      correct: 1,
      explanation: "Chemische Reaktionen sind Stoffumwandlungen: Es entstehen neue Stoffe, z. B. beim Verbrennen oder Rosten."
    },
    {
      type: "mc",
      title: "Bei welchem Vorgang handelt es sich um eine Aggregatzustandsänderung (physikalisch)?",
      options: [
        "Eis schmilzt zu Wasser",
        "Holz verbrennt zu Asche",
        "Eisen rostet",
        "Magnesium verbrennt zu Magnesiumoxid"
      ],
      correct: 0,
      explanation: "Schmelzen ist eine Aggregatzustandsänderung (physikalisch). Verbrennen und Rosten sind chemische Reaktionen."
    },
    {
      type: "mc",
      title: "Bei welchem Vorgang handelt es sich um eine chemische Reaktion?",
      options: [
        "Zucker löst sich in Wasser auf",
        "Wasser gefriert zu Eis",
        "Magnesium verbrennt mit hellem Licht zu Magnesiumoxid",
        "Ein Papier wird gefaltet"
      ],
      correct: 2,
      explanation: "Beim Verbrennen von Magnesium entsteht der neue Stoff Magnesiumoxid – eine chemische Reaktion."
    },
    {
      type: "text",
      title: "Stelle die Reaktionsgleichung für die Bildung von Wasser auf",
      instruction: "Ausgangsstoffe: Wasserstoff (H₂) und Sauerstoff (O₂). Produkt: Wasser (H₂O).",
      modelAnswer: "2 H₂ + O₂ → 2 H₂O. Auf beiden Seiten müssen gleich viele Atome stehen: links 4 H und 2 O, rechts 4 H und 2 O. Ausgeglichen."
    },
    {
      type: "text",
      title: "Nenne je ein eigenes Beispiel für einen physikalischen Vorgang und eine chemische Reaktion und begründe",
      instruction: "Begründe jeweils, warum es sich um den einen oder anderen Vorgang handelt.",
      modelAnswer: "Physikalisch z. B. Schmelzen von Schokolade: nur der Aggregatzustand ändert sich, der Stoff bleibt Schokolade. Chemisch z. B. Verbrennen von Kerzenwachs: es entstehen neue Stoffe (Kohlendioxid und Wasser), das Wachs ist danach nicht mehr vorhanden."
    }
  ]
});
