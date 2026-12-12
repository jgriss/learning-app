/* Thema: Pubertät und Geschlechtsentwicklung (Kapitel 10) */
window.LERNAPP.registerTopic({
  id: "pubertaet",
  title: "Pubertät und Geschlechtsentwicklung",
  emoji: "🌱",
  description: "Wie steuern Hormone die Pubertät? Geschlechtshormone, LH/FSH, Rückkopplung und Intergeschlechtlichkeit.",
  questions: [
    {
      type: "fill",
      title: "Beschrifte die Hormonkaskade der Pubertät",
      instruction: "Trage für jede nummerierte Stelle in der Skizze den passenden Begriff in das Textfeld unten ein.",
      svg: '<svg viewBox="0 0 520 430" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">' +
        '<defs><marker id="arr2" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#64748b"/></marker></defs>' +
        '<g font-size="14" text-anchor="middle">' +
        '<rect x="140" y="15" width="240" height="52" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>' +
        '<text x="260" y="47" fill="#4c1d95" font-weight="700">(Teil des Gehirns)</text>' +
        '<line x1="260" y1="67" x2="260" y2="97" stroke="#64748b" stroke-width="2" marker-end="url(#arr2)"/>' +
        '<rect x="140" y="99" width="240" height="52" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
        '<text x="260" y="131" fill="#1e3a8a" font-weight="700">(Drüse)</text>' +
        '<line x1="260" y1="151" x2="260" y2="181" stroke="#64748b" stroke-width="2" marker-end="url(#arr2)"/>' +
        '<rect x="110" y="183" width="300" height="52" rx="12" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>' +
        '<text x="260" y="215" fill="#92400e" font-weight="700">Hormone ins Blut</text>' +
        '<line x1="260" y1="235" x2="260" y2="265" stroke="#64748b" stroke-width="2" marker-end="url(#arr2)"/>' +
        '<rect x="140" y="267" width="240" height="52" rx="12" fill="#fce7f3" stroke="#ec4899" stroke-width="2"/>' +
        '<text x="260" y="299" fill="#831843" font-weight="700">(Hoden / Eierstöcke)</text>' +
        '<line x1="260" y1="319" x2="260" y2="349" stroke="#64748b" stroke-width="2" marker-end="url(#arr2)"/>' +
        '<rect x="110" y="351" width="300" height="52" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
        '<text x="260" y="374" fill="#14532d" font-weight="700"></text>' +
        '<text x="260" y="393" fill="#14532d">(Testosteron / Östrogen / Progesteron)</text>' +
        '</g>' +
        '<g class="hs" data-id="zwischenhirn"><circle class="marker" cx="260" cy="41" r="13"/><text x="260" y="46">1</text></g>' +
        '<g class="hs" data-id="hypophyse"><circle class="marker" cx="260" cy="125" r="13"/><text x="260" y="130">2</text></g>' +
        '<g class="hs" data-id="lh_fsh"><circle class="marker" cx="260" cy="209" r="13"/><text x="260" y="214">3</text></g>' +
        '<g class="hs" data-id="keimdruesen"><circle class="marker" cx="260" cy="293" r="13"/><text x="260" y="298">4</text></g>' +
        '<g class="hs" data-id="geschlechtshormone"><circle class="marker" cx="260" cy="377" r="13"/><text x="260" y="382">5</text></g>' +
        '</svg>',
      hotspots: [
        { id: "zwischenhirn", answer: "Zwischenhirn" },
        { id: "hypophyse", answer: "Hypophyse" },
        { id: "lh_fsh", answer: "LH und FSH", alternatives: ["LH/FSH", "FSH und LH", "Luteinisierendes und follikelstimulierendes Hormon"] },
        { id: "keimdruesen", answer: "Keimdrüsen", alternatives: ["Keimdrüse", "Hoden und Eierstöcke", "Eierstöcke und Hoden"] },
        { id: "geschlechtshormone", answer: "Geschlechtshormone", alternatives: ["Geschlechtshormon", "Testosteron und Östrogen", "Testosteron/Östrogen", "Geschlechtshormone (Testosteron/Östrogen)"] }
      ]
    },
    {
      type: "mc",
      title: "Welche beiden Hormone gibt die Hypophyse mit Beginn der Pubertät ins Blut ab?",
      options: [
        "Insulin und Glukagon",
        "Adrenalin und Cortisol",
        "Das Luteinisierende Hormon LH und das Follikelstimulierende Hormon FSH",
        "Melatonin und Thyroxin"
      ],
      correct: 2,
      explanation: "Das Zwischenhirn wirkt auf die Hypophyse ein; diese gibt LH und FSH ab, die in den Keimdrüsen die Bildung der Geschlechtshormone anregen."
    },
    {
      type: "text",
      title: "Welche Veränderungen bewirkt Testosteron bei Jungen in der Pubertät?",
      instruction: "Nenne mindestens vier körperliche Veränderungen.",
      modelAnswer: "Testosteron führt bei Jungen zum Wachstum der Scham-, Achsel- und Barthaare, die Muskeln werden kräftiger, die Schultern breiter und die Stimme tiefer. Außerdem vergrößern sich Penis und Hoden und die Spermienbildung beginnt (gemeinsam mit FSH in den Hodenkanälchen)."
    },
    {
      type: "text",
      title: "Welche Veränderungen bewirkt Östrogen bei Mädchen in der Pubertät?",
      instruction: "Nenne mindestens vier körperliche Veränderungen.",
      modelAnswer: "Östrogen bewirkt bei Mädchen das Wachsen der Achsel- und Schambehaarung, das Brustwachstum beginnt, das Becken wird breiter und die erste Menstruationsblutung setzt ein. Außerdem reift in jedem Zyklus eine Eizelle heran (FSH) und LH löst den Eisprung aus."
    },
    {
      type: "mc",
      title: "Wo wird mehr Testosteron bzw. mehr Östrogen produziert?",
      options: [
        "In den Eierstöcken wird mehr Testosteron, in den Hoden mehr Östrogen produziert",
        "In den Hoden wird mehr Testosteron, in den Eierstöcken mehr Östrogen produziert",
        "Beide Hormone werden nur in der Hypophyse produziert",
        "In der Schilddrüse werden beide Hormone in gleichen Mengen gebildet"
      ],
      correct: 1,
      explanation: "Beide Keimdrüsen produzieren beide Geschlechtshormone, aber in unterschiedlichem Ausmaß: Hoden mehr Testosteron, Eierstöcke mehr Östrogen."
    },
    {
      type: "mc",
      title: "Ab wann kann man das Geschlecht eines Embryos erkennen?",
      options: [
        "Sofort nach der Befruchtung",
        "Ab der 6. Schwangerschaftswoche",
        "Ab der 12. Schwangerschaftswoche, wenn der Embryo ca. 5 cm groß ist",
        "Erst nach der Geburt"
      ],
      correct: 2,
      explanation: "Bis zur 6. Woche ist die Anlage gleich; erst ab der 12. Schwangerschaftswoche (Embryo ca. 5 cm) kann man das Geschlecht erkennen."
    },
    {
      type: "text",
      title: "Was versteht man unter Intergeschlechtlichkeit?",
      instruction: "Erkläre den Begriff und nenne mögliche Ursachen.",
      modelAnswer: "Bei Intergeschlechtlichkeit sind die körperlichen Geschlechtsmerkmale nicht eindeutig als männlich oder weiblich einzuordnen. Ursachen sind vielfältig, z. B. können Erbinformationen dazu führen, dass sich sowohl Hoden als auch Eierstöcke ausbilden, oder Abweichungen in der Hormonproduktion (z. B. Überproduktion männlicher Hormone bei weiblichen Personen) führen zu intergeschlechtlichen Varianten. Intergeschlechtlichkeit ist ein normaler Bestandteil der menschlichen Verschiedenheit."
    },
    {
      type: "mc",
      title: "Was versteht man unter Rückkopplung im Hormonhaushalt?",
      options: [
        "Sind viele Geschlechtshormone im Blut, gibt die Hypophyse weniger FSH und LH ab – und umgekehrt",
        "Die Hypophyse produziert immer gleich viel LH und FSH, unabhängig vom Hormonspiegel",
        "Hormone werden über die Nerven ins Gehirn zurückgeleitet",
        "Der Gelbkörper hemmt die Bildung von Östrogen in jedem Fall"
      ],
      correct: 0,
      explanation: "Die Abgabe von LH und FSH wird durch Testosteron, Östrogen und Progesteron reguliert – diese Rückkopplung hält den Hormonhaushalt im Gleichgewicht."
    }
  ]
});
