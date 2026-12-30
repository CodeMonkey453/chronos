import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Pompeji und der Ausbruch des Vesuv (79 n. Chr.).
 * Alle Jahresangaben v. Chr. sind negative Ganzzahlen; Jahr 0 existiert nicht.
 */
export const POMPEJI_VESUV_LESSON: Lesson = {
  id: 'pompeji-vesuv',
  civilizationId: 'rom_republik',
  epochId: 'antike',
  themeId: 'rom',
  orderInCivilization: 2,
  title: 'Pompeji und der Vesuv',
  subtitle: 'Verschüttete Stadt, Augenzeugenbericht und die Frage nach dem Datum',
  periodLabel: 'ca. 100 v. Chr. – 79 n. Chr.',
  estimatedMinutes: 7,
  imageSrc: 'images/pompeji-vesuv.webp',
  imageAlt:
    'Blick über das antike Forum von Pompeji mit Säulenreihen und Mauerresten im Vordergrund auf den Vulkankegel des Vesuv im Hintergrund',
  imageAttribution: {
    credit: 'Commonists',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Forum_(Pompeii)_and_the_Vesuvio.jpg',
  },
  historicalFigure: {
    name: 'Plinius der Jüngere',
    role: 'Schriftsteller, Jurist und Augenzeuge in Misenum',
    eraLabel: 'ca. 61–113 n. Chr.',
  },
  sources: [
    {
      id: 'src-pompeji-plinius',
      author: 'Plinius der Jüngere (Gaius Plinius Caecilius Secundus)',
      title: 'Epistulae (Briefe)',
      passage: '6,16 und 6,20 (an Tacitus)',
      yearOrPeriod: 'ca. 106–107 n. Chr.',
      note: 'Einziger ausführlicher Augenzeugenbericht der Eruption; schildert die pinienförmige Aschesäule, das Verhalten in Misenum und den Tod Plinius’ des Älteren.',
    },
    {
      id: 'src-pompeji-parco',
      author: 'Parco Archeologico di Pompei',
      title: 'Dokumentation zur Kohleinschrift in Regio V (Casa con giardino)',
      passage: 'Inschrift „XVI K NOV“ (17. Oktober)',
      yearOrPeriod: 'Oktober 2018',
      note: 'Epigraphischer Fund in einem während der Renovierung befindlichen Haus; wichtigstes Indiz für einen Herbsttermin des Ausbruchs 79 n. Chr.',
    },
    {
      id: 'src-pompeji-mosaik-lit',
      author: 'Archäologisches Nationalmuseum Neapel (MANN)',
      title: 'Sammlungskatalog: Alexandermosaik aus der Casa del Fauno',
      passage: 'Inv. 10020 (ca. 120–100 v. Chr.)',
      yearOrPeriod: 'Dokumentation zur römischen Kopie nach hellenistischer Vorlage',
      note: 'Monumentales Bodenmosaik aus Pompeji; historische Forschung diskutiert, ob die Schlacht bei Issos (333 v. Chr.) oder Gaugamela (331 v. Chr.) dargestellt ist.',
    },
  ],
  briefingCards: [
    {
      id: 'pompeji-card-1',
      audioSrc: 'audio/card-pompeji-card-1.mp3',
      title: 'Eine Stadt im Aufbau — zwischen Beben und Ausbruch',
      yearLabel: '62–79 n. Chr.',
      body: 'Pompeji war keineswegs ein ruhig erstarrtes Museum: Bereits im Jahr 62 n. Chr. hatte ein schweres Erdbeben weite Teile der Handelsstadt am Golf von Neapel beschädigt. Als der Vesuv siebzehn Jahre später ausbrach, befanden sich zahlreiche Wohnhäuser, Tempel und Wasserleitungen noch mitten in der Reparatur. Die Stadt vereinte römische Verwaltung, oskisch-samnitische Traditionen und sichtbaren Reichtum — eindrucksvoll belegt durch Villen wie die Casa del Fauno mit dem um 120–100 v. Chr. verlegten Alexandermosaik.',
      keyTakeaway:
        'Der Ausbruch traf eine lebendige Baustelle des 1. Jahrhunderts — kein vollendetes, makelloses Idealbild römischen Alltags.',
      sourceIds: ['src-pompeji-parco', 'src-pompeji-mosaik-lit'],
    },
    {
      id: 'pompeji-card-2',
      audioSrc: 'audio/card-pompeji-card-2.mp3',
      title: 'Plinius’ Briefe und die „plinianische Eruption“',
      yearLabel: '79 n. Chr. / ca. 106–107 n. Chr.',
      body: 'Rund 25 Jahre nach der Katastrophe bat der Historiker Tacitus den Schriftsteller Plinius den Jüngeren um Informationen zum Tod seines Onkels Plinius des Älteren, des Flottenbefehlshabers in Misenum. In zwei Briefen (Epistulae 6,16 und 6,20) beschreibt Plinius eine gewaltige Rauchsäule, die sich oben wie eine Pinie ausbreitete — nach ihm nennt die Vulkanologie diesen explosiven Eruptionstyp noch heute „plinianisch“. Während Stunden dichten Bimssteinregens Dächer zum Einsturz brachten, töteten schnelle, extrem heiße pyroklastische Ströme die Zurückgebliebenen.',
      keyTakeaway:
        'Die Briefe verbinden literarische Erinnerung mit naturwissenschaftlich präziser Beobachtung einer mehrphasigen Katastrophe.',
      uncertainty: {
        summary: 'Die Briefe entstanden über zwei Jahrzehnte nach den Ereignissen.',
        details:
          'Plinius schrieb sie rückblickend mit deutlicher Stilisierung zugunsten seines Onkels. Zudem berichten sie vor allem aus der Perspektive von Misenum und Stabiae, nicht direkt aus dem verschütteten Zentrum Pompejis.',
        sourceIds: ['src-pompeji-plinius'],
      },
      sourceIds: ['src-pompeji-plinius'],
    },
    {
      id: 'pompeji-card-3',
      audioSrc: 'audio/card-pompeji-card-3.mp3',
      title: '24. August oder Herbst 79 n. Chr.?',
      yearLabel: 'Quellenkritik zum Ausbruchsdatum',
      body: 'Über Jahrhunderte galt der 24. August 79 n. Chr. als gesichertes Untergangsdatum, weil die maßgeblichen mittelalterlichen Handschriften von Plinius’ Brief 6,16 diesen Tag nennen. Archäologische Befunde stellten das jedoch infrage: verkohlte Herbstfrüchte wie Granatäpfel und Walnüsse, wärmere Wollkleidung an Opfern, verschlossene Amphoren der Weinlese sowie Münzdatierungen zu Kaiser Titus. Im Oktober 2018 entdeckten Ausgräber in Regio V eine flüchtige Kohleinschrift mit dem römischen Datum „XVI K NOV“ — dem 17. Oktober.',
      keyTakeaway:
        'Archäologie und Epigraphik korrigieren hier womöglich einen alten Abschreibfehler in der handschriftlichen Überlieferung.',
      uncertainty: {
        summary: 'Das exakte Tagesdatum des Vesuvausbruchs ist weiterhin nicht abschließend bewiesen.',
        details:
          'Da die 2018 gefundene Kohleinschrift keine Jahreszahl trägt, ist theoretisch nicht völlig ausgeschlossen, dass sie aus einem früheren Herbst stammte — auch wenn die Vergänglichkeit von Kohle auf verputzten Wänden klar für den Oktober 79 n. Chr. (häufig diskutiert: 24. Oktober) spricht. In älteren Handschriften finden sich zudem Varianten zwischen August, Oktober und November.',
        sourceIds: ['src-pompeji-plinius', 'src-pompeji-parco'],
      },
      sourceIds: ['src-pompeji-plinius', 'src-pompeji-parco'],
    },
    {
      id: 'pompeji-card-4',
      audioSrc: 'audio/card-pompeji-card-4.mp3',
      title: 'Vom Schatzgraben zur modernen Archäologie',
      yearLabel: 'seit 1748 n. Chr.',
      body: 'Nachdem systematische Grabungen in Pompeji 1748 begonnen hatten, suchte man zunächst vor allem nach kostbaren Statuen, Wandbildern und Mosaiken für fürstliche Sammlungen — viele Funde wurden herausgelöst und etwa ins heutige Archäologische Nationalmuseum nach Neapel gebracht. Erst ab der Mitte des 19. Jahrhunderts setzte sich mit Giuseppe Fiorelli eine dokumentierende Methode durch: Schichten, Häusernummern und die berühmten Gipsausgüsse von Hohlräumen machten den Ablauf des Untergangs greifbarer.',
      keyTakeaway:
        'Auch Ausgrabungsgeschichte beeinflusst, was wir heute vor Ort noch sehen und welche Funde sich in Museen befinden.',
      sourceIds: ['src-pompeji-mosaik-lit', 'src-pompeji-parco'],
    },
  ],
  questions: [
    {
      id: 'pompeji-q-1',
      lessonId: 'pompeji-vesuv',
      type: 'multiple_choice',
      prompt:
        'Warum datiert ein Großteil der heutigen Forschung den Ausbruch des Vesuv eher in den Herbst 79 n. Chr. statt in den traditionell überlieferten August?',
      options: [
        {
          id: 'a',
          text: 'Wegen archäologischer Indizien wie Herbstfrüchten, dichter Kleidung, verschlossenen Weinamphoren und der 2018 gefundenen Kohleinschrift „XVI K NOV“ (17. Oktober).',
        },
        {
          id: 'b',
          text: 'Weil Plinius der Jüngere in seinem Brief ausdrücklich „Weihnachten“ als Ausbruchstag nennt.',
        },
        {
          id: 'c',
          text: 'Weil Pompeji im August wegen der Hitze regelmäßig vollständig verlassen war.',
        },
        {
          id: 'd',
          text: 'Weil das Erdbeben von 62 n. Chr. den Kalender um genau zwei Monate verschoben hatte.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Die überlieferte Angabe „24. August“ steht in mittelalterlichen Abschriften von Plinius’ Brief 6,16. Funde von Granatäpfeln, Nüssen, Wollkleidung, verschlossenen Weinkrügen sowie die Kohleinschrift „XVI K NOV“ (17. Oktober) aus Regio V stützen hingegen klar ein Herbstdatum.',
      uncertainty: {
        summary: 'Kein absolut zweifelsfreier Tagesbeweis.',
        details:
          'Die Kohleinschrift trägt keine Jahreszahl, und ein exakter Tag (etwa der 24. Oktober 79 n. Chr.) lässt sich weiterhin nur indirekt erschließen.',
        sourceIds: ['src-pompeji-plinius', 'src-pompeji-parco'],
      },
      sourceIds: ['src-pompeji-plinius', 'src-pompeji-parco'],
      xpReward: 20,
    },
    {
      id: 'pompeji-q-2',
      lessonId: 'pompeji-vesuv',
      type: 'fact_or_myth',
      prompt: 'Prüfe die folgende Aussage zu den Briefen Plinius’ des Jüngeren:',
      statement:
        'Plinius der Jüngere erlebte den Vesuvausbruch 79 n. Chr. von Misenum aus über den Golf von Neapel hinweg und schrieb seine berühmten Briefe an Tacitus erst rund 25 Jahre später.',
      isFact: true,
      explanation:
        'Richtig. Plinius beobachtete die Eruption als junger Mann von Misenum aus (rund 30 Kilometer westlich des Vesuvs) und verfasste seine beiden Briefe (Epistulae 6,16 und 6,20) erst um 106/107 n. Chr. auf Bitte des Historikers Tacitus.',
      sourceIds: ['src-pompeji-plinius'],
      xpReward: 15,
    },
    {
      id: 'pompeji-q-3',
      lessonId: 'pompeji-vesuv',
      type: 'timeline_order',
      prompt:
        'Bringe diese vier Stationen aus der Geschichte Pompejis in die richtige chronologische Reihenfolge.',
      items: [
        {
          id: 'tl-pomp-ausbruch',
          label: 'Ausbruch des Vesuv und Verschüttung Pompejis',
          year: 79,
          yearLabel: '79 n. Chr.',
        },
        {
          id: 'tl-pomp-grabung',
          label: 'Beginn systematischer Ausgrabungen in Pompeji',
          year: 1748,
          yearLabel: '1748 n. Chr.',
        },
        {
          id: 'tl-pomp-mosaik',
          label: 'Verlegung des Alexandermosaiks in der Casa del Fauno',
          year: -100,
          yearLabel: 'ca. 120–100 v. Chr.',
        },
        {
          id: 'tl-pomp-beben',
          label: 'Schweres Erdbeben im Raum Pompeji',
          year: 62,
          yearLabel: '62 n. Chr.',
        },
      ],
      correctOrderIds: [
        'tl-pomp-mosaik',
        'tl-pomp-beben',
        'tl-pomp-ausbruch',
        'tl-pomp-grabung',
      ],
      explanation:
        'Das Alexandermosaik entstand bereits um 120–100 v. Chr. in der Casa del Fauno. 62 n. Chr. erschütterte ein schweres Erdbeben die Region, 79 n. Chr. folgte der verheerende Vesuvausbruch, und ab 1748 begannen systematische Ausgrabungen.',
      sourceIds: [
        'src-pompeji-mosaik-lit',
        'src-pompeji-plinius',
        'src-pompeji-parco',
      ],
      xpReward: 25,
    },
    {
      id: 'pompeji-q-4',
      lessonId: 'pompeji-vesuv',
      type: 'year_slider',
      prompt:
        'In welchem Jahr zerstörte der Ausbruch des Vesuv die Städte Pompeji, Herculaneum und Stabiae?',
      minYear: 30,
      maxYear: 130,
      correctYear: 79,
      exactTolerance: 2,
      partialTolerance: 15,
      step: 1,
      explanation:
        'Der Ausbruch ereignete sich im Jahr 79 n. Chr. während der kurzen Regierungszeit Kaiser Titus’. Während das Jahr sicher feststeht, bleibt der genaue Monat (August vs. Herbst) Gegenstand der Quellenkritik.',
      uncertainty: {
        summary: 'Jahr gesichert, Tagesdatum diskutiert.',
        details:
          'Mittelalterliche Handschriften von Plinius nennen den 24. August; archäologische Funde und die Kohleinschrift von 2018 legen einen Termin im Oktober nahe.',
        sourceIds: ['src-pompeji-plinius', 'src-pompeji-parco'],
      },
      sourceIds: ['src-pompeji-plinius', 'src-pompeji-parco'],
      xpReward: 25,
    },
    {
      id: 'pompeji-q-5',
      lessonId: 'pompeji-vesuv',
      type: 'cause_effect',
      prompt: 'Ordne jede Ursache ihrer passenden Folge zu.',
      pairs: [
        {
          id: 'ce-pomp-1',
          cause: 'Schweres Erdbeben im Jahr 62 n. Chr.',
          effect: 'Viele Gebäude Pompejis befanden sich 79 n. Chr. noch in Renovierung',
        },
        {
          id: 'ce-pomp-2',
          cause: 'Plinius vergleicht die Eruptionssäule mit dem Stamm und der Krone einer Pinie',
          effect: 'Die Vulkanologie bezeichnet diesen Ausbruchstyp als „plinianisch“',
        },
        {
          id: 'ce-pomp-3',
          cause: 'Entdeckung einer flüchtigen Kohleinschrift „XVI K NOV“ im Jahr 2018',
          effect: 'Deutliche Stärkung der Hypothese eines Herbstausbruchs im Oktober 79 n. Chr.',
        },
        {
          id: 'ce-pomp-4',
          cause: 'Frühe Schatzgrabungen des 18. Jahrhunderts zugunsten fürstlicher Sammlungen',
          effect: 'Bedeutende Kunstwerke wie das Alexandermosaik liegen heute in Neapel',
        },
      ],
      explanation:
        'Die vier Paare verbinden Bauzustand, naturkundliche Begriffsbildung, epigraphische Datierungskritik und Grabungsgeschichte.',
      sourceIds: [
        'src-pompeji-plinius',
        'src-pompeji-parco',
        'src-pompeji-mosaik-lit',
      ],
      xpReward: 30,
    },
    {
      id: 'pompeji-q-6',
      lessonId: 'pompeji-vesuv',
      type: 'image_choice',
      prompt:
        'Dieser Blick geht über das Forum von Pompeji direkt auf den Vesuv. Welcher wissenschaftliche Fachbegriff geht auf Plinius’ Beschreibung des Ausbruchs von 79 n. Chr. zurück?',
      imageSrc: 'images/pompeji-vesuv.webp',
      imageAlt:
        'Säulenreihen und Mauerruinen am Forum von Pompeji mit dem dahinter aufragenden Vulkan Vesuv unter blauem Himmel',
      imageCaption: 'Forum von Pompeji mit Blick auf den Vesuv.',
      imageAttribution: {
        credit: 'Commonists',
        license: 'CC BY-SA 4.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Forum_(Pompeii)_and_the_Vesuvio.jpg',
      },
      options: [
        {
          id: 'a',
          text: '„Plinianische Eruption“ für explosive Vulkanausbrüche mit hoher, schirmförmiger Aschesäule.',
        },
        {
          id: 'b',
          text: '„Forum-Tektonik“ für das Absinken städtischer Pflastersteine.',
        },
        {
          id: 'c',
          text: '„Augustus-Phänomen“ für ruhige, flach ausfließende Lavafelder.',
        },
        {
          id: 'd',
          text: '„Tiber-Effekt“ für Aschenregen über dem Stadtgebiet von Rom.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Weil Plinius der Jüngere (Epistulae 6,16) als Erster eine solche gewaltige, sich oben fächerartig ausbreitende Rauchsäule eindrücklich mit einer Pinie verglich, nennt die moderne Vulkanologie diesen Ausbruchstyp „plinianisch“.',
      sourceIds: ['src-pompeji-plinius'],
      xpReward: 20,
    },
    {
      id: 'pompeji-q-7',
      lessonId: 'pompeji-vesuv',
      type: 'image_choice',
      prompt:
        'Dieses monumentale Bodenmosaik stammt aus der Casa del Fauno in Pompeji (heute im Archäologischen Nationalmuseum Neapel). Welche Szene ist dargestellt — und welche Unsicherheit betont die Forschung?',
      imageSrc: 'images/pompeji-mosaik.webp',
      imageAlt:
        'Museumsaufnahme des monumentalen Alexandermosaiks aus der Casa del Fauno in Pompeji mit großen Fehlstellen links; dargestellt sind Reiter, Streitwagen und zahlreiche Lanzen im Gefecht',
      imageCaption:
        'Alexandermosaik aus der Casa del Fauno in Pompeji (ca. 120–100 v. Chr.), Archäologisches Nationalmuseum Neapel.',
      imageAttribution: {
        credit:
          'Unbekannter antiker Künstler (Archäologisches Nationalmuseum Neapel)',
        license: 'Public domain',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Battle_of_Issus_mosaic_-_Museo_Archeologico_Nazionale_-_Naples_2013-05-16_16-25-06_BW.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Eine Schlacht zwischen Alexander III. von Makedonien und dem Perserkönig Dareios III. — umstritten ist, ob Issos (333 v. Chr.) oder Gaugamela (331 v. Chr.) gemeint ist.',
        },
        {
          id: 'b',
          text: 'Die Seeschlacht von Actium (31 v. Chr.) zwischen Octavian und Marcus Antonius.',
        },
        {
          id: 'c',
          text: 'Caesars Übergang über den Rubikon im Januar 49 v. Chr.',
        },
        {
          id: 'd',
          text: 'Die Evakuierung des Forums von Pompeji während des Ausbruchs 79 n. Chr.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Das um 120–100 v. Chr. aus winzigen Steinwürfeln (Tesserae) gelegte Mosaik geht auf ein verlorenes hellenistisches Gemälde des späten 4. Jahrhunderts v. Chr. zurück und zeigt das direkte Aufeinandertreffen zwischen Alexander III. (links) und Dareios III. auf seinem Streitwagen (rechts).',
      uncertainty: {
        summary: 'Schlachtort und Vorlagenkünstler sind nicht eindeutig überliefert.',
        details:
          'Traditionell wird das Motiv meist als Schlacht bei Issos (333 v. Chr.) gedeutet; andere Forschende plädieren wegen der weiten Ebene und einzelner Details für Gaugamela (331 v. Chr.). Als Maler des verlorenen Originals wird häufig Philoxenos von Eretria genannt, ohne dass dies abschließend gesichert wäre.',
        sourceIds: ['src-pompeji-mosaik-lit'],
      },
      sourceIds: ['src-pompeji-mosaik-lit'],
      xpReward: 20,
    },
    {
      id: 'pompeji-q-8',
      lessonId: 'pompeji-vesuv',
      type: 'quote_detective',
      prompt: 'Wer beschrieb den Ausbruch des Vesuvs von 79 n. Chr. mit diesem Bild?',
      quote:
        'Eine Wolke stieg auf … deren Ähnlichkeit und Gestalt kein anderer Baum besser veranschaulicht als eine Pinie.',
      quoteContext: 'Deutsche Übersetzung nach Epistulae 6,16 (79/100 n. Chr.)',
      options: [
        { id: 'a', text: 'Plinius der Jüngere in einem Brief an Tacitus' },
        { id: 'b', text: 'Gaius Iulius Caesar im Bellum Civile' },
        { id: 'c', text: 'Einhard in seiner Biografie Karls des Großen' },
        { id: 'd', text: 'Giovanni Boccaccio in der Einleitung des Decamerone' },
      ],
      correctOptionId: 'a',
      explanation:
        'Plinius der Jüngere schilderte den Vesuvausbruch im Brief 6,16 für den Historiker Tacitus. Nach dieser präzisen Beschreibung heißt eine vergleichbare Eruptionswolke in der Vulkanologie bis heute „plinianisch“.',
      sourceIds: ['src-pompeji-plinius'],
      xpReward: 20,
    },
    {
      id: 'pompeji-q-9',
      lessonId: 'pompeji-vesuv',
      type: 'odd_one_out',
      prompt: 'Welcher Eintrag passt nicht zum Vesuvausbruch von 79 n. Chr.?',
      categoryHint: 'Zeitraum & Quellenbestand',
      options: [
        { id: 'a', text: 'Plinius-Briefe an Tacitus' },
        { id: 'b', text: 'Verschüttung von Herculaneum' },
        { id: 'c', text: 'Kohleinschrift in Regio V' },
        { id: 'd', text: 'Höhlenmalereien von Lascaux' },
      ],
      oddOptionId: 'd',
      explanation:
        'Die Plinius-Briefe, Herculaneum und die datierte Kohleinschrift in Regio V gehören unmittelbar zum Vesuvausbruch 79 n. Chr. Die Malereien von Lascaux sind rund 15.000 bis 19.000 Jahre älter (Jungpaläolithikum).',
      sourceIds: ['src-pompeji-plinius', 'src-pompeji-parco'],
      xpReward: 20,
    },
  ],
};
