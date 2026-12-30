import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Pyramiden von Gizeh und das Alte Ägypten.
 * Alle Jahresangaben v. Chr. sind negative Ganzzahlen; Jahr 0 existiert nicht.
 */
export const AEGYPTEN_PYRAMIDEN_LESSON: Lesson = {
  id: 'aegypten-pyramiden',
  civilizationId: 'altes_aegypten',
  epochId: 'antike',
  themeId: 'aegypten',
  orderInCivilization: 1,
  title: 'Pyramiden von Gizeh',
  subtitle: 'Herrschaftsarchitektur, Bauorganisation und der Schlüssel zur Schrift',
  periodLabel: 'ca. 2650 v. Chr. – 196 v. Chr.',
  estimatedMinutes: 7,
  imageSrc: 'images/gizeh-pyramiden.webp',
  imageAlt:
    'Die drei großen Pyramiden von Gizeh in der Wüstenlandschaft: im Vordergrund drei kleine Nebenpyramiden vor der Mykerinos-Pyramide, dahinter die Chephren-Pyramide mit erhaltener Verkleidung an der Spitze und rechts die Cheops-Pyramide',
  imageAttribution: {
    credit: 'Ricardo Liberato',
    license: 'CC BY-SA 2.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:All_Gizah_Pyramids.jpg',
  },
  historicalFigure: {
    name: 'Pharao Cheops (Chufu)',
    role: 'König der 4. Dynastie im Alten Reich',
    eraLabel: 'ca. 26. Jh. v. Chr.',
  },
  sources: [
    {
      id: 'src-egypt-herodot',
      author: 'Herodot',
      title: 'Historien',
      passage: 'Buch 2, Kap. 124–125',
      yearOrPeriod: 'ca. 450–425 v. Chr.',
      note: 'Überliefert rund 2.000 Jahre nach dem Bau die Erzählung von 20 Jahren Bauzeit und Schichten aus angeblich 100.000 Zwangsarbeitern — von der modernen Ägyptologie kritisch eingeordnet.',
    },
    {
      id: 'src-egypt-lehner',
      author: 'Mark Lehner & Zahi Hawass',
      title: 'Giza and the Pyramids: The Definitive History',
      passage: 'Ausgrabungen der Arbeitersiedlung (Heit el-Ghurab) und Chronologie',
      yearOrPeriod: '2017',
      note: 'Standardwerk zu Logistik, Ernährung, Gräberfeldern und saisonalem Arbeitsdienst beim Pyramidenbau der 4. Dynastie.',
    },
    {
      id: 'src-egypt-rosetta',
      author: 'Priestersynode von Memphis (Ptolemaios V.)',
      title: 'Dekret von Memphis (Stein von Rosette, British Museum EA 24)',
      passage: 'Dreischriftliche Granodiorit-Stele (Hieroglyphen, Demotisch, Altgriechisch)',
      yearOrPeriod: '196 v. Chr.',
      note: 'Offizielles Königsdekret auf drei Schriftträgern; ermöglichte Jean-François Champollion 1822 den entscheidenden Durchbruch bei der Entzifferung der Hieroglyphen.',
    },
  ],
  briefingCards: [
    {
      id: 'egypt-card-1',
      title: 'Das Plateau von Gizeh im Alten Reich',
      yearLabel: 'ca. 2580–2500 v. Chr.',
      body: 'In der 4. Dynastie des Alten Reiches errichteten drei aufeinanderfolgende Herrscher — Cheops (Chufu), Chephren (Chafre) und Mykerinos (Menkaure) — die monumentale Grabanlage von Gizeh. Voraussetzung war die jahrzehntelange Erfahrung früherer Königsgräber, etwa der Stufenpyramide des Djoser in Sakkara (ca. 2650 v. Chr.). Die Große Pyramide des Cheops ragte ursprünglich rund 146,6 Meter hoch auf und bestand aus mehr als zwei Millionen Kalksteinblöcken sowie Granitkammern im Inneren.',
      keyTakeaway:
        'Die Pyramiden waren keine isolierten Einzelwunder, sondern Höhepunkt einer langen architektonischen Lernkurve und Ausdruck staatlicher Organisationskraft.',
      audioSrc: 'audio/egypt-card-1.mp3',
      uncertainty: {
        summary: 'Die absoluten Regierungsjahre der 4. Dynastie schwanken je nach Chronologie.',
        details:
          'Je nach Rekonstruktion der Königslisten und Radiokarbondaten wird der Bau der Cheops-Pyramide etwa um 2620–2580 v. Chr. oder traditionell um 2580–2560 v. Chr. angesetzt; der Forschungsrahmen weicht damit um wenige Jahrzehnte ab.',
        sourceIds: ['src-egypt-lehner'],
      },
      sourceIds: ['src-egypt-lehner'],
    },
    {
      id: 'egypt-card-2',
      title: 'Wer baute die Pyramiden wirklich?',
      yearLabel: 'ca. 2560 v. Chr. / 5. Jh. v. Chr.',
      body: 'Der griechische Geschichtsschreiber Herodot berichtete rund 2.000 Jahre nach dem Bau (Historien 2,124–125), Cheops habe Ägypten in Zwangsarbeit gestürzt und je 100.000 Männer in dreimonatigen Schichten 20 Jahre lang arbeiten lassen. Archäologische Grabungen in der nahegelegenen Arbeitersiedlung (Heit el-Ghurab) zeichnen ein differenzierteres Bild: Es handelte sich nicht um Massenversklavung, sondern um einen organisierten staatlichen Dienst mit qualifizierten Handwerkern, saisonalen Feldarbeitern während der Nilflut, ärztlicher Versorgung und fleischreicher Verpflegung.',
      keyTakeaway:
        'Moderne Ausgrabungen widerlegen den Mythos reiner Sklavenheere und zeigen stattdessen eine hochprofessionelle, staatlich versorgte Baustelle.',
      audioSrc: 'audio/egypt-card-2.mp3',
      uncertainty: {
        summary: 'Bauzeit, Rampenform und Arbeiterzahl sind nicht exakt überliefert.',
        details:
          'Statt Herodots 100.000 Menschen schätzen Ägyptologen meist rund 20.000–30.000 gleichzeitig tätige Arbeitskräfte (teils dauerhafte Fachleute, teils rotierende Gruppen). Auch die Bauzeit von rund 20 Jahren gilt als plausibel, bleibt aber ein Näherungswert. Ebenso ist ungeklärt, welche Kombination aus geraden, gewundenen oder internen Rampen genutzt wurde.',
        sourceIds: ['src-egypt-herodot', 'src-egypt-lehner'],
      },
      sourceIds: ['src-egypt-herodot', 'src-egypt-lehner'],
    },
    {
      id: 'egypt-card-3',
      audioSrc: 'audio/card-egypt-card-3.mp3',
      title: 'Das Plateau als Kult- und Versorgungslandschaft',
      yearLabel: '4. Dynastie (Altes Reich)',
      body: 'Eine Pyramide stand niemals allein in der Wüste. Jede Anlage umfasste einen Taltempel am Nilkanal, einen überdachten Aufweg, einen Totentempel auf der Ostseite sowie kleinere Nebenpyramiden für Königinnen und Friedhöfe für Beamte. Über schiffbare Nilkanäle wurden feiner weißer Tura-Kalkstein für die Außenverkleidung und roter Granit aus Assuan angeliefert. Noch heute zeigt die Spitze der Chephren-Pyramide Reste dieser einst glatt polierten Verkleidung.',
      keyTakeaway:
        'Das Bauprojekt war eine logistische Großleistung, die Häfen, Steinbrüche, Werkstätten und Landwirtschaft über ganz Ägypten vernetzte.',
      sourceIds: ['src-egypt-lehner'],
    },
    {
      id: 'egypt-card-4',
      audioSrc: 'audio/card-egypt-card-4.mp3',
      title: 'Der Stein von Rosette: Schlüssel zur Schrift',
      yearLabel: '196 v. Chr. / 1822 n. Chr.',
      body: 'Nachdem die altägyptische Hieroglyphenschrift in der Spätantike in Vergessenheit geraten war, fehlte über ein Jahrtausend der direkte Zugang zu Inschriften und Texten. Die Wende brachte ein 1799 bei Rosette (Raschid) entdeckter Granodiorit-Block aus dem Jahr 196 v. Chr. Er trägt ein Dekret der Priesterschaft von Memphis zu Ehren König Ptolemaios’ V. in drei Schriften: Hieroglyphen, ägyptischem Demotisch und Altgriechisch. Mit Hilfe des lesbaren griechischen Textes gelang Jean-François Champollion 1822 der Durchbruch bei der Entzifferung.',
      keyTakeaway:
        'Erst ein hellenistisches Verwaltungsdekret von 196 v. Chr. öffnete der modernen Forschung wieder die Stimme des Alten Ägypten.',
      sourceIds: ['src-egypt-rosetta'],
    },
  ],
  questions: [
    {
      id: 'egypt-q-1',
      lessonId: 'aegypten-pyramiden',
      type: 'multiple_choice',
      prompt:
        'Welches Bild zeichnen neuere Ausgrabungen in der Arbeitersiedlung von Gizeh im Vergleich zu Herodots Darstellung?',
      options: [
        {
          id: 'a',
          text: 'Die Baustelle wurde von organisierten Fachhandwerkern und rotierenden Arbeitsgruppen im Staatsdienst getragen, die gut versorgt waren.',
        },
        {
          id: 'b',
          text: 'Die Pyramiden wurden ausschließlich von angeheuerten griechischen Söldnern in fünf Jahren errichtet.',
        },
        {
          id: 'c',
          text: 'Es gab keine Wohnsiedlungen, weil alle Arbeiter angekettet in unterirdischen Stollen schliefen.',
        },
        {
          id: 'd',
          text: 'Herodot hat exakt recht: Exakt 100.000 ausländische Sklaven arbeiteten gleichzeitig ohne Verpflegung.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Grabungen durch Mark Lehner und andere in Heit el-Ghurab zeigen Unterkünfte, Bäckereien, Tierknochen von Rindern und Schafen sowie Arbeitergräber mit Hinweisen auf medizinische Behandlung — ein klares Gegenbild zur reinen Zwangsarbeitserzählung bei Herodot (2,124–125).',
      uncertainty: {
        summary: 'Exakte Arbeiterzahlen bleiben Schätzungen.',
        details:
          'Die Größenordnung von rund 20.000–30.000 Arbeitskräften beruht auf der Kapazität der bislang ausgegrabenen Siedlungs- und Versorgungsstrukturen.',
        sourceIds: ['src-egypt-lehner', 'src-egypt-herodot'],
      },
      sourceIds: ['src-egypt-lehner', 'src-egypt-herodot'],
      xpReward: 20,
    },
    {
      id: 'egypt-q-2',
      lessonId: 'aegypten-pyramiden',
      type: 'fact_or_myth',
      prompt: 'Prüfe die folgende Aussage zum Stein von Rosette:',
      statement:
        'Der Stein von Rosette enthält ein Gebet an den Pyramidenbauer Cheops in drei völlig verschiedenen Sprachen — Ägyptisch, Latein und Aramäisch.',
      isFact: false,
      explanation:
        'Beides stimmt nicht: Der Text ist ein Priesterdekret aus dem Jahr 196 v. Chr. zu Ehren von König Ptolemaios V. (über 2.300 Jahre nach Cheops). Und er verwendet zwei Sprachen (Ägyptisch und Griechisch) in drei Schriften: Hieroglyphen, Demotisch und Altgriechisch.',
      sourceIds: ['src-egypt-rosetta'],
      xpReward: 15,
    },
    {
      id: 'egypt-q-3',
      lessonId: 'aegypten-pyramiden',
      type: 'timeline_order',
      prompt:
        'Ordne diese vier Stationen der ägyptischen Geschichte und Forschungsgeschichte chronologisch.',
      items: [
        {
          id: 'tl-egypt-cheops',
          label: 'Große Pyramide des Cheops in Gizeh',
          year: -2560,
          yearLabel: 'ca. 2560 v. Chr.',
        },
        {
          id: 'tl-egypt-champollion',
          label: 'Entzifferung der Hieroglyphen durch Champollion',
          year: 1822,
          yearLabel: '1822 n. Chr.',
        },
        {
          id: 'tl-egypt-rosetta',
          label: 'Dekret von Memphis (Stein von Rosette)',
          year: -196,
          yearLabel: '196 v. Chr.',
        },
        {
          id: 'tl-egypt-djoser',
          label: 'Stufenpyramide des Djoser in Sakkara',
          year: -2650,
          yearLabel: 'ca. 2650 v. Chr.',
        },
      ],
      correctOrderIds: [
        'tl-egypt-djoser',
        'tl-egypt-cheops',
        'tl-egypt-rosetta',
        'tl-egypt-champollion',
      ],
      explanation:
        'Auf die frühe Stufenpyramide des Djoser (ca. 2650 v. Chr.) folgte rund ein Jahrhundert später die Cheops-Pyramide in Gizeh. Der Stein von Rosette stammt erst aus der hellenistischen Epoche (196 v. Chr.) und diente 1822 als Schlüssel zur Entzifferung.',
      uncertainty: {
        summary: 'Die Daten des Alten Reiches schwanken um wenige Jahrzehnte.',
        details:
          'Je nach chronologischer Kalibrierung können die Regierungszeiten von Djoser und Cheops etwas früher oder später liegen; die relative Abfolge ist eindeutig gesichert.',
        sourceIds: ['src-egypt-lehner', 'src-egypt-rosetta'],
      },
      sourceIds: ['src-egypt-lehner', 'src-egypt-rosetta'],
      xpReward: 25,
    },
    {
      id: 'egypt-q-4',
      lessonId: 'aegypten-pyramiden',
      type: 'year_slider',
      prompt:
        'Um welches Jahr v. Chr. wird die Fertigstellung der Großen Pyramide des Cheops (Chufu) in Gizeh meist angesetzt?',
      minYear: -2750,
      maxYear: -2350,
      correctYear: -2560,
      exactTolerance: 30,
      partialTolerance: 100,
      step: 1,
      explanation:
        'Nach der verbreiteten Standardchronologie entstand die Große Pyramide des Cheops im 26. Jahrhundert v. Chr. (häufig auf ca. 2560 v. Chr. gerundet). Sie überragt das Plateau von Gizeh bereits seit über 4.500 Jahren.',
      uncertainty: {
        summary: 'Genaues Baujahr innerhalb der 4. Dynastie nicht taggenau gesichert.',
        details:
          'Alternative Chronologien und einzelne C-14-Messserien setzen den Bau etwas früher (um 2620–2580 v. Chr.) an.',
        sourceIds: ['src-egypt-lehner'],
      },
      sourceIds: ['src-egypt-lehner'],
      xpReward: 25,
    },
    {
      id: 'egypt-q-5',
      lessonId: 'aegypten-pyramiden',
      type: 'cause_effect',
      prompt: 'Ordne jede Ursache ihrer passenden Folge zu.',
      pairs: [
        {
          id: 'ce-egypt-1',
          cause: 'Jährliche Nilflut unterbrach über Monate die Feldarbeit',
          effect: 'Staat konnte große saisonale Arbeitsgruppen für Transport und Bau mobilisieren',
        },
        {
          id: 'ce-egypt-2',
          cause: 'Herodot schrieb rund 2.000 Jahre nach dem Bau nach Hörensagen',
          effect: 'Überhöhte Angaben wie „100.000 Zwangsarbeiter“ prägten lange das Geschichtsbild',
        },
        {
          id: 'ce-egypt-3',
          cause: 'Gleiches Dekret auf dem Stein von Rosette in drei Schriften (darunter Griechisch)',
          effect: 'Entzifferung der altägyptischen Hieroglyphen im Jahr 1822',
        },
        {
          id: 'ce-egypt-4',
          cause: 'Anlage von Häfen, Taltempeln und Aufwegen rund um das Plateau',
          effect: 'Schiffstransport von Kalkstein und Granit aus weit entfernten Steinbrüchen',
        },
      ],
      explanation:
        'Die Zuordnung zeigt, wie Naturraum (Nilflut), Logistik, späte Überlieferung und die Wiederentdeckung der Schrift das Bild des Alten Ägypten prägen.',
      sourceIds: ['src-egypt-herodot', 'src-egypt-lehner', 'src-egypt-rosetta'],
      xpReward: 30,
    },
    {
      id: 'egypt-q-6',
      lessonId: 'aegypten-pyramiden',
      type: 'image_choice',
      prompt:
        'Diese Aufnahme zeigt die Pyramiden von Gizeh aus südlicher Perspektive. Welche Besonderheit ist an der Spitze der mittleren (Chephren-)Pyramide noch deutlich erkennbar?',
      imageSrc: 'images/gizeh-pyramiden.webp',
      imageAlt:
        'Die Pyramiden von Gizeh mit den drei kleineren Königinnenpyramiden im Vordergrund links, der Mykerinos-Pyramide, der Chephren-Pyramide mit erhaltener glatter Verkleidung nahe der Spitze und der Cheops-Pyramide hinten rechts',
      imageCaption:
        'Pyramidenfeld von Gizeh (von links: Mykerinos mit Nebenpyramiden, Chephren, Cheops).',
      imageAttribution: {
        credit: 'Ricardo Liberato',
        license: 'CC BY-SA 2.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:All_Gizah_Pyramids.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Reste der ursprünglich glatten Außenverkleidung aus feinem Kalkstein.',
        },
        {
          id: 'b',
          text: 'Ein ptolemäischer Leuchtturm aus dem 2. Jahrhundert v. Chr.',
        },
        {
          id: 'c',
          text: 'Ein hölzernes Baugerüst aus der Zeit Herodots.',
        },
        {
          id: 'd',
          text: 'Eine vergoldete Grabkuppel aus dem Neuen Reich.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Ursprünglich waren alle drei großen Pyramiden vollständig mit glatt geschliffenen Kalksteinblöcken (unter anderem aus den Steinbrüchen von Tura) verkleidet. Während die meisten Blöcke später als Baumaterial abgetragen wurden, blieben an der Spitze der Chephren-Pyramide ausgedehnte Reste erhalten.',
      sourceIds: ['src-egypt-lehner'],
      xpReward: 20,
    },
    {
      id: 'egypt-q-7',
      lessonId: 'aegypten-pyramiden',
      type: 'image_choice',
      prompt:
        'Welche drei Schriften erscheinen von oben nach unten auf dieser hier abgebildeten Stele aus dem Jahr 196 v. Chr.?',
      imageSrc: 'images/rosetta-stone.webp',
      imageAlt:
        'Dunkle, oben gebrochene Granodiorit-Stele (Stein von Rosette) mit drei deutlich voneinander abgegrenzten Inschriftenblöcken in Hieroglyphen, Demotisch und Altgriechisch',
      imageCaption:
        'Stein von Rosette (Granodiorit, 196 v. Chr.), British Museum, Inv. EA 24.',
      imageAttribution: {
        credit: 'Hans Hillewaert',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Rosetta_Stone.JPG',
      },
      options: [
        {
          id: 'a',
          text: 'Oben ägyptische Hieroglyphen, in der Mitte Demotisch und unten Altgriechisch.',
        },
        {
          id: 'b',
          text: 'Oben Keilschrift, in der Mitte Latein und unten Koptisch.',
        },
        {
          id: 'c',
          text: 'Oben Altgriechisch, in der Mitte Hebräisch und unten Phönizisch.',
        },
        {
          id: 'd',
          text: 'Dreimal derselbe Text in unterschiedlichen Dialekten des Lateinischen.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Oben stehen die sakralen Hieroglyphen (teilweise abgebrochen), in der Mitte die ägyptische Alltagsschrift (Demotisch) und unten das Altgriechische als Sprache der ptolemäischen Verwaltung.',
      sourceIds: ['src-egypt-rosetta'],
      xpReward: 20,
    },
    {
      id: 'egypt-q-8',
      lessonId: 'aegypten-pyramiden',
      type: 'cloze_chips',
      prompt: 'Ergänze den Lückentext zur Entzifferung der Hieroglyphen.',
      segments: [
        'Der Stein von Rosette trägt ein Priesterdekret von ',
        ' in drei Schriften; mithilfe des Altgriechischen gelang ',
        ' 1822 der Durchbruch bei der Entzifferung.',
      ],
      gaps: [
        { id: 'gap-1', correctChipId: 'chip-196' },
        { id: 'gap-2', correctChipId: 'chip-champollion' },
      ],
      chips: [
        { id: 'chip-196', text: '196 v. Chr.' },
        { id: 'chip-champollion', text: 'Jean-François Champollion' },
        { id: 'chip-2560', text: '2560 v. Chr.' },
        { id: 'chip-herodot', text: 'Herodot' },
        { id: 'chip-schliemann', text: 'Heinrich Schliemann' },
      ],
      explanation:
        'Die 1799 gefundene Stele aus dem Jahr 196 v. Chr. enthält dasselbe Dekret in Hieroglyphen, Demotisch und Altgriechisch. 1822 entschlüsselte Jean-François Champollion auf dieser Grundlage das Schriftsystem.',
      sourceIds: ['src-egypt-rosetta'],
      xpReward: 20,
    },
    {
      id: 'egypt-q-9',
      lessonId: 'aegypten-pyramiden',
      type: 'two_bucket_sort',
      prompt: 'Trenne gesicherte Befunde von Mythos oder Unsicherheit.',
      buckets: [
        { id: 'gesichert', label: 'Gesichert (Archäologie)' },
        { id: 'unsicher', label: 'Mythos / Unsicher' },
      ],
      items: [
        { id: 'eg-1', text: 'Arbeitersiedlung mit Versorgung in Gizeh', bucketId: 'gesichert' },
        { id: 'eg-2', text: 'Drei Schriften auf dem Stein von Rosette', bucketId: 'gesichert' },
        { id: 'eg-3', text: 'Nilkanäle für den Steintransport', bucketId: 'gesichert' },
        { id: 'eg-4', text: 'Herodots Zahl: 100.000 Zwangsarbeiter', bucketId: 'unsicher' },
        { id: 'eg-5', text: 'Exakte Bauform der Pyramidenrampen', bucketId: 'unsicher' },
      ],
      explanation:
        'Grabungen in Heit el-Ghurab, der Stein von Rosette und Kanalspuren sind klar belegt. Herodots späte Zahl von 100.000 Zwangsarbeitern gilt als überhöht, und die genaue Rampengeometrie ist weiterhin umstritten.',
      uncertainty: {
        summary: 'Rampensystem und exakte Arbeiterzahl bleiben Näherungen.',
        details:
          'Die Ägyptologie rechnet meist mit ca. 20.000–30.000 zeitgleich tätigen Kräften; welche Kombination aus geraden, gewundenen oder internen Rampen eingesetzt wurde, ist nicht abschließend geklärt.',
        sourceIds: ['src-egypt-herodot', 'src-egypt-lehner'],
      },
      sourceIds: ['src-egypt-herodot', 'src-egypt-lehner', 'src-egypt-rosetta'],
      xpReward: 20,
    },
    {
      id: 'egypt-q-10',
      lessonId: 'aegypten-pyramiden',
      type: 'pair_matching',
      prompt: 'Verbinde jeden Ort oder Fund mit seiner Funktion.',
      leftLabel: 'Ort / Objekt',
      rightLabel: 'Bedeutung',
      pairs: [
        { id: 'pm-e-1', left: 'Heit el-Ghurab', right: 'Arbeitersiedlung in Gizeh' },
        { id: 'pm-e-2', left: 'Tura', right: 'Weißer Kalkstein der Verkleidung' },
        { id: 'pm-e-3', left: 'Assuan', right: 'Roter Granit für Innenkammern' },
        { id: 'pm-e-4', left: 'Stein von Rosette', right: 'Dreischriftliches Dekret (196 v. Chr.)' },
      ],
      explanation:
        'Die vier Zuordnungen zeigen das Logistiknetz aus Arbeitersiedlung und fernen Steinbrüchen sowie den späteren Schlüssel zur Entzifferung der Hieroglyphen.',
      sourceIds: ['src-egypt-lehner', 'src-egypt-rosetta'],
      xpReward: 25,
    },
  ],
};
