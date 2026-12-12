/* Thema: Dichte (Chemie 4C) */
window.LERNAPP.registerTopic({
  id: "dichte",
  title: "Dichte",
  emoji: "⚖️",
  description: "Masse, Volumen und Dichte – Dichte berechnen, Volumen durch Wasserverdrängung, Stoffe anhand der Dichte bestimmen.",
  questions: [
    {
      type: "mc",
      title: "Wie lautet die Formel für die Dichte?",
      options: [
        "ρ = m · V",
        "ρ = m / V",
        "ρ = V / m",
        "ρ = m + V"
      ],
      correct: 1,
      explanation: "Dichte ρ = Masse m geteilt durch Volumen V (z. B. in g/cm³)."
    },
    {
      type: "mc",
      title: "Ein Körper hat die Masse 270 g und das Volumen 100 cm³. Wie groß ist seine Dichte?",
      options: [
        "0,37 g/cm³",
        "2,7 g/cm³",
        "27 g/cm³",
        "37 g/cm³"
      ],
      correct: 1,
      explanation: "ρ = 270 g / 100 cm³ = 2,7 g/cm³ – das ist die Dichte von Aluminium."
    },
    {
      type: "mc",
      title: "Wie bestimmt man das Volumen eines unregelmäßigen Körpers (z. B. eines Steins)?",
      options: [
        "Durch Wiegen auf einer Balkenwaage",
        "Durch Wasserverdrängung: Volumen des verdrängten Wassers = Volumen des Körpers",
        "Durch Messen mit dem Lineal",
        "Durch Erhitzen und Messen des Gases"
      ],
      correct: 1,
      explanation: "Man taucht den Körper in einen Messzylinder mit Wasser; die Volumen-Differenz ist das Körpervolumen."
    },
    {
      type: "mc",
      title: "Welche Dichte hat Wasser bei Raumtemperatur ungefähr?",
      options: ["0,1 g/cm³", "1 g/cm³", "10 g/cm³", "100 g/cm³"],
      correct: 1,
      explanation: "Wasser hat eine Dichte von ca. 1 g/cm³ (1 kg/l). Stoffe mit ρ < 1 schwimmen auf Wasser."
    },
    {
      type: "mc",
      title: "Ein Metallstück schwimmt auf Wasser. Um welchen Stoff kann es sich handeln?",
      options: [
        "Gold (ρ ≈ 19,3 g/cm³)",
        "Eisen (ρ ≈ 7,9 g/cm³)",
        "Aluminium (ρ ≈ 2,7 g/cm³)",
        "Keinen dieser Stoffe – nur Stoffe mit ρ < 1 g/cm³ schwimmen"
      ],
      correct: 3,
      explanation: "Nur Stoffe mit einer Dichte kleiner als die von Wasser (1 g/cm³) schwimmen. Gold, Eisen und Aluminium sinken."
    },
    {
      type: "text",
      title: "Erkläre, wie man mit der Dichte unbekannte Stoffe bestimmen kann",
      instruction: "Beschreibe das Vorgehen Schritt für Schritt.",
      modelAnswer: "1. Masse des Stoffs mit der Waage bestimmen. 2. Volumen bestimmen (bei regelmäßigen Körpern messen/berechnen, bei unregelmäßigen durch Wasserverdrängung). 3. Dichte berechnen: ρ = m/V. 4. Mit einer Dichtetabelle vergleichen – z. B. ρ ≈ 19,3 g/cm³ → Gold, ρ ≈ 7,9 g/cm³ → Eisen, ρ ≈ 2,7 g/cm³ → Aluminium."
    }
  ]
});
