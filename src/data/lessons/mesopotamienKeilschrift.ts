import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Mesopotamien — Erste Städte, Keilschrift und Kodex Hammurapi.
 * Bewusst ohne audioSrc (nutzt Web-Speech-Fallback de-DE). Kein Jahr 0.
 */
export const MESOPOTAMIEN_KEILSCHRIFT_LESSON: Lesson = {
  id: 'mesopotamien-keilschrift',
  civilizationId: 'mesopotamien',
  epochId: 'antike',
  themeId: 'aegypten',
  orderInCivilization: 1,
  title: 'Mesopotamien & die ersten Städte',
  subtitle: 'Bewässerung, Keilschrift auf Tontafeln und das Recht Hammurapis',
  periodLabel: 'ca. 3500–1750 v. Chr.',
  estimatedMinutes: 7,
  imageSrc: 'images/meso-hammurapi-stele.webp',
  imageAlt:
    'Schwarze altbabylonische Basaltstele des Königs Hammurapi mit Relief oben und fein eingeritzten Keilschriftspalten darunter',
  imageAttribution: {
    credit: 'Rama',
    license: 'CC BY-SA 3.0 fr',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Code_of_Hammurabi-Sb_8-IMG_7753-gradient.jpg',
  },
  historicalFigure: {
    name: 'Hammurapi von Babylon',
    role: 'König des altbabylonischen Reiches',
    eraLabel: 'Regierungszeit ca. 1792–1750 v. Chr.',
  },
  sources: [
    {
      id: 'src-meso-louvre',
      author: 'Musée du Louvre',
      title: 'Stèle du Code de Hammurabi (Sb 8)',
      passage: 'Objektdokumentation & historische Einordnung der Rechtssätze',
      yearOrPeriod: 'ca. 1750 v. Chr. (gefunden 1901 in Susa)',
    },
    {
      id: 'src-meso-bpb',
      author: 'Bundeszentrale für politische Bildung (bpb)',
      title: 'Frühe Hochkulturen: Zweistromland, Städte und Schrift',
      passage: 'Überblick zu Uruk, Ur, Keilschrift und Kodex Hammurapi',
      yearOrPeriod: 'aktuelle Darstellung',
    },
    {
      id: 'src-meso-bm',
      author: 'British Museum',
      title: 'Ur excavations & early cuneiform administrative tablets',
      passage: 'Dokumentation zu Ton-Buchführung und Zikkurat von Ur',
      yearOrPeriod: 'ca. 3200–2100 v. Chr.',
    },
  ],
  briefingCards: [
    {
      id: 'meso-card-1',
      title: 'Städte zwischen Euphrat und Tigris',
      yearLabel: 'ab ca. 3500 v. Chr.',
      body: 'In Mesopotamien — dem „Land zwischen den Flüssen“ Euphrat und Tigris — machte künstliche Bewässerung reiche Ernten möglich. So wuchsen Städte wie Uruk und Ur mit Zehntausenden Einwohnern, Speichern, Tempeln und arbeitsteiligen Handwerken.',
      keyTakeaway:
        'Bewässerung, Überschuss und gemeinsame Verwaltung trieben die früheste Stadtentwicklung der Menschheitsgeschichte an.',
      sourceIds: ['src-meso-bpb'],
    },
    {
      id: 'meso-card-2',
      title: 'Schrift entstand aus Buchführung',
      yearLabel: 'ca. 3200 v. Chr.',
      body: 'Die frühesten Tontafeln mit Keilschrift aus Uruk waren keine Gedichte oder Heldengeschichten, sondern Quittungen und Zähllisten: Getreidesäcke, Bier, Schafe und Arbeitsstunden. Aus einfachen Bildzeichen entwickelten sich mit einem Schilfrohrgriffel abstrakte Keilzeichen in weichem Ton.',
      keyTakeaway:
        'Die erste Schrift der Welt entstand aus ganz praktischem Verwaltungsbedarf — nicht aus Literatur.',
      sourceIds: ['src-meso-bm', 'src-meso-bpb'],
    },
    {
      id: 'meso-card-3',
      title: 'Die Zikkurat von Ur',
      yearLabel: 'ca. 2100 v. Chr.',
      body: 'Hoch über den Lehmziegelhäusern der Stadt Ur erhob sich die gestufte Tempelanlage (Zikkurat), erbaut unter König Ur-Nammu für den Mondgott Nanna. Massive Rampen und Außentreppen führten hinauf zu einem Heiligtum, das zugleich den Zusammenhalt der Stadt symbolisierte.',
      keyTakeaway:
        'Zikkurate waren keine Gräber wie ägyptische Pyramiden, sondern gewaltige Plattformen für Tempel und Kult.',
      uncertainty: {
        summary: 'Obere Stockwerke der Zikkurat sind heute rekonstruiert.',
        details:
          'Nur die unteren Lehmziegel- und gebrannten Ziegelschichten überstanden die Jahrtausende original; Teile der monumentalen Fassade und Treppen wurden im 20. Jahrhundert modern restauriert.',
        sourceIds: ['src-meso-bm'],
      },
      sourceIds: ['src-meso-bm'],
    },
    {
      id: 'meso-card-4',
      title: 'Kodex Hammurapi — Recht, aber ungleich',
      yearLabel: 'ca. 1750 v. Chr.',
      body: 'Auf einer über zwei Meter hohen Basaltstele ließ König Hammurapi von Babylon rund 282 Rechtssätze einmeißeln — von Kaufverträgen über Bauhaftung bis zu Strafen bei Körperverletzung. Der bekannte Grundsatz „Auge um Auge“ begrenzte maßlose Rache, galt aber streng nach sozialem Stand.',
      keyTakeaway:
        'Hammurapis Stele stärkte die Idee schriftlicher Regeln, kannte jedoch keine Gleichheit vor dem Gesetz: Für Freie, Halbfreie und Versklavte galten unterschiedliche Strafen.',
      uncertainty: {
        summary: 'Kein modernes Gesetzbuch für den Alltagsrichter.',
        details:
          'Die Forschung deutet die Stele vor allem als königliche Selbstdarstellung und Sammlung beispielhafter Urteile — nicht als lückenlos angewandtes Gesetzbuch.',
        sourceIds: ['src-meso-louvre', 'src-meso-bpb'],
      },
      sourceIds: ['src-meso-louvre', 'src-meso-bpb'],
    },
  ],
  questions: [
    {
      id: 'meso-q-1',
      lessonId: 'mesopotamien-keilschrift',
      type: 'multiple_choice',
      xpReward: 10,
      prompt: 'Wofür wurden die ältesten bekannten Keilschrifttafeln aus Uruk (um 3200 v. Chr.) vor allem genutzt?',
      options: [
        { id: 'a', text: 'Für Verwaltung und Buchführung — etwa über Getreide, Vieh und Abgaben' },
        { id: 'b', text: 'Für gedruckte Zeitungen und Wahlprogramme' },
        { id: 'c', text: 'Als Seekarten für Fahrten über den Atlantik' },
        { id: 'd', text: 'Ausschließlich als Grabbeigaben für römische Konsuln' },
      ],
      correctOptionId: 'a',
      explanation:
        'Die Schrift entstand in Mesopotamien aus dem Bedarf, Güter, Abgaben und Arbeitsleistungen in wachsenden Städten und Tempeln verlässlich zu erfassen.',
      sourceIds: ['src-meso-bm', 'src-meso-bpb'],
    },
    {
      id: 'meso-q-2',
      lessonId: 'mesopotamien-keilschrift',
      type: 'fact_or_myth',
      xpReward: 10,
      prompt: 'Prüfe die folgende Aussage zum Kodex Hammurapi:',
      statement:
        'Der Kodex Hammurapi behandelte alle Menschen — Freie, Halbfreie und Versklavte — vor dem Gesetz genau gleich.',
      isFact: false,
      explanation:
        'Mythos: Strafen und Entschädigungen richteten sich im Kodex Hammurapi ausdrücklich nach dem sozialen Stand des Opfers und des Täters.',
      sourceIds: ['src-meso-louvre', 'src-meso-bpb'],
    },
    {
      id: 'meso-q-3',
      lessonId: 'mesopotamien-keilschrift',
      type: 'timeline_order',
      xpReward: 15,
      prompt: 'Ordne diese Meilensteine Mesopotamiens chronologisch.',
      items: [
        { id: 'hammurapi', label: 'Stele des Kodex Hammurapi', year: -1750, yearLabel: 'ca. 1750 v. Chr.' },
        { id: 'keil', label: 'Frühe Keilschrifttafeln in Uruk', year: -3200, yearLabel: 'ca. 3200 v. Chr.' },
        { id: 'ur', label: 'Bau der Zikkurat von Ur', year: -2100, yearLabel: 'ca. 2100 v. Chr.' },
      ],
      correctOrderIds: ['keil', 'ur', 'hammurapi'],
      explanation:
        'Die frühe Keilschrift (um 3200 v. Chr.) geht der Zikkurat von Ur (um 2100 v. Chr.) und der Hammurapi-Stele (um 1750 v. Chr.) um Jahrhunderte voraus.',
      sourceIds: ['src-meso-bm', 'src-meso-louvre'],
    },
    {
      id: 'meso-q-4',
      lessonId: 'mesopotamien-keilschrift',
      type: 'year_slider',
      xpReward: 15,
      prompt: 'Um welches Jahr vor Christus entstand die berühmte Gesetzesstele des Königs Hammurapi von Babylon?',
      minYear: -2500,
      maxYear: -1000,
      correctYear: -1750,
      exactTolerance: 50,
      partialTolerance: 150,
      step: 1,
      explanation:
        'Die altbabylonische Basaltstele (heute Louvre Sb 8) wird meist um 1750 v. Chr. datiert.',
      sourceIds: ['src-meso-louvre'],
    },
    {
      id: 'meso-q-5',
      lessonId: 'mesopotamien-keilschrift',
      type: 'cause_effect',
      xpReward: 15,
      prompt: 'Verbinde Entwicklung und Folge im frühen Zweistromland.',
      pairs: [
        { id: 'p1', cause: 'Künstliche Bewässerung an Euphrat und Tigris', effect: 'Nahrungsüberschüsse und Wachstum großer Städte' },
        { id: 'p2', cause: 'Große Lagerhaltung in Tempeln und Palästen', effect: 'Erfindung der Keilschrift zur Buchführung' },
        { id: 'p3', cause: 'Eindrücken eines Schilfgriffels in feuchten Ton', effect: 'Dauerhafte Tontafeln mit typischer Keilform' },
      ],
      explanation:
        'Landschaft, Wirtschaft und Schreibtechnik griffen in Mesopotamien eng ineinander.',
      sourceIds: ['src-meso-bpb', 'src-meso-bm'],
    },
    {
      id: 'meso-q-6',
      lessonId: 'mesopotamien-keilschrift',
      type: 'image_choice',
      xpReward: 15,
      prompt: 'Worin unterschied sich dieses Bauwerk — die Große Zikkurat von Ur — von den Pyramiden von Gizeh?',
      imageSrc: 'images/meso-zikkurat-ur.webp',
      imageAlt: 'Große gestufte Zikkurat von Ur aus Lehm- und gebrannten Ziegeln mit breiter Fronttreppe unter blauem Himmel',
      imageCaption: 'Große Zikkurat von Ur (untere Bereiche teils modern restauriert)',
      imageAttribution: {
        credit: 'Defense Dept. photo by Cherie A. Thurlby',
        license: 'Public domain',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Great_Ziggurat_of_Ur.JPG',
      },
      options: [
        { id: 'a', text: 'Sie war eine gestufte Tempelplattform für den Kult, kein Königsgrab' },
        { id: 'b', text: 'Sie diente als römischer Bahnhof für Dampflokomotiven' },
        { id: 'c', text: 'Sie war eine schwimmende Festung im Mittelmeer' },
        { id: 'd', text: 'Sie bestand ausschließlich aus weißem Marmor des Parthenon' },
      ],
      correctOptionId: 'a',
      explanation:
        'Anders als ägyptische Pyramiden waren mesopotamische Zikkurate keine Grabmäler, sondern hochragende Stufenplattformen für Heiligtümer.',
      sourceIds: ['src-meso-bm'],
    },
    {
      id: 'meso-q-7',
      lessonId: 'mesopotamien-keilschrift',
      type: 'cloze_chips',
      xpReward: 15,
      prompt: 'Ergänze die beiden prägenden Ströme Mesopotamiens.',
      segments: [
        'Die ersten Großstädte und die Keilschrift entstanden im Zweistromland zwischen ',
        ' und ',
        '.',
      ],
      gaps: [
        { id: 'g1', correctChipId: 'euphrat' },
        { id: 'g2', correctChipId: 'tigris' },
      ],
      chips: [
        { id: 'euphrat', text: 'Euphrat' },
        { id: 'tigris', text: 'Tigris' },
        { id: 'tiber', text: 'Tiber' },
        { id: 'donau', text: 'Donau' },
      ],
      explanation:
        'Das griechische Wort „Mesopotamien“ bedeutet wörtlich „Land zwischen den Flüssen“ — gemeint sind Euphrat und Tigris.',
      sourceIds: ['src-meso-bpb'],
    },
    {
      id: 'meso-q-8',
      lessonId: 'mesopotamien-keilschrift',
      type: 'two_bucket_sort',
      xpReward: 15,
      prompt: 'Ordne die Merkmale der Zikkurat von Ur oder der Stele Hammurapis zu.',
      buckets: [
        { id: 'zikkurat', label: 'Zikkurat von Ur' },
        { id: 'stele', label: 'Hammurapi-Stele' },
      ],
      items: [
        { id: 'i1', text: 'Gestufter Ziegelbau für den Mondgott Nanna', bucketId: 'zikkurat' },
        { id: 'i2', text: 'Rund 282 eingemeißelte Rechtssätze', bucketId: 'stele' },
        { id: 'i3', text: 'Schwarzer Basalt / Diorit (Louvre Sb 8)', bucketId: 'stele' },
        { id: 'i4', text: 'Große Freitreppen im heutigen Irak', bucketId: 'zikkurat' },
      ],
      explanation:
        'Beide Monumente zeigen auf ganz unterschiedliche Weise die Macht und Organisation altorientalischer Herrschaft.',
      sourceIds: ['src-meso-bm', 'src-meso-louvre'],
    },
    {
      id: 'meso-q-9',
      lessonId: 'mesopotamien-keilschrift',
      type: 'pair_matching',
      xpReward: 15,
      prompt: 'Verbinde Begriff und kurze Erklärung.',
      leftLabel: 'Begriff',
      rightLabel: 'Erklärung',
      pairs: [
        { id: 'm1', left: 'Keilschrift', right: 'Mit Schilfgriffel in Ton gedrückte Zeichen' },
        { id: 'm2', left: 'Zikkurat', right: 'Gestufte Tempelplattform in Mesopotamien' },
        { id: 'm3', left: 'Uruk / Ur', right: 'Frühe Großstädte im Zweistromland' },
        { id: 'm4', left: 'Kodex Hammurapi', right: 'Nach Stand abgestufte Rechtssammlung' },
      ],
      explanation:
        'Diese Grundbegriffe erschließen die frühe Schrift-, Stadt- und Rechtsgeschichte des Alten Orients.',
      sourceIds: ['src-meso-bpb', 'src-meso-louvre'],
    },
  ],
};
