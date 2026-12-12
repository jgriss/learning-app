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
      image: "topics/menstruationszyklus/images/zyklus.jpg",
      hotspots: [
        { id: "menstruation", answer: "Menstruation", x: 50, y: 87 },
        { id: "follikelphase", answer: "Follikelphase", x: 15, y: 5 },
        { id: "eisprung", answer: "Eisprung", x: 28, y: 28 },
        { id: "gelbkörperphase", answer: "Gelbkörperphase", x: 37, y: 5 },
        { id: "fruchtbar", answer: "Fruchtbarer Zeitraum", x: 64, y: 87 },
        { id: "aufbau", answer: "Aufbauphase", x: 12, y: 69 },
        { id: "abbau", answer: "Abbauphase (Menstruation)", x: 57, y: 69 }
      ],
      terms: ["Menstruation", "Follikelphase", "Eisprung", "Gelbkörperphase", "Fruchtbarer Zeitraum", "Aufbauphase", "Abbauphase (Menstruation)"]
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
