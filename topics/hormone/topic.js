/* Thema: Hormone und Hormondrüsen (Kapitel 6) */
window.LERNAPP.registerTopic({
  id: "hormone",
  title: "Hormone und Hormondrüsen",
  emoji: "⚗️",
  description: "Wie wirken Hormone im Körper? Hormondrüsen, Schlüssel-Schloss-Prinzip und Hormonkaskaden.",
  questions: [
    {
      type: "label",
      title: "Beschrifte die Hormondrüsen des Menschen",
      instruction: "Klicke zuerst einen Begriff an und danach die passende nummerierte Stelle in der Abbildung. Klicke eine Stelle ohne ausgewählten Begriff an, um eine Beschriftung zu entfernen.",
      svg: '<svg viewBox="0 0 400 640" xmlns="http://www.w3.org/2000/svg">' +
        '<g fill="#e0eaff" stroke="#7aa5f8" stroke-width="3">' +
        '<ellipse cx="200" cy="52" rx="36" ry="44"/>' +
        '<rect x="186" y="92" width="28" height="22" rx="8"/>' +
        '<path d="M148 118 Q200 102 252 118 L264 210 Q268 280 252 335 L148 335 Q132 280 136 210 Z"/>' +
        '<rect x="106" y="122" width="26" height="185" rx="13" transform="rotate(6 119 130)"/>' +
        '<rect x="268" y="122" width="26" height="185" rx="13" transform="rotate(-6 281 130)"/>' +
        '<rect x="152" y="330" width="42" height="250" rx="17"/>' +
        '<rect x="206" y="330" width="42" height="250" rx="17"/>' +
        '</g>' +
        '<g fill="#e11d48">' +
        '<circle cx="174" cy="288" r="4"/><circle cx="226" cy="288" r="4"/>' +
        '<circle cx="188" cy="322" r="4"/><circle cx="212" cy="322" r="4"/>' +
        '</g>' +
        '<g class="hs" data-id="zirbeldruese"><circle class="marker" cx="200" cy="45" r="13"/><text x="200" y="50">1</text></g>' +
        '<g class="hs" data-id="hypophyse"><circle class="marker" cx="200" cy="68" r="13"/><text x="200" y="73">2</text></g>' +
        '<g class="hs" data-id="schilddruese"><circle class="marker" cx="200" cy="103" r="13"/><text x="200" y="108">3</text></g>' +
        '<g class="hs" data-id="thymusdruese"><circle class="marker" cx="200" cy="148" r="13"/><text x="200" y="153">4</text></g>' +
        '<g class="hs" data-id="bauchspeicheldruese"><circle class="marker" cx="200" cy="245" r="13"/><text x="200" y="250">5</text></g>' +
        '<g class="hs" data-id="nebenniere"><circle class="marker" cx="200" cy="288" r="13"/><text x="200" y="293">6</text></g>' +
        '<g class="hs" data-id="keimdruesen"><circle class="marker" cx="200" cy="322" r="13"/><text x="200" y="327">7</text></g>' +
        '</svg>',
      hotspots: [
        { id: "zirbeldruese", answer: "Zirbeldrüse" },
        { id: "hypophyse", answer: "Hypophyse" },
        { id: "schilddruese", answer: "Schilddrüse" },
        { id: "thymusdruese", answer: "Thymusdrüse" },
        { id: "bauchspeicheldruese", answer: "Bauchspeicheldrüse (Langerhans-Inseln)" },
        { id: "nebenniere", answer: "Nebennieren" },
        { id: "keimdruesen", answer: "Keimdrüsen (Eierstöcke/Hoden)" }
      ],
      terms: ["Zirbeldrüse", "Hypophyse", "Schilddrüse", "Thymusdrüse", "Bauchspeicheldrüse (Langerhans-Inseln)", "Nebennieren", "Keimdrüsen (Eierstöcke/Hoden)"]
    },
    {
      type: "mc",
      title: "Wie gelangen Hormone zu ihren Zielorganen?",
      options: [
        "Über Nervenbahnen direkt vom Gehirn",
        "Mit dem Blut zu allen Organen; sie wirken nur dort, wo passende Bindestellen vorhanden sind",
        "Über die Atemluft in die Lunge",
        "Sie werden nur lokal an einer Drüse gebildet und wirken sofort wieder dort"
      ],
      correct: 1,
      explanation: "Hormone werden ins Blut abgegeben und verteilen sich im ganzen Körper. Erst das Schlüssel-Schloss-Prinzip sorgt dafür, dass sie nur an passenden Zellen wirken."
    },
    {
      type: "text",
      title: "Vergleiche Hormonsystem und Nervensystem",
      instruction: "Nenne Gemeinsamkeiten und Unterschiede der beiden Informationssysteme des Körpers.",
      modelAnswer: "Gemeinsamkeit: Beide übermitteln Informationen im Körper. Unterschiede: Das Nervensystem leitet Informationen als schnelle elektrische Nervenimpulse über Nervenbahnen (wie persönlich adressierte Briefe), das Hormonsystem übermittelt chemische Botenstoffe (Hormone) mit dem Blut an alle Organe (wie eine Postwurfsendung). Hormone wirken langsamer, aber über einen längeren Zeitraum steuernd auf Stoffwechselvorgänge."
    },
    {
      type: "mc",
      title: "Wo wird das Wachstumshormon Somatotropin gebildet und wie wirkt es?",
      options: [
        "In der Schilddrüse; es senkt den Energieumsatz",
        "In der Hypophyse; es regt Knochen- und Knorpelgewebe zum Wachstum an",
        "In der Nebenniere; es steigert die Herz-Kreislauf-Funktionen",
        "In der Zirbeldrüse; es steuert den Tag-Nacht-Rhythmus"
      ],
      correct: 1,
      explanation: "Somatotropin wird in der Hypophyse gebildet und wirkt über passende Bindestellen auf das Knochen- und Knorpelgewebe."
    },
    {
      type: "text",
      title: "Erkläre das Schlüssel-Schloss-Prinzip",
      instruction: "Beschreibe, warum ein Hormon nur an bestimmten Organen wirkt.",
      modelAnswer: "Jedes Hormon hat eine ganz bestimmte Form – vergleichbar mit einem Schlüssel. Auf den Zellen der Organe befinden sich Bindestellen – vergleichbar mit einem Schloss. Passen Hormon und Bindestelle zusammen, wird der Stoffwechsel in diesem Organ beeinflusst. Organe ohne passende Bindestelle reagieren nicht auf das Hormon."
    },
    {
      type: "mc",
      title: "Welche Drüse bildet Melatonin und welche Hauptwirkung hat es?",
      options: [
        "Die Hypophyse; es fördert das Wachstum",
        "Die Schilddrüse; es steigert den Energieumsatz",
        "Die Zirbeldrüse; sie steuert den Tag-Nacht-Rhythmus und hemmt im Kindesalter die Funktion der Keimdrüsen",
        "Die Nebenniere; sie bildet die Stresshormone Adrenalin und Cortisol"
      ],
      correct: 2,
      explanation: "Die haselnussgroße Zirbeldrüse oberhalb des Zwischenhirns bildet Melatonin."
    },
    {
      type: "mc",
      title: "Was versteht man unter einer Hormonkaskade?",
      options: [
        "Die gleichzeitige Ausschüttung aller Hormone auf einmal",
        "Die stufenweise Weiterleitung der Information über mehrere Hormondrüsen, z. B. vom Zwischenhirn über die Hypophyse zur Schilddrüse oder zu den Geschlechtsdrüsen",
        "Ein Kreislauf, bei dem Hormone das Blut reinigen",
        "Die Rückkopplung von Geschlechtshormonen auf die Hypophyse allein"
      ],
      correct: 1,
      explanation: "Bei einer Hormonkaskade leitet eine Drüse die Information über ein Hormon an die nächste Drüse weiter, bis das Zielorgan erreicht ist."
    },
    {
      type: "text",
      title: "Umwelthormone – ein Problem?",
      instruction: "Erkläre am Beispiel von Bisphenol A, wie Umwelthormone in den Körper gelangen und wirken.",
      modelAnswer: "Umwelthormone sind z. B. in Pestiziden, Plastik, Medikamenten und Kosmetika enthalten. Sie gelangen über Atem und Haut in den Körper und besetzen Bindestellen im Hormonsystem. So wirkt Bisphenol A aus Plastik wie Östrogen und kann eine frühzeitige Pubertät bewirken sowie Gehirnentwicklung und Stoffwechsel beeinflussen."
    }
  ]
});
