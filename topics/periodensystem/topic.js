/* Thema: Periodensystem der Elemente (Chemie 4C) */
window.LERNAPP.registerTopic({
  id: "periodensystem",
  title: "Periodensystem (PSE)",
  emoji: "🧪",
  description: "Periodennummer und Schalen, Hauptgruppennummer und Valenzelektronen, Edelgase und Edelgasregel.",
  questions: [
    {
      type: "mc",
      title: "Was gibt die Periodennummer im PSE an?",
      options: [
        "Die Anzahl der Protonen",
        "Die Anzahl der besetzten Elektronenschalen",
        "Die Anzahl der Valenzelektronen",
        "Die Massenzahl"
      ],
      correct: 1,
      explanation: "Ein Element in der 3. Periode hat 3 besetzte Elektronenschalen."
    },
    {
      type: "mc",
      title: "Was gibt die Hauptgruppennummer im PSE an?",
      options: [
        "Die Anzahl der besetzten Schalen",
        "Die Anzahl der Außenelektronen (Valenzelektronen)",
        "Die Anzahl der Neutronen",
        "Die Ordnungszahl"
      ],
      correct: 1,
      explanation: "Ein Element der 6. Hauptgruppe (z. B. Sauerstoff) hat 6 Valenzelektronen."
    },
    {
      type: "mc",
      title: "Sauerstoff (O) steht in der 2. Periode und 6. Hauptgruppe. Wie viele Schalen und Valenzelektronen hat es?",
      options: [
        "6 Schalen, 2 Valenzelektronen",
        "2 Schalen, 6 Valenzelektronen",
        "8 Schalen, 8 Valenzelektronen",
        "2 Schalen, 8 Valenzelektronen"
      ],
      correct: 1,
      explanation: "2. Periode → 2 Schalen; 6. Hauptgruppe → 6 Valenzelektronen."
    },
    {
      type: "mc",
      title: "Welche Elemente sind Edelgase und wo stehen sie im PSE?",
      options: [
        "Die 1. Hauptgruppe (Alkalimetalle)",
        "Die 8. Hauptgruppe (rechts außen): Helium, Neon, Argon, …",
        "Die 7. Hauptgruppe (Halogene)",
        "Die letzte Periode unten"
      ],
      correct: 1,
      explanation: "Edelgase stehen in der 8. Hauptgruppe ganz rechts im PSE."
    },
    {
      type: "mc",
      title: "Was besagt die Edelgasregel?",
      options: [
        "Atome streben nach 8 Außenelektronen (Edelgaskonfiguration); Helium hat als Sonderfall 2",
        "Alle Atome brauchen genau 8 Protonen",
        "Edelgase reagieren mit allem",
        "Atome streben nach 6 Außenelektronen"
      ],
      correct: 0,
      explanation: "Die Edelgasregel: Atome erreichen durch Abgabe/Aufnahme/teilen von Elektronen 8 Valenzelektronen (bzw. 2 bei Helium)."
    },
    {
      type: "text",
      title: "Erkläre den Sonderfall Helium bei der Edelgaskonfiguration",
      instruction: "Warum hat Helium nur 2 Außenelektronen und ist trotzdem ein Edelgas?",
      modelAnswer: "Helium hat nur eine Elektronenschale (1. Periode), die mit maximal 2 Elektronen voll besetzt ist. Daher ist Helium mit 2 Außenelektronen bereits stabil – es gilt die Duett-Regel. Alle anderen Edelgase haben 8 Außenelektronen (Oktett-Regel)."
    }
  ]
});
