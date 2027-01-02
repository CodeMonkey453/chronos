import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Venedig — Lagune, Markusdom und Seemacht (ca. 800–1500).
 * Bewusst ohne audioSrc (nutzt Web-Speech-Fallback de-DE). Kein Jahr 0.
 */
export const ITALIEN_VENEDIG_MARKUSDOM_LESSON: Lesson = {
  id: 'italien-venedig-markusdom',
  civilizationId: 'republik_venedig',
  epochId: 'mittelalter',
  themeId: 'mittelalter',
  orderInCivilization: 1,
  title: 'Venedig: Lagune, Markusdom & Seemacht',
  subtitle: 'Pfahlbauten im Schlick, Goldmosaiken aus Byzanz und der Handel mit der Levante',
  periodLabel: 'ca. 800–1500',
  estimatedMinutes: 8,
  imageSrc: 'images/venedig-dogenpalast.webp',
  imageAlt:
    'Blick über die Lagune von Venedig auf den Dogenpalast und den Campanile di San Marco',
  imageAttribution: {
    credit: 'Elena.griguol / Wikimedia Commons',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Venice_-_Palazzo_Ducale.jpg',
  },
  countries: ['italien'],
  themes: ['geschichte', 'kunstgeschichte', 'kirchen_religion', 'sehenswuerdigkeiten'],
  historicalFigure: {
    name: 'Enrico Dandolo',
    role: 'Doge von Venedig (1192–1205)',
    eraLabel: 'ca. 1107–1205',
  },
  sources: [
    {
      id: 'src-venedig-basilica',
      author: 'Procuratoria di San Marco',
      title: 'Basilica di San Marco: Baugeschichte, Mosaiken und Quadriga',
      passage: 'Neubau ab 1063 nach dem Vorbild der Apostelkirche in Konstantinopel; Pferde von 1204',
      yearOrPeriod: 'aktuelle Domdokumentation',
    },
    {
      id: 'src-venedig-palazzo',
      author: 'Fondazione Musei Civici di Venezia',
      title: 'Palazzo Ducale — Sitz des Dogen und der Republik',
      passage: 'Baugeschichte vom 9. Jahrhundert bis zur gotischen Erweiterung im 14./15. Jh.',
      yearOrPeriod: 'aktuelle Museumsdokumentation',
    },
    {
      id: 'src-venedig-madden',
      author: 'Thomas F. Madden / Encyclopaedia Britannica',
      title: 'Republic of Venice & Fourth Crusade (1204)',
      passage: 'Chronologie von Handel, Arsenal und Umleitung des Vierten Kreuzzugs',
      yearOrPeriod: 'Standardreferenz',
    },
  ],
  briefingCards: [
    {
      id: 'venedig-card-1',
      title: 'Wie eine Großstadt auf Schlammbänken entstand',
      yearLabel: '6.–9. Jh.',
      body: 'Spätere Chroniken erzählten, Venedig sei 421 n. Chr. an einem einzigen Tag von Flüchtlingen gegründet worden. Archäologie zeigt ein langsameres Bild: Fischer- und Salzsiedlungen wuchsen über Jahrhunderte. Auf dicht gerammten Erlen-, Eichen- und Lärchenpfählen unter dem sauerstoffarmen Wasserspiegel versteinerten die Fundamente statt zu verfaulen.',
      keyTakeaway:
        'Venedig wuchs nicht an einem Stichtag — das sauerstoffarme Lagunenwasser konservierte die Holzpfähle über Jahrhunderte.',
      uncertainty: {
        summary: 'Das Gründungsdatum 25. März 421 ist eine spätere Legende.',
        details:
          'Schriftliche Quellen belegen den sagenhaften Stichtag erst aus dem Hochmittelalter; archäologisch ist eine schrittweise Besiedlung nachweisbar.',
        sourceIds: ['src-venedig-madden'],
      },
      sourceIds: ['src-venedig-madden'],
    },
    {
      id: 'venedig-card-2',
      title: 'Der Markusdom: Gold zwischen Ost und West',
      yearLabel: '828 / ab 1063',
      body: '828 sollen venezianische Kaufleute die Gebeine des Evangelisten Markus aus Alexandria nach Venedig geschmuggelt haben — die Stadt bekam einen mächtigen Schutzpatron samt geflügeltem Löwen. Der heutige Bau (ab 1063) spiegelt mit fünf Kuppeln und Goldmosaiken bewusst das oströmische Konstantinopel wider.',
      keyTakeaway:
        'San Marco war kein gewöhnlicher Bischofsdom, sondern zunächst die glanzvolle Palastkapelle des Dogen.',
      sourceIds: ['src-venedig-basilica'],
    },
    {
      id: 'venedig-card-3',
      title: '1204 und die bronzenen Pferde',
      yearLabel: '1204',
      body: 'Der Vierte Kreuzzug sollte eigentlich Ägypten ansteuern. Wegen unbezahlter Flottenschulden lenkte der erblindete Doge Enrico Dandolo die Kreuzfahrer zunächst gegen Zara und dann nach Konstantinopel. Nach der Plünderung 1204 brachte Venedig kostbare Schätze heim — darunter die vier vergoldeten antiken Bronzepferde für die Fassade von San Marco.',
      keyTakeaway:
        'Venedigs Kunstschätze erzählen oft direkt von Handelsmacht, Diplomatie und gewaltsamer Beute.',
      uncertainty: {
        summary: 'Genauer Entstehungsort und Datierung der Bronzepferde sind strittig.',
        details:
          'Die Forschung diskutiert römische oder spätantike Werkstätten zwischen dem 2. und 4. Jahrhundert n. Chr. sowie Herkunft aus dem Hippodrom von Konstantinopel.',
        sourceIds: ['src-venedig-basilica'],
      },
      sourceIds: ['src-venedig-basilica', 'src-venedig-madden'],
    },
    {
      id: 'venedig-card-4',
      title: 'Dogenpalast, Rat und Arsenal',
      yearLabel: '14.–15. Jh.',
      body: 'Die Republik („La Serenissima“) wurde nicht von einem erblichen König geführt, sondern von einem gewählten Dogen, der streng von Räten der Kaufmannsaristokratie kontrolliert wurde. Im staatlichen Arsenal entstanden Galeeren bereits in früher Serienarbeit — der Grundstein für Venedigs Handel mit Gewürzen, Seide und Glas.',
      keyTakeaway:
        'Die auffallend offene gotische Fassade des Dogenpalasts symbolisierte eine Stadt, die keine Burgmauern brauchte — ihre Mauer war die Lagune.',
      sourceIds: ['src-venedig-palazzo', 'src-venedig-madden'],
    },
  ],
  questions: [
    {
      id: 'venedig-q-1',
      lessonId: 'italien-venedig-markusdom',
      type: 'fact_or_myth',
      xpReward: 15,
      prompt: 'Fakt oder Mythos?',
      statement:
        'Die vier vergoldeten Bronzepferde am Markusdom gelangten nach der Plünderung Konstantinopels 1204 nach Venedig.',
      isFact: true,
      explanation:
        'Fakt: Nach der Einnahme Konstantinopels im Vierten Kreuzzug wurden die antiken Pferde nach Venedig verschifft. Heute stehen im Außenbereich Nachbildungen; die Originale sind im Museum des Doms geschützt.',
      sourceIds: ['src-venedig-basilica'],
    },
    {
      id: 'venedig-q-2',
      lessonId: 'italien-venedig-markusdom',
      type: 'image_choice',
      xpReward: 20,
      imageSrc: 'images/venedig-san-marco.webp',
      imageAlt:
        'Spitze der Fassade des Markusdoms in Venedig mit goldenem geflügeltem Löwen vor blauem Sternenhimmel und Statue des Evangelisten Markus',
      imageCaption: 'Giebel und Markuslöwe an der Basilica di San Marco',
      imageAttribution: {
        credit: 'Petar Milosevic / Wikimedia Commons',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:San_Marco_cathedral_in_Venice.JPG',
      },
      prompt: 'Wofür steht der goldene geflügelte Löwe mit Buch unter der Statue auf diesem Foto?',
      options: [
        { id: 'a', text: 'Er ist das Symbol des Evangelisten Markus und Wahrzeichen der Republik Venedig' },
        { id: 'b', text: 'Er erinnert an die Gründung Roms durch Romulus und Remus' },
        { id: 'c', text: 'Er war das Hauswappen der Medici in Florenz' },
        { id: 'd', text: 'Er stellt einen babylonischen Stadtgott dar' },
      ],
      correctOptionId: 'a',
      explanation:
        'Der geflügelte Markuslöwe verweist auf den Schutzpatron Venedigs (Evangelist Markus) und prägte über Jahrhunderte Flaggen, Münzen und Festungen der Seerepublik.',
      sourceIds: ['src-venedig-basilica'],
    },
    {
      id: 'venedig-q-3',
      lessonId: 'italien-venedig-markusdom',
      type: 'multiple_choice',
      xpReward: 15,
      prompt: 'Warum verfaulen die Millionen Holzpfähle unter Venedigs Palästen nicht einfach weg?',
      options: [
        { id: 'a', text: 'Weil sie jedes Jahr durch trockene Betonpfeiler ersetzt werden' },
        { id: 'b', text: 'Weil der sauerstoffarme Schlick Holz zersetzende Pilze fernhält' },
        { id: 'c', text: 'Weil in der Lagune ausschließlich Tropenholz aus Amerika wuchs' },
        { id: 'd', text: 'Weil das Wasser der Lagune regelmäßig abgepumpt wird' },
      ],
      correctOptionId: 'b',
      explanation:
        'Unter Wasser und dicht im Schlick eingeschlossen fehlt der Sauerstoff für Fäulnispilze; Mineralien härten das Holz im Lauf der Jahrhunderte zusätzlich.',
      sourceIds: ['src-venedig-madden'],
    },
    {
      id: 'venedig-q-4',
      lessonId: 'italien-venedig-markusdom',
      type: 'image_choice',
      xpReward: 20,
      imageSrc: 'images/venedig-markusdom-pferde.webp',
      imageAlt:
        'Vier antike vergoldete Bronzepferde im abgedunkelten Museum der Basilica di San Marco in Venedig',
      imageCaption: 'Die erhaltenen Originale im Museo di San Marco',
      imageAttribution: {
        credit: 'Tteske / Morn / Wikimedia Commons',
        license: 'Public domain',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Horses_of_Basilica_San_Marco_bright.jpg',
      },
      prompt: 'Welche Aussage zur Herkunft dieser berühmten Quadriga ist wissenschaftlich redlich?',
      options: [
        { id: 'a', text: 'Sie wurden 1861 von Garibaldi gegossen' },
        { id: 'b', text: 'Sie stammen eindeutig aus der Werkstatt Leonardo da Vincis' },
        { id: 'c', text: 'Sie kamen 1204 aus Konstantinopel; genaue Datierung und Werkstatt bleiben aber strittig' },
        { id: 'd', text: 'Sie bestehen aus bemaltem Holz der Laguneninseln' },
      ],
      correctOptionId: 'c',
      explanation:
        'Die Überführung 1204 ist belegt, doch zwischen dem 2. und 4. Jahrhundert n. Chr. diskutiert die Forschung mehrere antike Datierungen und Werkstätten.',
      uncertainty: {
        summary: 'Datierung (2.–4. Jh. n. Chr.) und exakte antike Werkstatt bleiben umstritten.',
      },
      sourceIds: ['src-venedig-basilica'],
    },
    {
      id: 'venedig-q-5',
      lessonId: 'italien-venedig-markusdom',
      type: 'year_slider',
      xpReward: 20,
      prompt: 'In welchem Jahr wurde Konstantinopel im Vierten Kreuzzug unter venezianischer Beteiligung geplündert?',
      minYear: 1050,
      maxYear: 1350,
      correctYear: 1204,
      exactTolerance: 3,
      partialTolerance: 18,
      step: 1,
      explanation:
        'Im April 1204 eroberten Kreuzfahrer und Venezianer Konstantinopel; zahlreiche Reliquien, Säulen und Kunstwerke kamen in die Lagune.',
      sourceIds: ['src-venedig-madden'],
    },
    {
      id: 'venedig-q-6',
      lessonId: 'italien-venedig-markusdom',
      type: 'cloze_chips',
      xpReward: 15,
      prompt: 'Ergänze den Überblick zur Republik Venedig.',
      segments: [
        'Staatsoberhaupt der Adelsrepublik war der gewählte ',
        ', während die Staatswerft ',
        ' Galeeren in Serie baute.',
      ],
      gaps: [
        { id: 'g1', correctChipId: 'doge' },
        { id: 'g2', correctChipId: 'arsenal' },
      ],
      chips: [
        { id: 'doge', text: 'Doge' },
        { id: 'arsenal', text: 'Arsenal' },
        { id: 'konsul', text: 'Konsul' },
        { id: 'papst', text: 'Papst' },
        { id: 'forum', text: 'Forum' },
      ],
      explanation:
        'Der Doge amtierte auf Lebenszeit unter strenger Kontrolle aristokratischer Räte; das Arsenal sicherte Venedigs maritime Schlagkraft.',
      sourceIds: ['src-venedig-palazzo', 'src-venedig-madden'],
    },
    {
      id: 'venedig-q-7',
      lessonId: 'italien-venedig-markusdom',
      type: 'pair_matching',
      xpReward: 20,
      prompt: 'Ordne die Begriffe rund um Venedig ihrer Bedeutung zu.',
      leftLabel: 'Begriff',
      rightLabel: 'Funktion',
      pairs: [
        { id: 'p1', left: 'Palazzo Ducale', right: 'Sitz des Dogen und der Räte' },
        { id: 'p2', left: 'San Marco', right: 'Palastkapelle mit Goldmosaiken' },
        { id: 'p3', left: 'Arsenal', right: 'Staatliche Schiffswerft' },
        { id: 'p4', left: 'Markuslöwe', right: 'Wappenzeichen der Republik' },
      ],
      explanation:
        'Politik (Dogenpalast), Repräsentation (San Marco), Wirtschaft/Flotte (Arsenal) und Symbolik (Markuslöwe) griffen eng ineinander.',
      sourceIds: ['src-venedig-palazzo', 'src-venedig-basilica'],
    },
    {
      id: 'venedig-q-8',
      lessonId: 'italien-venedig-markusdom',
      type: 'two_bucket_sort',
      xpReward: 15,
      prompt: 'Sortiere nach späterer Legende vs. archäologisch/urkundlich belegtem Befund.',
      buckets: [
        { id: 'legende', label: 'Spätere Legende' },
        { id: 'befund', label: 'Befund / Urkunde' },
      ],
      items: [
        { id: 'i1', text: 'Gründung Venedigs an einem einzigen Tag (25. März 421)', bucketId: 'legende' },
        { id: 'i2', text: 'Schrittweises Wachstum von Fischer- und Salzsiedlungen', bucketId: 'befund' },
        { id: 'i3', text: 'Strenge Kontrolle des Dogen durch Kaufmannsräte', bucketId: 'befund' },
        { id: 'i4', text: 'Erbkönig regierte Venedig unumschränkt seit der Antike', bucketId: 'legende' },
      ],
      explanation:
        'Moderne Forschung unterscheidet das bewusste Gründungsdatum 421 aus mittelalterlichen Chroniken von der tatsächlichen Siedlungsentwicklung.',
      sourceIds: ['src-venedig-madden'],
    },
    {
      id: 'venedig-q-9',
      lessonId: 'italien-venedig-markusdom',
      type: 'timeline_order',
      xpReward: 20,
      prompt: 'Ordne die Wendepunkte Venedigs chronologisch.',
      items: [
        { id: 't3', label: 'Plünderung Konstantinopels (Vierter Kreuzzug)', year: 1204, yearLabel: '1204' },
        { id: 't1', label: 'Überführung der Markusreliquien nach Venedig', year: 828, yearLabel: '828' },
        { id: 't4', label: 'Gotische Erweiterung des Dogenpalasts', year: 1340, yearLabel: 'ab 1340' },
        { id: 't2', label: 'Neubeginn des heutigen Markusdoms', year: 1063, yearLabel: 'ab 1063' },
      ],
      correctOrderIds: ['t1', 't2', 't3', 't4'],
      explanation:
        'Reliquienkult (828), Neubau von San Marco (1063), Vierter Kreuzzug (1204) und gotischer Dogenpalast (ab 1340) zeigen den Aufstieg zur Großmacht.',
      sourceIds: ['src-venedig-basilica', 'src-venedig-palazzo', 'src-venedig-madden'],
    },
  ],
};
