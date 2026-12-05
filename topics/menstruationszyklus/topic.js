/* Thema: Der Menstruationszyklus (Kapitel 11) */
window.LERNAPP.registerTopic({
  id: "menstruationszyklus",
  title: "Der Menstruationszyklus",
  emoji: "🔄",
  description: "Follikelphase, Eisprung, Gelbkörperphase: Wie Hormone den Zyklus steuern und wann eine Befruchtung möglich ist.",
  questions: [
    {
      type: "label",
      title: "Beschrifte die Phasen des Menstruationszyklus",
      instruction: "Klicke zuerst einen Begriff an und danach die passende nummerierte Stelle im Zyklus-Schema (idealisierter 28-Tage-Zyklus).",
      svg: '<svg viewBox="0 0 460 400" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">' +
        '<circle cx="230" cy="200" r="130" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>' +
        '<path d="M230 70 A130 130 0 0 1 347 265 L230 200 Z" fill="#fee2e2"/>' +
        '<path d="M347 265 A130 130 0 0 1 113 265 L230 200 Z" fill="#dbeafe"/>' +
        '<path d="M113 265 A130 130 0 0 1 230 70 L230 200 Z" fill="#fef3c7"/>' +
        '<path d="M230 70 A130 130 0 0 1 360 200 L230 200 Z" fill="#fecaca" opacity="0.0"/>' +
        '<line x1="230" y1="200" x2="230" y2="70" stroke="#94a3b8" stroke-width="2"/>' +
        '<line x1="230" y1="200" x2="347" y2="265" stroke="#94a3b8" stroke-width="2"/>' +
        '<line x1="230" y1="200" x2="113" y2="265" stroke="#94a3b8" stroke-width="2"/>' +
        '<circle cx="230" cy="200" r="34" fill="#fff" stroke="#94a3b8" stroke-width="2"/>' +
        '<text x="230" y="205" font-size="12" text-anchor="middle" fill="#475569">Tag 14</text>' +
        '<text x="230" y="52" font-size="12" text-anchor="middle" fill="#475569">Tag 1</text>' +
        '<text x="230" y="358" font-size="12" text-anchor="middle" fill="#475569">Tag 28</text>' +
        '<g class="hs" data-id="menstruation"><circle class="marker" cx="300" cy="105" r="13"/><text x="300" y="110">1</text></g>' +
        '<g class="hs" data-id="follikelphase"><circle class="marker" cx="160" cy="105" r="13"/><text x="160" y="110">2</text></g>' +
        '<g class="hs" data-id="eisprung"><circle class="marker" cx="230" cy="200" r="0" visibility="hidden"/><circle class="marker" cx="230" cy="200" r="13" opacity="0"/><circle class="marker" cx="348" cy="180" r="13"/><text x="348" y="185">3</text></g>' +
        '<g class="hs" data-id="gelbkörperphase"><circle class="marker" cx="160" cy="300" r="13"/><text x="160" y="305">4</text></g>' +
        '<g class="hs" data-id="fruchtbar"><circle class="marker" cx="300" cy="300" r="13"/><text x="300" y="305">5</text></g>' +
        '</svg>',
      hotspots: [
        { id: "menstruation", answer: "Menstruation (Tag 1–5)" },
        { id: "follikelphase", answer: "Follikelphase" },
        { id: "eisprung", answer: "Eisprung (ca. Tag 14)" },
        { id: "gelbkörperphase", answer: "Gelbkörperphase (ca. Tag 15–28)" },
        { id: "fruchtbar", answer: "Fruchtbarer Zeitraum (ca. 6 Tage)" }
      ],
      terms: ["Menstruation (Tag 1–5)", "Follikelphase", "Eisprung (ca. Tag 14)", "Gelbkörperphase (ca. Tag 15–28)", "Fruchtbarer Zeitraum (ca. 6 Tage)"]
    },
    {
      type: "mc",
      title: "Wie lange ist eine reife Eizelle nach dem Eisprung lebensfähig?",
      options: [
        "Bis zu 24 Stunden",
        "Bis zu 5 Tage",
        "Bis zu 14 Tage",
        "Bis zur nächsten Menstruation"
      ],
      correct: 0,
      explanation: "Nach dem Eisprung ist die Eizelle bis zu 24 Stunden lebensfähig und kann in dieser Zeit befruchtet werden."
    },
    {
      type: "mc",
      title: "Wie lange können Spermien im Eileiter überleben?",
      options: [
        "Wenige Stunden",
        "Bis zu 24 Stunden",
        "Bis zu 5 Tage",
        "Bis zu 28 Tage"
      ],
      correct: 2,
      explanation: "Spermien überleben im Eileiter bis zu 5 Tage – deshalb kann auch Verkehr 5 Tage vor dem Eisprung zu einer Schwangerschaft führen."
    },
    {
      type: "mc",
      title: "Wie lang ist ein fruchtbarer Zeitraum pro Zyklus etwa?",
      options: [
        "1 Tag",
        "Etwa 6 Tage",
        "14 Tage",
        "Den ganzen Zyklus über"
      ],
      correct: 1,
      explanation: "Durch die Lebensdauer der Spermien (5 Tage) plus die der Eizelle (1 Tag) ergibt sich ein fruchtbarer Zeitraum von etwa 6 Tagen pro Zyklus."
    },
    {
      type: "text",
      title: "Beschreibe die hormonelle Steuerung in der Follikelphase",
      instruction: "Gehe auf Zwischenhirn, Hypophyse, FSH, Follikel, Östrogen, LH und den Eisprung ein.",
      modelAnswer: "Das Zwischenhirn regt die Hypophyse an, FSH abzugeben. FSH fördert in einem Eierstock die Reifung einer Eizelle im Follikel. Der Follikel produziert Östrogen, das die Bildung von LH in der Hypophyse verstärkt und die Gebärmutterschleimhaut verdickt. Erreichen FSH und LH ein bestimmtes Verhältnis, wird der Eisprung ausgelöst."
    },
    {
      type: "mc",
      title: "Welches Hormon bildet der Gelbkörper nach dem Eisprung?",
      options: ["Östrogen", "FSH", "Progesteron", "Testosteron"],
      correct: 2,
      explanation: "Nach dem Eisprung wandelt sich der leere Follikel unter dem Einfluss von LH zum Gelbkörper um, der Progesteron bildet. Progesteron fördert Erhalt und Durchblutung der Gebärmutterschleimhaut und hemmt die Ausschüttung von FSH und LH."
    },
    {
      type: "text",
      title: "Warum kann der fruchtbare Zeitraum nicht genau im Voraus berechnet werden?",
      instruction: "Begründe anhand der Zykluslänge und der Phasen.",
      modelAnswer: "Die Zykluslänge variiert von Frau zu Frau und von Zyklus zu Zyklus (ca. 20–35 Tage und mehr). Die Follikelphase kann sehr unterschiedlich lang sein und bestimmt die Gesamtlänge des Zyklus, während die Gelbkörperphase relativ konstant 12–16 Tage dauert. Da Stress, Erkrankungen und Medikamente den Zyklus zusätzlich beeinflussen können, ist der Zeitpunkt des Eisprungs – und damit der fruchtbare Zeitraum – nicht genau vorhersehbar."
    },
    {
      type: "mc",
      title: "Was geschieht, wenn die Eizelle nicht befruchtet wird?",
      options: [
        "Der Gelbkörper wächst weiter und produziert mehr Progesteron",
        "Der Gelbkörper verkümmert, der Progesteronspiegel sinkt, die Gebärmutterschleimhaut wird abgestoßen – es kommt zur nächsten Monatsblutung",
        "Die Eizelle wandert zurück in den Eierstock",
        "Die Hypophyse bildet sofort wieder FSH und der Zyklus endet"
      ],
      correct: 1,
      explanation: "Ohne Befruchtung verkümmert der Gelbkörper, der Progesteronspiegel sinkt, die Schleimhaut wird mit etwas Blut ausgeschieden (Blutung meist 3–7 Tage). Danach beginnt der Zyklus von Neuem."
    },
    {
      type: "text",
      title: "Menstruationshygiene: Worauf ist zu achten?",
      instruction: "Nenne wichtige Regeln zum Wechsel und zur Entsorgung von Hygieneartikeln sowie zur Körperpflege während der Periode.",
      modelAnswer: "Binden und Tampons je nach Blutungsstärke alle 4 bis 8 Stunden wechseln bzw. die Menstruationstasse leeren und auswaschen. Tampons und Binden gehören in den Hausmüll (z. B. in Toilettenpapier gewickelt), nicht in die Toilette. Die Vulva wird täglich mit klarem Wasser oder geeigneter Intimseife gewaschen – während der Menstruation morgens und abends, da der schützende Schleimpfropfen im Gebärmutterhals fehlt und Krankheitserreger leichter eindringen können."
    }
  ]
});
