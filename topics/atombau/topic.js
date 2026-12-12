/* Thema: Atombau (Chemie 4C) */
window.LERNAPP.registerTopic({
  id: "atombau",
  title: "Atombau",
  emoji: "⚛️",
  description: "Atomkern und Atomhülle, Protonen/Neutronen/Elektronen, Ordnungszahl und Massenzahl, Isotope, Ionen.",
  questions: [
    {
      type: "mc",
      title: "Woraus besteht ein Atom hauptsächlich?",
      options: [
        "Aus Protonen und Elektronen in der Hülle",
        "Aus Atomkern (Protonen + Neutronen) und Atomhülle (Elektronen)",
        "Nur aus Neutronen",
        "Aus Atomen anderer Elemente"
      ],
      correct: 1,
      explanation: "Im Kern sitzen die positiv geladenen Protonen und die neutralen Neutronen, in der Hülle die negativ geladenen Elektronen."
    },
    {
      type: "mc",
      title: "Was gibt die Ordnungszahl eines Elements an?",
      options: [
        "Die Massenzahl des Kerns",
        "Die Anzahl der Protonen im Kern (und damit die Anzahl der Elektronen beim neutralen Atom)",
        "Die Anzahl der Neutronen",
        "Die Anzahl der Schalen"
      ],
      correct: 1,
      explanation: "Ordnungszahl = Protonenzahl = Elektronenzahl (beim ungeladenen Atom). Sie bestimmt, um welches Element es sich handelt."
    },
    {
      type: "mc",
      title: "Wie berechnet man die Anzahl der Neutronen?",
      options: [
        "Neutronen = Ordnungszahl + Massenzahl",
        "Neutronen = Massenzahl − Ordnungszahl",
        "Neutronen = Massenzahl · Ordnungszahl",
        "Neutronen = Ordnungszahl"
      ],
      correct: 1,
      explanation: "Massenzahl = Protonen + Neutronen, also Neutronen = Massenzahl − Ordnungszahl."
    },
    {
      type: "mc",
      title: "Kohlenstoff-14 (C-14): Wie viele Protonen, Elektronen und Neutronen hat das Atom?",
      options: [
        "14 Protonen, 14 Elektronen, 0 Neutronen",
        "6 Protonen, 6 Elektronen, 8 Neutronen",
        "6 Protonen, 8 Elektronen, 6 Neutronen",
        "8 Protonen, 6 Elektronen, 8 Neutronen"
      ],
      correct: 1,
      explanation: "C: Ordnungszahl 6 → 6 Protonen, 6 Elektronen (neutral). Massenzahl 14 → Neutronen = 14 − 6 = 8."
    },
    {
      type: "mc",
      title: "Was sind Isotope?",
      options: [
        "Atome verschiedener Elemente mit gleicher Massenzahl",
        "Atome desselben Elements mit unterschiedlicher Neutronenzahl (gleiche Ordnungszahl, verschiedene Massenzahl)",
        "Geladene Atome",
        "Atome ohne Kern"
      ],
      correct: 1,
      explanation: "Isotope sind Atome desselben Elements (gleiche Protonenzahl) mit unterschiedlicher Neutronenzahl – z. B. C-12, C-13 und C-14."
    },
    {
      type: "mc",
      title: "Chlorid-Ion (Cl⁻): Wie viele Protonen, Elektronen und Neutronen hat es?",
      options: [
        "17 Protonen, 17 Elektronen, 18 Neutronen",
        "17 Protonen, 18 Elektronen, 18 Neutronen",
        "18 Protonen, 17 Elektronen, 17 Neutronen",
        "17 Protonen, 16 Elektronen, 18 Neutronen"
      ],
      correct: 1,
      explanation: "Cl: OZ 17 → 17 Protonen, MZ 35 → 18 Neutronen. Als Anion (1−) ein Elektron mehr: 18 Elektronen."
    },
    {
      type: "mc",
      title: "Natrium-Ion (Na⁺): Wie viele Protonen, Elektronen und Neutronen hat es?",
      options: [
        "11 Protonen, 11 Elektronen, 12 Neutronen",
        "11 Protonen, 10 Elektronen, 12 Neutronen",
        "12 Protonen, 11 Elektronen, 11 Neutronen",
        "10 Protonen, 11 Elektronen, 12 Neutronen"
      ],
      correct: 1,
      explanation: "Na: OZ 11 → 11 Protonen, MZ 23 → 12 Neutronen. Als Kation (1+) ein Elektron weniger: 10 Elektronen."
    },
    {
      type: "text",
      title: "Unterscheide Kationen und Anionen",
      instruction: "Erkläre den Unterschied und nenne je ein Beispiel.",
      modelAnswer: "Kationen sind positiv geladene Ionen: Sie haben weniger Elektronen als Protonen (z. B. Na⁺ mit 11 Protonen und 10 Elektronen). Anionen sind negativ geladene Ionen: Sie haben mehr Elektronen als Protonen (z. B. Cl⁻ mit 17 Protonen und 18 Elektronen). Die Ladungszahl gibt an, wie viele Elektronen mehr bzw. weniger vorhanden sind."
    }
  ]
});
