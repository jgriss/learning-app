/* Thema: Steuerung durch Hormone – Blutzuckerspiegel (Kapitel 7) */
window.LERNAPP.registerTopic({
  id: "blutzucker",
  title: "Blutzucker-Regulation",
  emoji: "🩸",
  description: "Wie halten Insulin und Glukagon den Blutzuckerspiegel konstant? Regelkreise verstehen.",
  questions: [
    {
      type: "label",
      title: "Beschrifte den Regelkreis des Blutzuckerspiegels",
      instruction: "Klicke zuerst einen Begriff an und danach die passende nummerierte Stelle im Regelkreis-Schema.",
      image: "topics/blutzucker/images/regelkreis.jpg",
      hotspots: [
        { id: "zwischenhirn", answer: "Zwischenhirn (Regler)", x: 44, y: 23 },
        { id: "bauchspeicheldruese", answer: "Bauchspeicheldrüse (Stellglied)", x: 75, y: 57 },
        { id: "insulin", answer: "Insulin", x: 78, y: 69 },
        { id: "glukagon", answer: "Glukagon", x: 52, y: 64 },
        { id: "blutzucker", answer: "Blutzuckerspiegel (Regelgröße)", x: 45, y: 89 }
      ],
      terms: ["Zwischenhirn (Regler)", "Bauchspeicheldrüse (Stellglied)", "Insulin", "Glukagon", "Blutzuckerspiegel (Regelgröße)"]
    },
    {
      type: "mc",
      title: "In welchem Bereich soll der Blutzuckerspiegel normalerweise liegen?",
      options: [
        "0,7 bis 1,0 Gramm Glucose pro Liter Blut",
        "2,0 bis 3,0 Gramm Glucose pro Liter Blut",
        "0,1 bis 0,2 Gramm Glucose pro Liter Blut",
        "5,0 bis 6,0 Gramm Glucose pro Liter Blut"
      ],
      correct: 0,
      explanation: "Der Blutzuckerspiegel soll zwischen 0,7 und 1,0 g/l betragen und nur wenig schwanken."
    },
    {
      type: "text",
      title: "Erkläre die Wirkung von Insulin",
      instruction: "Beschreibe, was passiert, wenn der Blutzuckerspiegel nach einer Mahlzeit steigt.",
      modelAnswer: "Steigt der Blutzuckerspiegel durch Nahrungsaufnahme, reagiert das Zwischenhirn und veranlasst die Bauchspeicheldrüse, Insulin ins Blut abzugeben. Insulin regt Leber- und Muskelzellen an, vermehrt Glucose aus dem Blut aufzunehmen, in einen Vielfachzucker umzuwandeln und zu speichern. Dadurch sinkt der Blutzuckerspiegel."
    },
    {
      type: "mc",
      title: "Wo werden Insulin und Glukagon gebildet?",
      options: [
        "In der Leber",
        "Im Zwischenhirn",
        "In den Langerhans-Inseln der Bauchspeicheldrüse",
        "In der Schilddrüse"
      ],
      correct: 2,
      explanation: "Insulin und Glukagon werden in den Langerhans-Inseln der Bauchspeicheldrüse gebildet."
    },
    {
      type: "mc",
      title: "Welches Hormon ist der Gegenspieler des Insulins?",
      options: ["Adrenalin", "Melatonin", "Glukagon", "Thyroxin"],
      correct: 2,
      explanation: "Glukagon fördert in Leber und Muskeln den Abbau des Vielfachzuckers zu Glucose und die Abgabe ins Blut – der Blutzuckerspiegel steigt."
    },
    {
      type: "text",
      title: "Was geschieht bei einer Unterzuckerung?",
      instruction: "Beschreibe die Folgen, wenn der Blutzuckerspiegel unter 0,2 g/l sinkt, und was man dagegen tun sollte.",
      modelAnswer: "Sinkt der Blutzuckerspiegel unter 0,2 g/l, ist die Energieversorgung der Nervenzellen gefährdet. Die Folgen sind Zittern und Übelkeit bis hin zur Ohnmacht. Man sollte bei ersten Anzeichen immer etwas Süßes zu sich nehmen (z. B. Traubenzucker), das den Blutzuckerspiegel rasch erhöht."
    },
    {
      type: "mc",
      title: "Was passiert, wenn der Blutzuckerspiegel über längere Zeit zu hoch ist (über 2,0 g/l)?",
      options: [
        "Der Körper scheidet Glucose über die Nieren mit dem Urin aus und die Blutgefäße können geschädigt werden",
        "Es passiert nichts, der Körper reguliert das von allein ohne Folgen",
        "Die Nervenzellen erhalten sofort mehr Energie",
        "Der Blutzuckerspiegel sinkt automatisch auf 0,2 g/l"
      ],
      correct: 0,
      explanation: "Über 2,0 g/l scheidet der Körper Glucose mit dem Urin aus; dauerhaft zu hoher Blutzucker schädigt die Blutgefäße."
    },
    {
      type: "text",
      title: "Vergleiche den Blutzucker-Regelkreis mit einem technischen Regelkreis",
      instruction: "Übertrage die Begriffe Regelgröße, Messfühler, Regler, Stellglied und Stellgröße auf die Blutzuckerregulation.",
      modelAnswer: "Regelgröße: Blutzuckerspiegel. Messfühler: Bindestellen für Glucose in der Bauchspeicheldrüse (Istwert). Regler: Zwischenhirn (vergleicht Ist- mit Sollwert). Stellglied: Bauchspeicheldrüse (schüttet das nötige Hormon aus). Stellgröße: Glucose wird gespeichert (Insulin) oder freigesetzt (Glukagon). Störgrößen: Nahrungsaufnahme (erhöht) und Muskelarbeit (senkt)."
    }
  ]
});
