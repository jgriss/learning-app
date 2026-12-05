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
      svg: '<svg viewBox="0 0 520 420" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">' +
        '<defs><marker id="arr" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#64748b"/></marker></defs>' +
        '<g font-size="13" text-anchor="middle">' +
        '<rect x="170" y="15" width="180" height="44" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>' +
        '<text x="260" y="41" fill="#92400e" font-weight="700">Nahrungsaufnahme (Störgröße ↑)</text>' +
        '<line x1="260" y1="59" x2="260" y2="88" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/>' +
        '<rect x="150" y="90" width="220" height="48" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
        '<text x="260" y="119" fill="#1e3a8a" font-weight="700">Regelgröße: Blutzuckerspiegel</text>' +
        '<line x1="150" y1="114" x2="70" y2="114" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/>' +
        '<rect x="10" y="88" width="120" height="52" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>' +
        '<text x="70" y="110" fill="#334155" font-weight="700">Messfühler:</text>' +
        '<text x="70" y="128" fill="#334155">Glucose-Bindestellen</text>' +
        '<line x1="70" y1="140" x2="70" y2="185" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/>' +
        '<rect x="10" y="187" width="120" height="48" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>' +
        '<text x="70" y="207" fill="#4c1d95" font-weight="700">Regler:</text>' +
        '<text x="70" y="225" fill="#4c1d95">Zwischenhirn</text>' +
        '<line x1="130" y1="211" x2="185" y2="211" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/>' +
        '<rect x="190" y="187" width="140" height="48" rx="10" fill="#fce7f3" stroke="#ec4899" stroke-width="2"/>' +
        '<text x="260" y="207" fill="#831843" font-weight="700">Stellglied:</text>' +
        '<text x="260" y="225" fill="#831843">Bauchspeicheldrüse</text>' +
        '<line x1="330" y1="211" x2="420" y2="211" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/>' +
        '<rect x="370" y="170" width="140" height="82" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
        '<text x="440" y="195" fill="#14532d" font-weight="700">Hormone:</text>' +
        '<text x="440" y="215" fill="#14532d">Insulin (senkt)</text>' +
        '<text x="440" y="235" fill="#14532d">Glukagon (erhöht)</text>' +
        '<line x1="440" y1="170" x2="440" y2="152" stroke="#64748b" stroke-width="2"/>' +
        '<line x1="440" y1="152" x2="380" y2="152" stroke="#64748b" stroke-width="2"/>' +
        '<line x1="380" y1="152" x2="380" y2="120" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/>' +
        '<line x1="260" y1="138" x2="260" y2="300" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5,4" marker-end="url(#arr)"/>' +
        '<rect x="150" y="302" width="220" height="48" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
        '<text x="260" y="322" fill="#0c4a6e" font-weight="700">Stellgröße: Glucose wird</text>' +
        '<text x="260" y="340" fill="#0c4a6e">gespeichert oder freigesetzt</text>' +
        '<line x1="150" y1="326" x2="60" y2="326" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/>' +
        '<line x1="60" y1="326" x2="60" y2="114" stroke="#64748b" stroke-width="2" stroke-dasharray="5,4"/>' +
        '</g>' +
        '<g class="hs" data-id="zwischenhirn"><circle class="marker" cx="70" cy="211" r="13"/><text x="70" y="216">1</text></g>' +
        '<g class="hs" data-id="bauchspeicheldruese"><circle class="marker" cx="260" cy="211" r="13"/><text x="260" y="216">2</text></g>' +
        '<g class="hs" data-id="insulin"><circle class="marker" cx="440" cy="215" r="13"/><text x="440" y="220">3</text></g>' +
        '<g class="hs" data-id="glukagon"><circle class="marker" cx="440" cy="235" r="13"/><text x="440" y="240">4</text></g>' +
        '<g class="hs" data-id="blutzucker"><circle class="marker" cx="260" cy="114" r="13"/><text x="260" y="119">5</text></g>' +
        '</svg>',
      hotspots: [
        { id: "zwischenhirn", answer: "Zwischenhirn (Regler)" },
        { id: "bauchspeicheldruese", answer: "Bauchspeicheldrüse (Stellglied)" },
        { id: "insulin", answer: "Insulin" },
        { id: "glukagon", answer: "Glukagon" },
        { id: "blutzucker", answer: "Blutzuckerspiegel (Regelgröße)" }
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
