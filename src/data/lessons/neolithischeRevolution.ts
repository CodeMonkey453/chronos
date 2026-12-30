import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Neolithische Revolution und frühe Metallzeit.
 * Alle Jahresangaben v. Chr. sind negative Ganzzahlen; Jahr 0 existiert nicht.
 */
export const NEOLITHISCHE_REVOLUTION_LESSON: Lesson = {
  id: 'neolithische-revolution',
  civilizationId: 'fruehzeit_europa',
  epochId: 'fruehgeschichte',
  themeId: 'aegypten',
  orderInCivilization: 2,
  title: 'Neolithische Revolution',
  subtitle: 'Sesshaftwerdung, Fernkontakte und Monumentalbauten in Europa',
  periodLabel: 'ca. 9500–2400 v. Chr.',
  estimatedMinutes: 7,
  imageSrc: 'images/stonehenge.webp',
  imageAlt:
    'Außenansicht des Steinkreises von Stonehenge auf einer Wiesenfläche unter blauem Himmel mit weißen Wolken; aufrecht stehende Sarsensteine tragen waagerechte Decksteine',
  imageAttribution: {
    credit: 'garethwiscombe',
    license: 'CC BY 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Stonehenge2007_07_30.jpg',
  },
  historicalFigure: {
    name: 'Der Mann aus dem Eis („Ötzi“)',
    role: 'Alpenüberquerer der Kupfersteinzeit',
    eraLabel: 'ca. 3350–3100 v. Chr.',
  },
  sources: [
    {
      id: 'src-neo-childe',
      author: 'V. Gordon Childe',
      title: 'Man Makes Himself',
      passage: 'Kap. 5 („The Neolithic Revolution“)',
      yearOrPeriod: '1936',
      note: 'Prägte den Fachbegriff „Neolithische Revolution“ für den tiefgreifenden, jedoch mehrtausendjährigen Übergang zu Ackerbau und Viehzucht.',
    },
    {
      id: 'src-neo-artioli',
      author: 'Gilberto Artioli, Ivana Angelini, Günther Kaufmann u. a.',
      title:
        "Long-distance connections in the Copper Age: New evidence from the Alpine Iceman's copper axe",
      passage: 'PLOS ONE 12(7): e0179263',
      yearOrPeriod: '2017',
      note: 'Blei-Isotopen-Analyse der Kupferklinge von Ötzis Beil; belegt die Herkunft des Erzes aus der südlichen Toskana.',
    },
    {
      id: 'src-neo-pearson',
      author: 'Mike Parker Pearson',
      title: 'Stonehenge: Exploring the Greatest Stone Age Mystery',
      passage: 'Ergebnisse des Stonehenge Riverside Project (2003–2009)',
      yearOrPeriod: '2012',
      note: 'Radiokarbon-Chronologie der Bauphasen, Bestattungsnachweise und Einbettung in die umliegende Siedlungslandschaft um Durrington Walls.',
    },
  ],
  briefingCards: [
    {
      id: 'neo-card-1',
      audioSrc: 'audio/card-neo-card-1.mp3',
      title: 'Vom Jagen und Sammeln zum Ackerbau',
      yearLabel: 'ca. 9500–5500 v. Chr.',
      body: 'Ab etwa 9500 v. Chr. begannen Gemeinschaften im sogenannten Fruchtbaren Halbmond (Vorderasien), Wildgetreide gezielt zu kultivieren sowie Schafe, Ziegen, Rinder und Schweine zu domestizieren. Der Archäologe V. Gordon Childe nannte diesen Umbruch 1936 die „Neolithische Revolution“. Nach Mitteleuropa gelangten Ackerbau, Keramik und dauerhafte Langhäuser ab etwa 5500 v. Chr. vor allem über einwandernde Gruppen der Linearbandkeramik — ein Prozess, der sich insgesamt über Jahrtausende erstreckte.',
      keyTakeaway:
        '„Revolution“ beschreibt die Tragweite des Wandels, nicht ein plötzliches Ereignis: Sesshaftwerdung war ein langwieriger, regional sehr unterschiedlicher Prozess.',
      uncertainty: {
        summary: 'Einzeldaten der frühen Domestikation sind Näherungswerte.',
        details:
          'Wann Wildformen schrittweise in domestizierte Pflanzen und Tiere übergingen, lässt sich archäologisch nicht auf ein einzelnes Jahrhundert festlegen; in mehreren Weltregionen (etwa Ostasien und Amerika) entstanden Ackerbau und Sesshaftigkeit unabhängig voneinander.',
        sourceIds: ['src-neo-childe'],
      },
      sourceIds: ['src-neo-childe'],
    },
    {
      id: 'neo-card-2',
      audioSrc: 'audio/card-neo-card-2.mp3',
      title: 'Preis des Fortschritts: Vorräte, Arbeit und Krankheit',
      yearLabel: 'ca. 7000–3500 v. Chr.',
      body: 'Dauerhafte Dörfer ermöglichten größere Bevölkerungsdichten, Vorratshaltung und spezialisiertes Handwerk. Zugleich zeigen Skelettfunde klare Schattenseiten: einseitigere Getreidekost führte häufiger zu Karies und Mangelerscheinungen, engeres Zusammenleben mit Nutztieren begünstigte Infektionskrankheiten, und körperliche Abnutzung durch Feldarbeit nahm zu. Erst über Generationen hinweg verschoben feste Siedlungen das Macht- und Besitzgefüge hin zu dauerhaftem Eigentum an Land und Vieh.',
      keyTakeaway:
        'Der Übergang zur Landwirtschaft bedeutete nicht automatisch ein besseres Leben für jeden Einzelnen — wohl aber ein drastisch höheres Bevölkerungswachstum.',
      sourceIds: ['src-neo-childe'],
    },
    {
      id: 'neo-card-3',
      audioSrc: 'audio/card-neo-card-3.mp3',
      title: 'Kupfersteinzeit im Spiegel des Mannes aus dem Eis',
      yearLabel: 'ca. 3350–3100 v. Chr.',
      body: 'Am 19. September 1991 entdeckten Wanderer in den Ötztaler Alpen auf über 3.200 Metern Höhe eine hervorragend erhaltene Gletschermumie aus der Kupfersteinzeit („Ötzi“). Neben Kleidung aus Fell, Gras und Bast führte er Pfeil und Bogen sowie ein Beil mit fast reiner Kupferklinge mit sich. Die 2017 veröffentlichte Blei-Isotopen-Analyse von Gilberto Artioli und Kollegen zeigte: Das Erz für die Klinge stammte nicht aus den nahen Alpen, sondern aus der südlichen Toskana — hunderte Kilometer entfernt.',
      keyTakeaway:
        'Selbst im Hochgebirge des 4. Jahrtausends v. Chr. belegt Ötzis Ausrüstung weitgespannte Tausch- und Handelsnetze für Rohstoffe.',
      uncertainty: {
        summary: 'Die genauen Umstände von Ötzis Tod bleiben teilweise spekulativ.',
        details:
          'Eine Pfeilspitze in der Schulter und weitere Verletzungen weisen eindeutig auf ein gewaltsames Ende hin. Ob ein Überfall, ein persönlicher Konflikt oder ein Hinterhalt vorlag, lässt sich aus den Befunden jedoch nicht sicher rekonstruieren.',
        sourceIds: ['src-neo-artioli'],
      },
      sourceIds: ['src-neo-artioli'],
    },
    {
      id: 'neo-card-4',
      audioSrc: 'audio/card-neo-card-4.mp3',
      title: 'Stonehenge: Denkmal einer vernetzten Gesellschaft',
      yearLabel: 'ca. 3000–1600 v. Chr.',
      body: 'Stonehenge im südenglischen Wiltshire entstand nicht in einem Zug, sondern über mehr als ein Jahrtausend in mehreren Umbauten. Auf den frühen Kreisgraben (um 3000 v. Chr.) folgte die Aufstellung kleinerer „Bluestones“ aus dem Westen von Wales. In der eindrucksvollsten Hauptphase (ca. 2600–2400 v. Chr.) richteten Arbeitsgruppen bis zu 25–30 Tonnen schwere Sarsensteine zu den charakteristischen Trilithen auf — exakt ausgerichtet auf die Achsen der Sommer- und Wintersonnenwende.',
      keyTakeaway:
        'Der Bau von Stonehenge erforderte über Generationen hinweg gemeinsame Planung, Logistik und Fernkontakte — lange bevor es in Nordwesteuropa Schrift gab.',
      uncertainty: {
        summary: 'Über die exakte religiöse Funktion der Anlage besteht kein abschließender Konsens.',
        details:
          'Grabungen des Stonehenge Riverside Project unter Mike Parker Pearson belegen Brandbestattungen und deuten auf ein Ahnen- und Totenheiligtum in Verbindung mit dem nahen Siedlungsplatz Durrington Walls hin. Frühere Deutungen als „Druidentempel“ stammen hingegen erst aus der Neuzeit und sind zeitlich falsch (keltische Druiden sind erst rund 2.000 Jahre später bezeugt).',
        sourceIds: ['src-neo-pearson'],
      },
      sourceIds: ['src-neo-pearson'],
    },
  ],
  questions: [
    {
      id: 'neo-q-1',
      lessonId: 'neolithische-revolution',
      type: 'multiple_choice',
      prompt:
        'Was wies die 2017 veröffentlichte Blei-Isotopen-Analyse der Kupferklinge von Ötzis Beil nach?',
      options: [
        {
          id: 'a',
          text: 'Das Kupfererz stammte aus der südlichen Toskana und belegt damit überraschend weite Fernkontakte.',
        },
        {
          id: 'b',
          text: 'Die Klinge wurde aus reinem Zinn und Eisen in Nordafrika geschmiedet.',
        },
        {
          id: 'c',
          text: 'Das Metall stammt zweifelsfrei aus einem Steinbruch direkt am Fundort im Ötztal.',
        },
        {
          id: 'd',
          text: 'Die Klinge ist eine neuzeitliche Beigabe des 19. Jahrhunderts.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Artioli u. a. (2017) zeigten anhand der Blei-Isotopen-Signatur, dass das Erz aus den Colline Metallifere in der südlichen Toskana kam — ein deutlicher Beleg dafür, dass die Alpen schon um 3350–3100 v. Chr. keine undurchdringliche Barriere für Rohstofftausch bildeten.',
      sourceIds: ['src-neo-artioli'],
      xpReward: 20,
    },
    {
      id: 'neo-q-2',
      lessonId: 'neolithische-revolution',
      type: 'fact_or_myth',
      prompt: 'Prüfe die folgende Aussage zu Stonehenge:',
      statement:
        'Stonehenge wurde ursprünglich von keltischen Druiden in einer einzigen Bauphase errichtet.',
      isFact: false,
      explanation:
        'Beides trifft nicht zu: Stonehenge entstand in mehreren Phasen über mehr als tausend Jahre (ab ca. 3000 v. Chr., die großen Sarsen-Trilithen um 2600–2400 v. Chr.). Keltische Druiden sind historisch erst über zwei Jahrtausende später bezeugt.',
      sourceIds: ['src-neo-pearson'],
      xpReward: 15,
    },
    {
      id: 'neo-q-3',
      lessonId: 'neolithische-revolution',
      type: 'timeline_order',
      prompt:
        'Bringe diese vier Stationen vom frühen Ackerbau bis zu den Megalithbauten in die richtige chronologische Reihenfolge.',
      items: [
        {
          id: 'tl-neo-oetzi',
          label: 'Lebenszeit des Mannes aus dem Eis („Ötzi“)',
          year: -3200,
          yearLabel: 'ca. 3350–3100 v. Chr.',
        },
        {
          id: 'tl-neo-lbk',
          label: 'Ausbreitung der Linearbandkeramik in Mitteleuropa',
          year: -5500,
          yearLabel: 'ca. 5500 v. Chr.',
        },
        {
          id: 'tl-neo-stonehenge',
          label: 'Große Sarsen-Trilithen von Stonehenge',
          year: -2500,
          yearLabel: 'ca. 2600–2400 v. Chr.',
        },
        {
          id: 'tl-neo-levant',
          label: 'Frühe Ackerbaudörfer im Fruchtbaren Halbmond',
          year: -8500,
          yearLabel: 'ca. 9500–8000 v. Chr.',
        },
      ],
      correctOrderIds: [
        'tl-neo-levant',
        'tl-neo-lbk',
        'tl-neo-oetzi',
        'tl-neo-stonehenge',
      ],
      explanation:
        'Früher Ackerbau begann in Vorderasien (ab ca. 9500 v. Chr.) und erreichte Mitteleuropa mit der Linearbandkeramik um 5500 v. Chr. Ötzi lebte in der Kupfersteinzeit (ca. 3350–3100 v. Chr.), und die großen Trilithen von Stonehenge folgten um 2600–2400 v. Chr.',
      uncertainty: {
        summary: 'Alle vier Marken bezeichnen mehrjährige bis mehrhundertjährige Phasen.',
        details:
          'Die Zahlen dienen der relativen Einordnung innerhalb der Vorgeschichte und stehen stellvertretend für die jeweiligen archäologischen Zeitfenster.',
        sourceIds: ['src-neo-childe', 'src-neo-artioli', 'src-neo-pearson'],
      },
      sourceIds: ['src-neo-childe', 'src-neo-artioli', 'src-neo-pearson'],
      xpReward: 25,
    },
    {
      id: 'neo-q-4',
      lessonId: 'neolithische-revolution',
      type: 'year_slider',
      prompt:
        'Um welches Jahr v. Chr. wurden in der Hauptbauphase die großen Sarsen-Trilithen von Stonehenge errichtet (Spanne ca. 2600–2400 v. Chr.)?',
      minYear: -3200,
      maxYear: -1800,
      correctYear: -2500,
      exactTolerance: 100,
      partialTolerance: 250,
      step: 1,
      explanation:
        'Radiokarbondaten des Stonehenge Riverside Project verorten die Errichtung der massiven Sarsensteine in die Mitte des 3. Jahrtausends v. Chr. (ca. 2600–2400 v. Chr.) — grob gleichzeitig mit den großen Pyramiden von Gizeh.',
      uncertainty: {
        summary: 'Bauzeitraum über etwa zwei Jahrhunderte.',
        details:
          'Die Anlage als Ganzes wurde bereits um 3000 v. Chr. begonnen und noch bis ca. 1600 v. Chr. umgebaut; das Jahr 2500 v. Chr. markiert den Mittelpunkt der großen Sarsen-Bauphase.',
        sourceIds: ['src-neo-pearson'],
      },
      sourceIds: ['src-neo-pearson'],
      xpReward: 25,
    },
    {
      id: 'neo-q-5',
      lessonId: 'neolithische-revolution',
      type: 'cause_effect',
      prompt: 'Ordne jede Ursache ihrer passenden Folge zu.',
      pairs: [
        {
          id: 'ce-neo-1',
          cause: 'Dauerhafte Ansiedlung in Dörfern und enger Kontakt zu Nutztieren',
          effect: 'Schnelleres Bevölkerungswachstum, zugleich aber häufiger Infektionskrankheiten',
        },
        {
          id: 'ce-neo-2',
          cause: 'Einseitigere Ernährung mit hohem Getreideanteil',
          effect: 'Zunahme von Karies und Mangelerscheinungen in neolithischen Skelettfunden',
        },
        {
          id: 'ce-neo-3',
          cause: 'Überregionaler Tausch von Metallrohstoffen im 4. Jahrtausend v. Chr.',
          effect: 'Kupfer aus der südlichen Toskana gelangt bis in die Ötztaler Alpen',
        },
        {
          id: 'ce-neo-4',
          cause: 'Ausrichtung der Sarsensteine auf Sommer- und Wintersonnenwende',
          effect: 'Stark strukturierte rituelle Landschaft mit zyklischem Kalenderbezug',
        },
      ],
      explanation:
        'Die vier Paare fassen gesundheitliche, gesellschaftliche, wirtschaftliche und rituelle Folgen des Übergangs zur bäuerlichen und frühen metallzeitlichen Welt zusammen.',
      sourceIds: ['src-neo-childe', 'src-neo-artioli', 'src-neo-pearson'],
      xpReward: 30,
    },
    {
      id: 'neo-q-6',
      lessonId: 'neolithische-revolution',
      type: 'image_choice',
      prompt:
        'Diese Aufnahme zeigt eine Museums-Rekonstruktion des Mannes aus dem Eis („Ötzi“) im Musée de Préhistoire in Quinson. Welche historische Einordnung trifft auf den Originalfund von 1991 zu?',
      imageSrc: 'images/oetzi-kupferbeil.webp',
      imageAlt:
        'Museums-Rekonstruktion des mumifizierten Oberkörpers und Kopfes von Ötzi (dem Mann aus dem Eis) im Musée de Préhistoire in Quinson',
      imageCaption:
        'Museums-Rekonstruktion des Mannes aus dem Eis (Ötzi) im Musée de Préhistoire in Quinson — nicht die Originalmumie in Bozen und keine Nahaufnahme des Beils.',
      imageAttribution: {
        credit: '120 (Wikimedia Commons)',
        license: 'CC BY-SA 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Otzi-Quinson.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Er lebte in der Kupfersteinzeit (ca. 3350–3100 v. Chr.) und trug ein Beil mit toskanischem Kupfer bei sich.',
        },
        {
          id: 'b',
          text: 'Er war ein römischer Legionär, der beim Alpenfeldzug um 15 v. Chr. verunglückte.',
        },
        {
          id: 'c',
          text: 'Er stammt aus dem Jungpaläolithikum vor rund 25.000 Jahren.',
        },
        {
          id: 'd',
          text: 'Er gehörte einer frühmittelalterlichen Handelskarawane des 8. Jahrhunderts n. Chr. an.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Das abgebildete Modell im Museum in Quinson veranschaulicht den Gletscherfund von 1991 (das Original liegt im Südtiroler Archäologiemuseum in Bozen). Radiokarbondaten verorten den Mann aus dem Eis in die Kupfersteinzeit um 3350–3100 v. Chr.; sein Kupferbeil dokumentiert weiträumigen Rohstoffaustausch.',
      sourceIds: ['src-neo-artioli'],
      xpReward: 20,
    },
    {
      id: 'neo-q-7',
      lessonId: 'neolithische-revolution',
      type: 'image_choice',
      prompt:
        'Auf welche astronomischen Ereignisse ist die Hauptachse dieses hier gezeigten Steinkreises von Stonehenge ausgerichtet?',
      imageSrc: 'images/stonehenge.webp',
      imageAlt:
        'Außenansicht des Steinkreises von Stonehenge mit senkrechten Sarsensteinen und querliegenden Decksteinen auf grüner Wiese',
      imageCaption:
        'Sarsen-Steinkreis von Stonehenge in Wiltshire (Südengland), Aufnahme aus dem Jahr 2007.',
      imageAttribution: {
        credit: 'garethwiscombe',
        license: 'CC BY 2.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Stonehenge2007_07_30.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Auf den Sonnenaufgang zur Sommersonnenwende und den Sonnenuntergang zur Wintersonnenwende.',
        },
        {
          id: 'b',
          text: 'Auf die genaue geografische Lage von Rom und Athen.',
        },
        {
          id: 'c',
          text: 'Ausschließlich auf den Lauf des Kometen Halley.',
        },
        {
          id: 'd',
          text: 'Auf die Flutzeiten des Nils zur Aussaat.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Die Achse der Anlage verbindet den Sonnenaufgang zur Sommersonnenwende im Nordosten mit dem Sonnenuntergang zur Wintersonnenwende im Südwesten. Laut Mike Parker Pearson dürfte besonders die Wintersonnenwende für gemeinsame Feste und Rituale zentral gewesen sein.',
      uncertainty: {
        summary: 'Einzelne astronomische Weiterungen (etwa Finsternis-Rechner) sind stark umstritten.',
        details:
          'Während die Ausrichtung auf die Sonnenwenden archäologisch gut gesichert ist, gelten komplexe Deutungen als universeller „Steinzeit-Computer“ in der Forschung heute als überinterpretiert.',
        sourceIds: ['src-neo-pearson'],
      },
      sourceIds: ['src-neo-pearson'],
      xpReward: 20,
    },
    {
      id: 'neo-q-8',
      lessonId: 'neolithische-revolution',
      type: 'cloze_chips',
      prompt: 'Vervollständige die Aussage zur Kupfersteinzeit im Alpenraum.',
      segments: [
        'Chemische Analysen zeigten, dass das Kupfererz in Ötzis Beil aus der südlichen ',
        ' stammte — ein Hinweis auf weitreichenden ',
        ' schon im 4. Jahrtausend v. Chr.',
      ],
      gaps: [
        { id: 'gap-1', correctChipId: 'chip-toskana' },
        { id: 'gap-2', correctChipId: 'chip-tausch' },
      ],
      chips: [
        { id: 'chip-toskana', text: 'Toskana' },
        { id: 'chip-tausch', text: 'Fernhandel' },
        { id: 'chip-kreta', text: 'Kreta' },
        { id: 'chip-bronze', text: 'Bronzeguss' },
        { id: 'chip-normandie', text: 'Normandie' },
      ],
      explanation:
        'Bleiisotopen-Analysen (Artioli u. a.) ordnen das Kupfer von Ötzis Beilklinge Erzlagerstätten in der südlichen Toskana zu. Es belegt überregionale Austausch- und Kontaktnetze lange vor dem Bau römischer Straßen.',
      sourceIds: ['src-neo-artioli'],
      xpReward: 20,
    },
    {
      id: 'neo-q-9',
      lessonId: 'neolithische-revolution',
      type: 'two_bucket_sort',
      prompt: 'Ordne jedes Merkmal der passenden Lebensweise zu.',
      buckets: [
        { id: 'jaeger', label: 'Jäger & Sammler' },
        { id: 'bauern', label: 'Neolithische Bauern' },
      ],
      items: [
        { id: 'nb-1', text: 'Mobile Kleingruppen', bucketId: 'jaeger' },
        { id: 'nb-2', text: 'Nutzung wilder Pflanzen und Tiere', bucketId: 'jaeger' },
        { id: 'nb-3', text: 'Dauerhafte Siedlungen mit Vorräten', bucketId: 'bauern' },
        { id: 'nb-4', text: 'Höhere Karies- und Infektionsrate', bucketId: 'bauern' },
        { id: 'nb-5', text: 'Enges Zusammenleben mit Nutztieren', bucketId: 'bauern' },
      ],
      explanation:
        'Mit dem Übergang zu Ackerbau und Viehzucht entstanden feste Dörfer und Vorratshaltung. Zugleich nahmen getreidebedingte Zahnschäden und durch Tiere übertragene Krankheiten spürbar zu.',
      sourceIds: ['src-neo-childe'],
      xpReward: 20,
    },
  ],
};
