import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Italien im 19. Jahrhundert — Einigung (Risorgimento, 1815–1871).
 * Bewusst ohne audioSrc (nutzt Web-Speech-Fallback de-DE). Kein Jahr 0.
 */
export const ITALIEN_RISORGIMENTO_1861_LESSON: Lesson = {
  id: 'italien-risorgimento-1861',
  civilizationId: 'italien_risorgimento',
  epochId: 'jh19',
  themeId: 'neuzeit',
  orderInCivilization: 1,
  title: 'Italien 1861: Das Risorgimento',
  subtitle: 'Vom Flickenteppich zum Königreich — Diplomatie, Garibaldi und Nord-Süd-Kluft',
  periodLabel: '1815–1871',
  estimatedMinutes: 8,
  imageSrc: 'images/italien-risorgimento-1861.webp',
  imageAlt:
    'Historienfresko von Pietro Aldi: Begegnung von Giuseppe Garibaldi und König Vittorio Emanuele II. bei Teano am 26. Oktober 1860',
  imageAttribution: {
    credit: 'Pietro Aldi / Wikimedia Commons',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:REALISM_MURAL_19TH.jpg',
  },
  countries: ['italien'],
  themes: ['geschichte', 'alltag'],
  historicalFigure: {
    name: 'Camillo Benso von Cavour',
    role: 'Ministerpräsident von Piemont-Sardinien',
    eraLabel: '1810–1861',
  },
  sources: [
    {
      id: 'src-risorg-bpb',
      author: 'Bundeszentrale für politische Bildung (bpb)',
      title: 'Italienische Einigung (Risorgimento) 1859–1871',
      passage: 'Ausrufung des Königreichs Italien 1861, Nord-Süd-Gefälle und Römische Frage',
      yearOrPeriod: 'aktuelle Darstellung',
    },
    {
      id: 'src-risorg-treccani',
      author: 'Istituto della Enciclopedia Italiana (Treccani)',
      title: 'Fatta l’Italia, bisogna fare gli Italiani — Quellengeschichte',
      passage: 'Eintrag zur Zuschreibung an Massimo d’Azeglio (1867) und Ferdinando Martini (1896)',
      yearOrPeriod: 'Standardreferenz',
    },
    {
      id: 'src-risorg-riall',
      author: 'Lucy Riall',
      title: 'Risorgimento: The History of Italy from Napoleon to Nation State',
      passage: 'Analyse von Cavours Diplomatie, Garibaldis „Zug der Tausend“ und der Südfrage',
      yearOrPeriod: '2009',
    },
  ],
  briefingCards: [
    {
      id: 'risorg-card-1',
      title: 'Ein Flickenteppich nach 1815',
      yearLabel: '1815–1848',
      body: 'Nach dem Wiener Kongress 1815 war Italien kein Einheitsstaat, sondern bestand aus Königreichen, Herzogtümern und dem Kirchenstaat. Österreich kontrollierte große Teile Norditaliens direkt oder indirekt. Revolutionen von 1848/49 scheiterten zunächst — legten aber Ideen einer gemeinsamen Verfassung offen.',
      keyTakeaway:
        'Der Begriff „Risorgimento“ („Wiedererhebung“) beschreibt sowohl liberale Reformziele als auch die nationale Einigungsbewegung.',
      sourceIds: ['src-risorg-bpb', 'src-risorg-riall'],
    },
    {
      id: 'risorg-card-2',
      title: 'Cavour und Garibaldi: Diplomatie trifft Freiwillige',
      yearLabel: '1859–1860',
      body: 'Die Einigung gelang nicht einem einzelnen Helden allein. Der Staatsmann Camillo von Cavour (Piemont-Sardinien) sicherte über geschickte Bündnisse mit Frankreich den Rückzug Österreichs aus der Lombardei (1859). 1860 landete Giuseppe Garibaldi mit rund tausend Freiwilligen („Rothemden“) auf Sizilien und eroberte das Königreich beider Sizilien — übergab es bei Teano jedoch dem König Vittorio Emanuele II., um einen Bürgerkrieg zu vermeiden.',
      keyTakeaway:
        'Ohne europäische Machtpolitik wäre der „Zug der Tausend“ ebenso wenig in einem Einheitsstaat gemündet wie umgekehrt.',
      sourceIds: ['src-risorg-bpb', 'src-risorg-riall'],
    },
    {
      id: 'risorg-card-3',
      title: '1861 — aber ohne Venedig und Rom',
      yearLabel: '1861–1871',
      body: 'Am 17. März 1861 wurde in Turin das Königreich Italien ausgerufen. Doch es fehlten noch zwei Kernstücke: Venetien kam erst 1866 dazu, Rom — bisher Sitz des Kirchenstaats unter französischem Schutz — wurde 1870 eingenommen und 1871 Hauptstadt. Das löste einen jahrzehntelangen Konflikt mit dem Papsttum aus.',
      keyTakeaway:
        'Die Landkarte Italiens war nicht 1861 fertig, sondern wuchs in Etappen bis 1870/71 (und weiter nach 1918).',
      sourceIds: ['src-risorg-bpb'],
    },
    {
      id: 'risorg-card-4',
      title: 'Ein Staat — aber tiefe regionale Unterschiede',
      yearLabel: 'ab 1861',
      body: 'Nur ein kleiner Teil der Bevölkerung sprach 1861 Standarditalienisch; die meisten Menschen nutzten regionale Sprachen und Dialekte. Ein aktives Wahlrecht besaßen anfangs nur rund zwei Prozent der Bevölkerung (wohlhabende Männer). Zugleich verschärften Steuern, Wehrpflicht und unterschiedliche Wirtschaftsstrukturen das Nord-Süd-Gefälle („Questione meridionale“).',
      keyTakeaway:
        'Die Einheit auf dem Papier beseitigte nicht die tiefen sozialen, sprachlichen und wirtschaftlichen Unterschiede.',
      uncertainty: {
        summary: 'Das berühmte Zitat „Wir haben Italien geschaffen…“ stammt wohl nicht von 1861.',
        details:
          'Historiker weisen darauf hin, dass der Satz „Fatta l’Italia, bisogna fare gli Italiani“ Massimo d’Azeglio erst posthum 1867 zugeschrieben wurde — und eine populäre Fassung wohl durch Ferdinando Martini (1896) verbreitet wurde.',
        sourceIds: ['src-risorg-treccani'],
      },
      sourceIds: ['src-risorg-treccani', 'src-risorg-riall'],
    },
  ],
  questions: [
    {
      id: 'risorg-q-1',
      lessonId: 'italien-risorgimento-1861',
      type: 'multiple_choice',
      xpReward: 15,
      prompt: 'Welche Stadt war bei der Ausrufung des Königreichs Italien am 17. März 1861 die erste Hauptstadt?',
      options: [
        { id: 'a', text: 'Rom' },
        { id: 'b', text: 'Venedig' },
        { id: 'c', text: 'Turin' },
        { id: 'd', text: 'Neapel' },
      ],
      correctOptionId: 'c',
      explanation:
        'Zunächst war Turin (Hauptstadt Piemont-Sardiniens) Sitz des Königreichs; 1865 folgte Florenz und erst 1871 Rom.',
      sourceIds: ['src-risorg-bpb'],
    },
    {
      id: 'risorg-q-2',
      lessonId: 'italien-risorgimento-1861',
      type: 'fact_or_myth',
      xpReward: 15,
      prompt: 'Fakt oder Mythos?',
      statement:
        'Massimo d’Azeglio sprach den Satz „Wir haben Italien geschaffen, jetzt müssen wir Italiener schaffen“ wörtlich bei der feierlichen Gründung des Parlaments 1861.',
      isFact: false,
      explanation:
        'Mythos: Nach Forschungen der Enciclopedia Treccani ist der Ausspruch für 1861 nicht belegt; er erscheint erst posthum in seinen Erinnerungen (1867) bzw. in späteren Zitaten von Ferdinando Martini (1896).',
      uncertainty: {
        summary: 'Exakter Urheber und Zeitpunkt des berühmten Zitats sind quellenkritisch unsicher.',
      },
      sourceIds: ['src-risorg-treccani'],
    },
    {
      id: 'risorg-q-3',
      lessonId: 'italien-risorgimento-1861',
      type: 'quote_detective',
      xpReward: 20,
      quote: '„Fatta l’Italia, bisogna fare gli Italiani.“ (Wir haben Italien geschaffen, jetzt müssen wir Italiener schaffen.)',
      quoteContext: 'Eines der bekanntesten Zitate über den jungen italienischen Nationalstaat.',
      prompt: 'Was ist nach aktuellem Forschungsstand zu diesem Zitat korrekt?',
      options: [
        { id: 'a', text: 'Es wurde sicher 1861 in der Gründungsurkunde gedruckt' },
        { id: 'b', text: 'Es ist ein später zugeschriebener Satz — erst 1867 bzw. 1896 sicher fassbar' },
        { id: 'c', text: 'Es stammt wörtlich aus einer Rede Gaius Iulius Caesars' },
        { id: 'd', text: 'Es steht als Inschrift über dem Portal des Pantheon' },
      ],
      correctOptionId: 'b',
      explanation:
        'Der Gedanke trifft zwar das damalige Problem fehlender Einheitssprache und Identität, die exakte Urheberschaft zwischen d’Azeglio (1867) und Martini (1896) gilt aber als nicht gesichert.',
      sourceIds: ['src-risorg-treccani'],
    },
    {
      id: 'risorg-q-4',
      lessonId: 'italien-risorgimento-1861',
      type: 'year_slider',
      xpReward: 20,
      prompt: 'In welchem Jahr wurde das Königreich Italien in Turin ausgerufen?',
      minYear: 1815,
      maxYear: 1900,
      correctYear: 1861,
      exactTolerance: 1,
      partialTolerance: 8,
      step: 1,
      explanation:
        'Am 17. März 1861 wurde Vittorio Emanuele II. zum König von Italien proklamiert — ohne Venetien (1866) und ohne Rom (1870).',
      sourceIds: ['src-risorg-bpb'],
    },
    {
      id: 'risorg-q-5',
      lessonId: 'italien-risorgimento-1861',
      type: 'cloze_chips',
      xpReward: 15,
      prompt: 'Ergänze die Rollen in der italienischen Einigung.',
      segments: [
        'Der Ministerpräsident ',
        ' betrieb die Bündnispolitik in Norditalien, während ',
        ' 1860 mit Freiwilligen in Sizilien landete.',
      ],
      gaps: [
        { id: 'g1', correctChipId: 'cavour' },
        { id: 'g2', correctChipId: 'garibaldi' },
      ],
      chips: [
        { id: 'cavour', text: 'Cavour' },
        { id: 'garibaldi', text: 'Garibaldi' },
        { id: 'metternich', text: 'Metternich' },
        { id: 'dandolo', text: 'Dandolo' },
        { id: 'mazzini', text: 'Bernini' },
      ],
      explanation:
        'Erst das Zusammenspiel — und die Reibung — zwischen Cavours Realpolitik und Garibaldis Freiwilligenzug schuf 1860/61 den neuen Staat.',
      sourceIds: ['src-risorg-riall', 'src-risorg-bpb'],
    },
    {
      id: 'risorg-q-6',
      lessonId: 'italien-risorgimento-1861',
      type: 'pair_matching',
      xpReward: 20,
      prompt: 'Ordne die Ereignisse des Risorgimento ihren Jahreszahlen zu.',
      leftLabel: 'Ereignis',
      rightLabel: 'Jahr',
      pairs: [
        { id: 'p1', left: 'Treffen von Teano', right: '1860' },
        { id: 'p2', left: 'Ausrufung des Königreichs', right: '1861' },
        { id: 'p3', left: 'Anschluss Venetiens', right: '1866' },
        { id: 'p4', left: 'Rom wird Hauptstadt', right: '1871' },
      ],
      explanation:
        'Die territoriale Einigung zog sich in mehreren militärischen und diplomatischen Stufen über ein ganzes Jahrzehnt.',
      sourceIds: ['src-risorg-bpb'],
    },
    {
      id: 'risorg-q-7',
      lessonId: 'italien-risorgimento-1861',
      type: 'two_bucket_sort',
      xpReward: 15,
      prompt: 'Welche Aussage traf 1861 tatsächlich zu — und welche übersieht die Konflikte?',
      buckets: [
        { id: 'realitaet', label: 'Historische Realität 1861' },
        { id: 'mythos', label: 'Übertreibung / Irrtum' },
      ],
      items: [
        { id: 'i1', text: 'Nur ca. 2 % der Bevölkerung besaßen aktives Wahlrecht', bucketId: 'realitaet' },
        { id: 'i2', text: 'Fast alle Bürger sprachen sofort flüssiges Hochitalienisch', bucketId: 'mythos' },
        { id: 'i3', text: 'Wirtschaftliches Nord-Süd-Gefälle blieb spürbar', bucketId: 'realitaet' },
        { id: 'i4', text: 'Rom gehörte bereits seit März 1861 zum Königreich', bucketId: 'mythos' },
      ],
      explanation:
        'Die junge Monarchie war politisch eng begrenzt, sprachlich vielfältig und musste Venetien (1866) sowie Rom (1870) erst später eingliedern.',
      sourceIds: ['src-risorg-bpb', 'src-risorg-riall'],
    },
    {
      id: 'risorg-q-8',
      lessonId: 'italien-risorgimento-1861',
      type: 'timeline_order',
      xpReward: 20,
      prompt: 'Ordne die vier Schritte auf dem Weg zum geeinten Italien.',
      items: [
        { id: 't3', label: 'Ausrufung des Königreichs Italien in Turin', year: 1861, yearLabel: '1861' },
        { id: 't1', label: 'Wiener Kongress bestätigt Kleinstaaterei', year: 1815, yearLabel: '1815' },
        { id: 't4', label: 'Einnahme Roms durch italienische Truppen', year: 1870, yearLabel: '1870' },
        { id: 't2', label: 'Zug der Tausend & Treffen bei Teano', year: 1860, yearLabel: '1860' },
      ],
      correctOrderIds: ['t1', 't2', 't3', 't4'],
      explanation:
        'Zwischen dem Wiener Kongress (1815) und der Einnahme Roms (1870) formte sich der italienische Nationalstaat in mehreren Etappen.',
      sourceIds: ['src-risorg-bpb'],
    },
    {
      id: 'risorg-q-9',
      lessonId: 'italien-risorgimento-1861',
      type: 'odd_one_out',
      xpReward: 15,
      categoryHint: 'Italienische Einigung (1859–1871)',
      prompt: 'Welcher Ort oder Begriff gehört nicht unmittelbar ins Risorgimento?',
      options: [
        { id: 'a', text: 'Zug der Tausend' },
        { id: 'b', text: 'Treffen von Teano' },
        { id: 'c', text: 'Mauerbau in Berlin' },
        { id: 'd', text: 'Questione meridionale' },
      ],
      oddOptionId: 'c',
      explanation:
        'Der Bau der Berliner Mauer fand ein Jahrhundert später (1961) im Kalten Krieg statt und steht in keinem direkten Zusammenhang mit der Einigung Italiens.',
      sourceIds: ['src-risorg-bpb'],
    },
  ],
};
