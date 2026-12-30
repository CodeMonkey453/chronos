import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Reformation 1517 — Ablasskritik, Buchdruck und Glaubensspaltung.
 * Bewusst ohne audioSrc (nutzt Web-Speech-Fallback de-DE).
 */
export const REFORMATION_1517_LESSON: Lesson = {
  id: 'reformation-1517',
  civilizationId: 'reformation_europa',
  epochId: 'fruehe_neuzeit',
  themeId: 'neuzeit',
  orderInCivilization: 1,
  title: 'Reformation 1517',
  subtitle: 'Luthers 95 Thesen, Druckwelle und der Mythos des Thesenanschlags',
  periodLabel: '1517–1555',
  estimatedMinutes: 8,
  imageSrc: 'images/luther-cranach-1529.webp',
  imageAlt:
    'Porträt Martin Luthers von Lucas Cranach dem Älteren aus dem Jahr 1529 vor blaugrünem Hintergrund mit schwarzem Barett und dunkler Gelehrtenkleidung',
  imageAttribution: {
    credit: 'Lucas Cranach d. Ä.',
    license: 'Public domain',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Lucas_Cranach_I_-_Martin_Luther_(1529),_St._Anna_in_Augsburg.jpg',
  },
  historicalFigure: {
    name: 'Martin Luther und die Wittenberger Druckwerkstätten',
    role: 'Theologe, Hochschullehrer und frühe Publizistik',
    eraLabel: '1517–1546',
  },
  sources: [
    {
      id: 'src-ref-luther-brief',
      author: 'Martin Luther',
      title: 'Brief an Erzbischof Albrecht von Brandenburg (mit Beilage der 95 Thesen)',
      passage: 'Wittenberg, 31. Oktober 1517 (WA Briefwechsel 1, Nr. 48)',
      yearOrPeriod: '1517',
      note: 'Zeitgenössischer Primärbeleg für die Versendung der lateinischen Disputationsthesen zur Ablasspraxis.',
    },
    {
      id: 'src-ref-melanchthon',
      author: 'Philipp Melanchthon',
      title: 'Vorrede zum zweiten Band der lateinischen Werke Luthers',
      passage: 'Erste schriftliche Erwähnung des Thesenanschlags an die Schlosskirche',
      yearOrPeriod: '1546',
      note: 'Erst 29 Jahre nach 1517 verfasst; Melanchthon kam erst 1518 nach Wittenberg.',
    },
    {
      id: 'src-ref-lemo',
      author: 'Deutsches Historisches Museum (LeMO)',
      title: 'Die Reformation — 95 Thesen, Reichstag zu Worms und Augsburger Religionsfrieden',
      passage: 'Dossier zur frühen Neuzeit',
      yearOrPeriod: 'aktuelle Darstellung',
      note: 'Historische Einordnung des Ablassstreits, der Medienrevolution und der Reichspolitik bis 1555.',
    },
    {
      id: 'src-ref-bpb',
      author: 'Bundeszentrale für politische Bildung (bpb)',
      title: 'Der Thesenanschlag — Ereignis und Erinnerungsort',
      passage: 'Quellenkritik zum 31. Oktober 1517 und zu Worms 1521',
      yearOrPeriod: 'aktuelle Darstellung',
      note: 'Unterscheidet zeitgenössische Briefe von späterer Erinnerungskultur und Drucküberlieferung.',
    },
  ],
  briefingCards: [
    {
      id: 'ref-card-1',
      title: 'Auslöser: Ablasshandel und ein Brief vom 31. Oktober 1517',
      yearLabel: '31. Oktober 1517',
      body: 'Im Herbst 1517 verfasste der Wittenberger Theologieprofessor Martin Luther 95 lateinische Thesen zur akademischen Diskussion über die kirchliche Ablasspraxis — insbesondere gegen die aggressive Verkaufskampagne des Predigers Johann Tetzel, deren Erlöse auch den Bau des Petersdoms und Schulden des Mainzer Erzbischofs Albrecht decken sollten. Gesichert ist, dass Luther die Thesen am 31. Oktober 1517 als Beilage eines Briefes an Erzbischof Albrecht sandte.',
      keyTakeaway:
        'Die 95 Thesen waren ursprünglich eine lateinische Einladung zur Gelehrtendisputation — nicht sofort der Aufruf zur Kirchenspaltung.',
      sourceIds: ['src-ref-luther-brief', 'src-ref-lemo'],
    },
    {
      id: 'ref-card-2',
      title: 'Hammer an der Kirchentür oder späterer Mythos?',
      yearLabel: '1517 vs. 1546',
      body: 'Das weltberühmte Bild eines entschlossenen Mönchs, der seine Thesen mit dem Hammer an die Wittenberger Schlosskirche nagelt, fehlt in den zeitgenössischen Briefen Luthers von 1517. Die früheste bekannte schriftliche Erwähnung eines Anschlags stammt erst von Philipp Melanchthon aus dem Jahr 1546 — kurz nach Luthers Tod. Melanchthon selbst war erst 1518 nach Wittenberg gekommen und hatte das Ereignis nicht persönlich erlebt.',
      keyTakeaway:
        'Der Brief an Albrecht ist sicher belegt; der dramatische Hammerschlag an der Kirchentür bleibt quellenkritisch umstritten.',
      uncertainty: {
        summary: 'Ob und wie die Thesen an der Schlosskirche angebracht wurden, ist nicht eindeutig beweisbar.',
        details:
          'Historiker halten teils ein unauffälliges Ankleben durch einen Universitätsdiener (Pedell) für denkbar, teils eine spätere Verdichtung der Überlieferung. Auch der berühmte Ausspruch „Hier stehe ich, ich kann nicht anders“ auf dem Reichstag zu Worms 1521 ist in frühen amtlichen Protokollen nicht wortgleich belegt.',
        sourceIds: ['src-ref-melanchthon', 'src-ref-bpb'],
      },
      sourceIds: ['src-ref-melanchthon', 'src-ref-bpb'],
    },
    {
      id: 'ref-card-3',
      title: 'Der Buchdruck macht einen Streit zur Massenbewegung',
      yearLabel: '1517–1522',
      body: 'Entscheidend für die rasante Wirkung war der noch junge Buchdruck mit beweglichen Lettern. Schon Ende 1517 und 1518 erschienen Nachdrucke in Leipzig, Nürnberg und Basel sowie rasch deutsche Übersetzungen — obwohl Luther anfangs kaum damit gerechnet hatte. Flugschriften, Holzschnitte und ab 1522 Luthers deutsche Übersetzung des Neuen Testaments trugen reformatorische Ideen in Städte und Dörfer des gesamten Heiligen Römischen Reiches.',
      keyTakeaway:
        'Ohne das dichte Netz früher Druckereien wäre der Streit um den Ablass wahrscheinlich auf einen engen Universitätskreis beschränkt geblieben.',
      sourceIds: ['src-ref-lemo', 'src-ref-bpb'],
    },
    {
      id: 'ref-card-4',
      title: 'Von Worms bis zum Augsburger Religionsfrieden',
      yearLabel: '1521–1555',
      body: 'Auf dem Reichstag zu Worms 1521 weigerte sich Luther, seine Schriften zu widerrufen, und wurde von Kaiser Karl V. mit der Reichsacht belegt. Kurfürst Friedrich der Weise ließ ihn auf der Wartburg schützen. Über Jahrzehnte der Konflikte, Bauernkriege und Fürstenbündnisse folgte 1555 der Augsburger Religionsfrieden: Fortan bestimmte die weltliche Obrigkeit der Territorien über die Konfession ihrer Untertanen — katholisch oder lutherisch (später auf die Formel „cuius regio, eius religio“ gebracht).',
      keyTakeaway:
        'Der Augsburger Religionsfrieden von 1555 sicherte keine individuelle Religionsfreiheit, schuf aber eine erste rechtliche Ordnung zwischen den Konfessionen im Reich.',
      sourceIds: ['src-ref-lemo', 'src-ref-bpb'],
    },
  ],
  questions: [
    {
      id: 'ref-q-1',
      lessonId: 'reformation-1517',
      type: 'multiple_choice',
      prompt:
        'Warum ist der berühmte Hammerschlag Martin Luthers an die Wittenberger Schlosskirche am 31. Oktober 1517 quellenkritisch umstritten?',
      options: [
        {
          id: 'a',
          text: 'Weil der früheste bekannte Bericht darüber erst 1546 von Philipp Melanchthon stammt, der 1517 noch nicht in Wittenberg war.',
        },
        {
          id: 'b',
          text: 'Weil die Schlosskirche zu Wittenberg erst im 18. Jahrhundert erbaut wurde.',
        },
        {
          id: 'c',
          text: 'Weil Luther seine Thesen nachweislich erst 1530 in Augsburg formulierte.',
        },
        {
          id: 'd',
          text: 'Weil Erzbischof Albrecht das Original bereits 1517 öffentlich als Fälschung entlarvte.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Zeitgenössisch sicher belegt ist Luthers Brief vom 31. Oktober 1517 an Erzbischof Albrecht von Brandenburg. Die Nachricht vom Anschlag an die Kirchentür erschien erst 1546 in Melanchthons Vorrede zu Luthers Werken — Melanchthon selbst kam erst 1518 nach Wittenberg.',
      sourceIds: ['src-ref-melanchthon', 'src-ref-luther-brief', 'src-ref-bpb'],
      xpReward: 20,
    },
    {
      id: 'ref-q-2',
      lessonId: 'reformation-1517',
      type: 'fact_or_myth',
      prompt: 'Prüfe diese Aussage zur Verbreitung von Luthers 95 Thesen:',
      statement:
        'Bereits kurz nach Ende 1517 kursierten Luthers ursprünglich lateinische Thesen in Nachdrucken und deutschen Übersetzungen über das junge Netzwerk des Buchdrucks weit über Wittenberg hinaus.',
      isFact: true,
      explanation:
        'Richtig. Druckereien etwa in Leipzig, Nürnberg und Basel sowie rasche volkssprachliche Übersetzungen machten den zunächst akademischen Disput innerhalb weniger Monate zu einem reichsweiten Medienthema.',
      sourceIds: ['src-ref-lemo', 'src-ref-bpb'],
      xpReward: 15,
    },
    {
      id: 'ref-q-3',
      lessonId: 'reformation-1517',
      type: 'timeline_order',
      prompt:
        'Ordne vier Schlüsselereignisse der Reformationszeit vom frühesten zum spätesten Datum.',
      items: [
        {
          id: 'tl-ref-worms',
          label: 'Reichstag zu Worms und Reichsacht gegen Luther',
          year: 1521,
          yearLabel: '1521',
        },
        {
          id: 'tl-ref-augsburg',
          label: 'Augsburger Religionsfrieden',
          year: 1555,
          yearLabel: '1555',
        },
        {
          id: 'tl-ref-brief',
          label: 'Brief Luthers mit den 95 Thesen an Erzbischof Albrecht',
          year: 1517,
          yearLabel: '1517',
        },
        {
          id: 'tl-ref-melanchthon',
          label: 'Melanchthons erster Bericht über einen Thesenanschlag',
          year: 1546,
          yearLabel: '1546',
        },
      ],
      correctOrderIds: [
        'tl-ref-brief',
        'tl-ref-worms',
        'tl-ref-melanchthon',
        'tl-ref-augsburg',
      ],
      explanation:
        '1517 versandte Luther die Thesen; 1521 verweigerte er in Worms den Widerruf. 1546 erwähnte Melanchthon erstmals den Anschlag, und 1555 regelte der Augsburger Religionsfrieden das Nebeneinander von Katholiken und Lutheranern im Reich.',
      sourceIds: ['src-ref-luther-brief', 'src-ref-melanchthon', 'src-ref-lemo'],
      xpReward: 25,
    },
    {
      id: 'ref-q-4',
      lessonId: 'reformation-1517',
      type: 'year_slider',
      prompt:
        'In welchem Jahr belegte Kaiser Karl V. Martin Luther auf dem Reichstag zu Worms mit der Reichsacht?',
      minYear: 1490,
      maxYear: 1570,
      correctYear: 1521,
      exactTolerance: 2,
      partialTolerance: 8,
      step: 1,
      explanation:
        'Im Frühjahr 1521 verteidigte Luther seine Schriften auf dem Reichstag zu Worms und wurde anschließend durch das Wormser Edikt mit der Reichsacht belegt.',
      uncertainty: {
        summary: 'Der Schlusssatz „Hier stehe ich, ich kann nicht anders“ ist quellenkritisch unsicher.',
        details:
          'Die frühesten Protokolle der Verhandlung überliefern den berühmten Satz nicht wortgleich; er taucht erst in etwas späteren Druckfassungen auf.',
        sourceIds: ['src-ref-bpb'],
      },
      sourceIds: ['src-ref-lemo', 'src-ref-bpb'],
      xpReward: 25,
    },
    {
      id: 'ref-q-5',
      lessonId: 'reformation-1517',
      type: 'cause_effect',
      prompt: 'Ordne jede Ursache ihrer passenden Folge zu.',
      pairs: [
        {
          id: 'ce-ref-1',
          cause: 'Kommerzielle Ablasskampagne von 1517 zugunsten von Petersdom und Schulden',
          effect: 'Luther verfasst 95 lateinische Disputationsthesen zur Bußpraxis',
        },
        {
          id: 'ce-ref-2',
          cause: 'Rascher Nachdruck und Übersetzung in Städten wie Nürnberg und Basel',
          effect: 'Gelehrtenstreit wächst binnen Monaten zur überregionalen Debatte',
        },
        {
          id: 'ce-ref-3',
          cause: 'Verhängung der Reichsacht im Wormser Edikt (1521)',
          effect: 'Schutzaufenthalt Luthers auf der Wartburg und Bibelübersetzung',
        },
        {
          id: 'ce-ref-4',
          cause: 'Augsburger Religionsfrieden zwischen Reichsständen (1555)',
          effect: 'Territorialherren bestimmen über katholische oder lutherische Konfession',
        },
      ],
      explanation:
        'Vom Ablassstreit über die Druckwelle und Worms bis zur reichsrechtlichen Lösung von 1555 greifen Theologie, Medientechnik und Politik ineinander.',
      sourceIds: ['src-ref-luther-brief', 'src-ref-lemo', 'src-ref-bpb'],
      xpReward: 30,
    },
    {
      id: 'ref-q-6',
      lessonId: 'reformation-1517',
      type: 'image_choice',
      prompt:
        'Was zeigt diese historische Wittenberger Buchdruck-Doppelseite aus dem Jahr 1522?',
      imageSrc: 'images/luther-95-thesen-1517.webp',
      imageAlt:
        'Aufgeschlagene Doppelseite eines lateinischen Drucks der 95 Thesen Martin Luthers aus Wittenberg (1522) mit dekorativer Initiale und nummerierten Thesen',
      imageCaption:
        'Lateinischer Druck der 95 Thesen (Melchior Lotter d. J., Wittenberg 1522 — nicht der Erstdruck von 1517).',
      imageAttribution: {
        credit: 'Melchior Lotter d. J. (Wittenberg 1522)',
        license: 'Public domain',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:95Thesen.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Einen späteren lateinischen Wittenberger Druck (1522) von Luthers Disputationsthesen über den Ablass.',
        },
        {
          id: 'b',
          text: 'Das handschriftlich unterzeichnete Originaldokument, das 1517 von der Kirchentür abgenommen wurde.',
        },
        {
          id: 'c',
          text: 'Die deutsche Erstfassung der Verfassung des Augsburger Religionsfriedens von 1555.',
        },
        {
          id: 'd',
          text: 'Eine päpstliche Bulle in italienischer Sprache gegen den Buchdruck.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Die Überschrift „DISPUTATIO DE VIRTUTE INDULGEN.“ und der Textanfang „AMORE ET STUDIO ELUCIDANDAE ueritatis“ kennzeichnen Luthers lateinische Thesen in einem Wittenberger Druck von Melchior Lotter d. J. aus dem Jahr 1522.',
      sourceIds: ['src-ref-luther-brief', 'src-ref-lemo'],
      xpReward: 20,
    },
    {
      id: 'ref-q-7',
      lessonId: 'reformation-1517',
      type: 'cloze_chips',
      prompt: 'Ergänze den Lückentext zu 1517 und 1555.',
      segments: [
        'Gesichert ist Luthers Brief vom 31. Oktober 1517 an Erzbischof ',
        '; der Religionsfrieden von ',
        ' 1555 regelte die Konfession der Reichsstände.',
      ],
      gaps: [
        { id: 'gap-1', correctChipId: 'chip-albrecht' },
        { id: 'gap-2', correctChipId: 'chip-augsburg' },
      ],
      chips: [
        { id: 'chip-albrecht', text: 'Albrecht von Brandenburg' },
        { id: 'chip-augsburg', text: 'Augsburg' },
        { id: 'chip-wien', text: 'Wien' },
        { id: 'chip-julius', text: 'Papst Julius II.' },
        { id: 'chip-westfalen', text: 'Münster' },
      ],
      explanation:
        'Luther adressierte seinen Brief an Erzbischof Albrecht von Brandenburg. 1555 beschloss der Reichstag in Augsburg den Religionsfrieden zwischen Katholiken und Lutheranern.',
      sourceIds: ['src-ref-luther-brief', 'src-ref-lemo'],
      xpReward: 20,
    },
    {
      id: 'ref-q-8',
      lessonId: 'reformation-1517',
      type: 'two_bucket_sort',
      prompt: 'Ordne jede Aussage den gesicherten Belegen oder der umstrittenen Überlieferung zu.',
      buckets: [
        { id: 'belegt', label: 'Sicher belegt' },
        { id: 'umstritten', label: 'Umstritten / später bezeugt' },
      ],
      items: [
        { id: 'ref-s1', text: 'Brief an Albrecht vom 31. Oktober 1517', bucketId: 'belegt' },
        { id: 'ref-s2', text: 'Schnelle Verbreitung über den Buchdruck', bucketId: 'belegt' },
        { id: 'ref-s3', text: 'Augsburger Religionsfrieden von 1555', bucketId: 'belegt' },
        { id: 'ref-s4', text: 'Dramatischer Hammerschlag an die Kirchentür', bucketId: 'umstritten' },
        { id: 'ref-s5', text: 'Wortlaut „Hier stehe ich“ in Worms 1521', bucketId: 'umstritten' },
      ],
      explanation:
        'Brief, Druckwelle und der Friedensschluss von 1555 sind direkt durch Primärquellen gesichert. Hammerschlag-Szene (Melanchthon 1546) und der genaue Schlusssatz in Worms sind quellenkritisch nicht zweifelsfrei belegt.',
      sourceIds: ['src-ref-melanchthon', 'src-ref-bpb', 'src-ref-lemo'],
      xpReward: 20,
    },
    {
      id: 'ref-q-9',
      lessonId: 'reformation-1517',
      type: 'pair_matching',
      prompt: 'Verbinde Ort oder Person mit der passenden Rolle in der Reformationszeit.',
      leftLabel: 'Ort / Person',
      rightLabel: 'Historische Rolle',
      pairs: [
        { id: 'pm-ref-1', left: 'Albrecht von Brandenburg', right: 'Empfänger von Luthers Brief 1517' },
        { id: 'pm-ref-2', left: 'Philipp Melanchthon', right: 'Erster Bericht zum Anschlag (1546)' },
        { id: 'pm-ref-3', left: 'Worms (1521)', right: 'Reichsacht nach verweigertem Widerruf' },
        { id: 'pm-ref-4', left: 'Wartburg', right: 'Schutzort für die Bibelübersetzung' },
      ],
      explanation:
        'Die vier Paare verbinden den Briefempfänger von 1517, die späte Überlieferung durch Melanchthon sowie die Stationen Worms und Wartburg.',
      sourceIds: ['src-ref-luther-brief', 'src-ref-melanchthon', 'src-ref-lemo'],
      xpReward: 25,
    },
  ],
};
