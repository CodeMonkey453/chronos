import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Florenz, die Medici und die Renaissance-Kunst (ca. 1400–1520).
 * Bewusst ohne audioSrc (nutzt Web-Speech-Fallback de-DE). Kein Jahr 0.
 */
export const ITALIEN_FLORENZ_RENAISSANCE_LESSON: Lesson = {
  id: 'italien-florenz-renaissance',
  civilizationId: 'italien_renaissance_barock',
  epochId: 'fruehe_neuzeit',
  themeId: 'neuzeit',
  orderInCivilization: 1,
  title: 'Florenz, Medici & Renaissance',
  subtitle: 'Brunelleschis Kuppel, Bankiers als Mäzene und ein neues Menschenbild',
  periodLabel: 'ca. 1400–1520',
  estimatedMinutes: 8,
  imageSrc: 'images/florenz-duomo-kuppel.webp',
  imageAlt:
    'Kathedrale Santa Maria del Fiore in Florenz mit Filippo Brunelleschis ziegelroter Kuppel und Giottos Campanile',
  imageAttribution: {
    credit: 'Wikimedia Commons',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Santa_Maria_del_Fiore.jpg',
  },
  countries: ['italien'],
  themes: ['geschichte', 'kunstgeschichte', 'kirchen_religion', 'sehenswuerdigkeiten'],
  historicalFigure: {
    name: 'Filippo Brunelleschi',
    role: 'Architekt und Goldschmied der Frührenaissance',
    eraLabel: '1377–1446',
  },
  sources: [
    {
      id: 'src-florenz-vasari',
      author: 'Giorgio Vasari',
      title: 'Le vite de’ più eccellenti pittori, scultori e architettori',
      passage: 'Viten zu Filippo Brunelleschi, Sandro Botticelli und Michelangelo',
      yearOrPeriod: '1550 / 1568',
      note: 'Grundlegende Künstlerbiografien der Renaissance; einzelne Anekdoten sind literarisch ausgeschmückt und kritisch zu prüfen.',
    },
    {
      id: 'src-florenz-opera',
      author: 'Opera di Santa Maria del Fiore',
      title: 'Baugeschichte der Kuppel von Brunelleschi',
      passage: 'Archivdokumente 1420–1436 zur selbsttragenden Doppelschale und Fischgrät-Mauerung',
      yearOrPeriod: 'aktuelle Museumsdokumentation',
      url: 'https://duomo.firenze.it/en/discover/dome',
    },
    {
      id: 'src-florenz-uffizi',
      author: 'Gallerie degli Uffizi, Florenz',
      title: 'Sandro Botticelli: La Nascita di Venere (Die Geburt der Venus)',
      passage: 'Sammlungskatalog, Tempera auf Leinwand, ca. 1482–1485',
      yearOrPeriod: 'aktuelle Museumsdokumentation',
    },
  ],
  briefingCards: [
    {
      id: 'florenz-card-1',
      title: 'Eine Kuppel ohne Holzgerüst vom Boden',
      yearLabel: '1420–1436',
      body: 'Jahrzehntelang klaffte über dem Florentiner Dom Santa Maria del Fiore ein riesiges offenes Achteck von über 40 Metern Durchmesser. Filippo Brunelleschi löste das Problem ohne gewaltiges Boden-Lehrgerüst: Er baute eine selbsttragende Doppelschale mit Ringankern und Ziegeln im Fischgrätverband (spina di pesce).',
      keyTakeaway:
        'Brunelleschi verband antike Vorbilder mit pragmatischer Handwerkskunst — die Laterne krönte den Bau erst nach seinem Tod.',
      uncertainty: {
        summary: 'Einige Werkdetails bleiben unklar, weil Bauzeichnungen fehlen.',
        details:
          'Brunelleschi hielt seine Methoden vor Rivalen geheim; die exakte Konstruktion mancher Hebemaschinen wird daher aus Rechnungsbüchern und Vasari rekonstruiert.',
        sourceIds: ['src-florenz-vasari', 'src-florenz-opera'],
      },
      sourceIds: ['src-florenz-opera', 'src-florenz-vasari'],
    },
    {
      id: 'florenz-card-2',
      title: 'Die Medici: Bankiers zwischen Macht und Kunst',
      yearLabel: '1434–1492',
      body: 'Florenz blieb offiziell eine Republik, wurde ab 1434 jedoch maßgeblich von der Bankiersfamilie Medici gelenkt. Cosimo und später Lorenzo „il Magnifico“ förderten Bildhauer, Maler und Humanisten gezielt — nicht nur aus Liebe zur Kunst, sondern auch zur Sicherung von Prestige und politischem Einfluss.',
      keyTakeaway:
        'Renaissance-Mäzenatentum verknüpfte Bildung, Frömmigkeit und familiäre Machtpolitik.',
      sourceIds: ['src-florenz-vasari', 'src-florenz-uffizi'],
    },
    {
      id: 'florenz-card-3',
      title: 'Antike Mythen neu gemalt: Botticelli',
      yearLabel: 'um 1482–1485',
      body: 'Mit Sandro Botticellis „Geburt der Venus“ trat ein antiker Mythos wieder großformatig in die europäische Malerei zurück. Anders als in strengen mittelalterlichen Altarbildern standen hier Bewegung, Anmut, Linienfluss und gelehrte Anspielungen auf die neuplatonische Philosophie im Vordergrund.',
      keyTakeaway:
        'Die Renaissance brach nicht mit dem Christentum, sondern ergänzte es um eine breite Wiederentdeckung der Antike.',
      uncertainty: {
        summary: 'Der ursprüngliche Auftraggeber der „Geburt der Venus“ ist nicht sicher belegt.',
        details:
          'Lange wurde Lorenzo di Pierfrancesco de’ Medici sicher angenommen; jüngere Forschungen halten den direkten Auftrag für möglich, aber nicht abschließend urkundlich bewiesen.',
        sourceIds: ['src-florenz-uffizi'],
      },
      sourceIds: ['src-florenz-uffizi', 'src-florenz-vasari'],
    },
    {
      id: 'florenz-card-4',
      title: 'Michelangelo, Raffael und der freie Blick auf den Menschen',
      yearLabel: '1501–1520',
      body: 'Um 1500 arbeiteten in Florenz drei Ausnahmekünstler gleichzeitig: Leonardo da Vinci, Michelangelo Buonarroti und Raffael. Michelangelos Marmorstatue „David“ (1501–1504) wurde vor dem Rathaus aufgestellt — als Symbol einer selbstbewussten Stadtrepublik, die sich gegen mächtige Gegner behauptet.',
      keyTakeaway:
        'Die Hochrenaissance vereinte anatomische Beobachtung, räumliche Perspektive und städtisches Selbstbewusstsein.',
      sourceIds: ['src-florenz-vasari', 'src-florenz-uffizi'],
    },
  ],
  questions: [
    {
      id: 'florenz-q-1',
      lessonId: 'italien-florenz-renaissance',
      type: 'multiple_choice',
      xpReward: 15,
      prompt: 'Mit welchem Bauprinzip schloss Filippo Brunelleschi die Kuppel von Santa Maria del Fiore?',
      options: [
        { id: 'a', text: 'Mit einer gegossenen Stahlbetonkuppel auf Pfeilern' },
        { id: 'b', text: 'Mit einer selbsttragenden Doppelschale und Fischgrät-Mauerung' },
        { id: 'c', text: 'Mit einem riesigen hölzernen Lehrgerüst bis zum Kirchenboden' },
        { id: 'd', text: 'Mit einer leichten Holzkuppel, die später durch Blei ersetzt wurde' },
      ],
      correctOptionId: 'b',
      explanation:
        'Brunelleschi verzichtete auf ein durchgehendes Boden-Gerüst und stabilisierte die beiden ineinandergreifenden Ziegelschalen unter anderem mit dem Fischgrätverband (spina di pesce) und Stein-/Holzringen.',
      sourceIds: ['src-florenz-opera'],
    },
    {
      id: 'florenz-q-2',
      lessonId: 'italien-florenz-renaissance',
      type: 'fact_or_myth',
      xpReward: 15,
      prompt: 'Fakt oder Mythos?',
      statement:
        'Brunelleschis Domkuppel in Florenz wurde ohne ein durchgehendes hölzernes Stützgerüst vom Kirchenboden aus gemauert.',
      isFact: true,
      explanation:
        'Fakt: Die Bauakten der Opera di Santa Maria del Fiore belegen, dass Brunelleschi eine selbsttragende Konstruktion mit ringförmig geschlossenen Schalen und Arbeitsplattformen in der Höhe entwickelte.',
      sourceIds: ['src-florenz-opera'],
    },
    {
      id: 'florenz-q-3',
      lessonId: 'italien-florenz-renaissance',
      type: 'image_choice',
      xpReward: 20,
      imageSrc: 'images/florenz-botticelli-venus.webp',
      imageAlt:
        'Gemälde von Sandro Botticelli: eine Frau steht auf einer großen Muschel über dem Meer, flankiert von Windgöttern und einer Nymphe mit geblümtem Mantel',
      imageCaption: 'Berühmtes Tempera-Gemälde in den Uffizien, Florenz (ca. 1482–1485)',
      imageAttribution: {
        credit: 'Sandro Botticelli / Wikimedia Commons',
        license: 'Public domain',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Birth_of_Venus_Botticelli.jpg',
      },
      prompt: 'Welchen Wandel zeigt dieses Gemälde von Sandro Botticelli für die Florentiner Frührenaissance?',
      options: [
        { id: 'a', text: 'Die Rückkehr antiker Mythologie als großformatiges Bildthema neben christlicher Kunst' },
        { id: 'b', text: 'Die vollständige Abkehr von Farbe zugunsten reiner Holzschnitte' },
        { id: 'c', text: 'Ein Verbot privater Kunstsammlungen durch die Medici' },
        { id: 'd', text: 'Die Einführung der Fotografie in den Uffizien' },
      ],
      correctOptionId: 'a',
      explanation:
        'Botticellis „Geburt der Venus“ greift den antiken Mythos auf und gilt als Schlüsselwerk der Florentiner Frührenaissance, auch wenn der genaue Erstauftraggeber nicht abschließend urkundlich belegt ist.',
      uncertainty: {
        summary: 'Erstauftraggeber nicht zweifelsfrei urkundlich gesichert.',
      },
      sourceIds: ['src-florenz-uffizi'],
    },
    {
      id: 'florenz-q-4',
      lessonId: 'italien-florenz-renaissance',
      type: 'year_slider',
      xpReward: 20,
      prompt: 'In welchem Jahr wurde das Mauerwerk von Brunelleschis Domkuppel (ohne Laterne) fertiggestellt?',
      minYear: 1380,
      maxYear: 1520,
      correctYear: 1436,
      exactTolerance: 3,
      partialTolerance: 15,
      step: 1,
      explanation:
        'Der Hauptbau der Kuppel wurde 1436 vollendet und am 25. März 1436 von Papst Eugen IV. geweiht. Die marmorne Laterne folgte erst in den Jahrzehnten danach.',
      sourceIds: ['src-florenz-opera'],
    },
    {
      id: 'florenz-q-5',
      lessonId: 'italien-florenz-renaissance',
      type: 'cloze_chips',
      xpReward: 15,
      prompt: 'Ergänze den Merksatz zur Florentiner Renaissance.',
      segments: [
        'Die Bankiersfamilie ',
        ' prägte Florenz ab 1434 als Mäzene, während ',
        ' die Domkuppel ohne Boden-Gerüst vollendete.',
      ],
      gaps: [
        { id: 'g1', correctChipId: 'medici' },
        { id: 'g2', correctChipId: 'brunelleschi' },
      ],
      chips: [
        { id: 'medici', text: 'Medici' },
        { id: 'brunelleschi', text: 'Brunelleschi' },
        { id: 'habsburg', text: 'Habsburger' },
        { id: 'bernini', text: 'Bernini' },
        { id: 'gutenberg', text: 'Gutenberg' },
      ],
      explanation:
        'Die Medici sicherten ihren Einfluss als Bankiers und Kunstförderer in Florenz, Filippo Brunelleschi konstruierte ab 1420 die Kuppel von Santa Maria del Fiore.',
      sourceIds: ['src-florenz-opera', 'src-florenz-vasari'],
    },
    {
      id: 'florenz-q-6',
      lessonId: 'italien-florenz-renaissance',
      type: 'pair_matching',
      xpReward: 20,
      prompt: 'Ordne jede Persönlichkeit der Florentiner Renaissance ihrem Hauptfeld zu.',
      leftLabel: 'Persönlichkeit',
      rightLabel: 'Hauptbeitrag',
      pairs: [
        { id: 'p1', left: 'Filippo Brunelleschi', right: 'Doppelschalige Domkuppel' },
        { id: 'p2', left: 'Sandro Botticelli', right: '„Die Geburt der Venus“' },
        { id: 'p3', left: 'Michelangelo', right: 'Marmorstatue „David“' },
        { id: 'p4', left: 'Giorgio Vasari', right: 'Künstlerbiografien („Vite“)' },
      ],
      explanation:
        'Brunelleschi (Architektur), Botticelli (Malerei), Michelangelo (Bildhauerei/Malerei) und Vasari (Kunstgeschichtsschreibung) prägten das Bild der Renaissance entscheidend.',
      sourceIds: ['src-florenz-vasari', 'src-florenz-uffizi'],
    },
    {
      id: 'florenz-q-7',
      lessonId: 'italien-florenz-renaissance',
      type: 'two_bucket_sort',
      xpReward: 15,
      prompt: 'Trenne belegte Fakten über die Medici und Vasari von populären Vereinfachungen.',
      buckets: [
        { id: 'fakt', label: 'Gesicherter Befund' },
        { id: 'klischee', label: 'Vereinfachung / Vorsicht' },
      ],
      items: [
        { id: 'i1', text: 'Die Medici förderten Kunst auch für politisches Prestige', bucketId: 'fakt' },
        { id: 'i2', text: 'Die Renaissance beendete religiöse Kunst in Florenz komplett', bucketId: 'klischee' },
        { id: 'i3', text: 'Vasaris „Vite“ liefern frühe Biografien, aber mit Anekdoten', bucketId: 'fakt' },
        { id: 'i4', text: 'Die Medici waren über Jahrhunderte demokratisch gewählte Könige', bucketId: 'klischee' },
      ],
      explanation:
        'Christliche Aufträge blieben zentral; die Medici regierten Florenz im 15. Jahrhundert informell im Rahmen republikanischer Ämter, und Vasaris Texte sind literarisch geprägt.',
      sourceIds: ['src-florenz-vasari'],
    },
    {
      id: 'florenz-q-8',
      lessonId: 'italien-florenz-renaissance',
      type: 'odd_one_out',
      xpReward: 15,
      categoryHint: 'Florenz um 1420–1510',
      prompt: 'Welcher Begriff passt zeitlich oder thematisch nicht zur Florentiner Renaissance?',
      options: [
        { id: 'a', text: 'Santa Maria del Fiore' },
        { id: 'b', text: 'Cosimo de’ Medici' },
        { id: 'c', text: 'James Watts Dampfmaschine' },
        { id: 'd', text: 'Michelangelos David' },
      ],
      oddOptionId: 'c',
      explanation:
        'James Watts Verbesserungen an der Dampfmaschine gehören in die Industrielle Revolution des späten 18. Jahrhunderts in Großbritannien — nicht ins Florenz der Renaissance.',
      sourceIds: ['src-florenz-vasari'],
    },
    {
      id: 'florenz-q-9',
      lessonId: 'italien-florenz-renaissance',
      type: 'timeline_order',
      xpReward: 20,
      prompt: 'Bringe die vier Stationen der Florentiner Renaissance in die richtige Reihenfolge.',
      items: [
        { id: 't3', label: 'Botticellis „Geburt der Venus“', year: 1485, yearLabel: 'um 1485' },
        { id: 't1', label: 'Baubeginn der Domkuppel unter Brunelleschi', year: 1420, yearLabel: '1420' },
        { id: 't4', label: 'Aufstellung von Michelangelos „David“', year: 1504, yearLabel: '1504' },
        { id: 't2', label: 'Weihe der vollendeten Kuppel', year: 1436, yearLabel: '1436' },
      ],
      correctOrderIds: ['t1', 't2', 't3', 't4'],
      explanation:
        'Zwischen dem Kuppelbeginn (1420) und dem Marmor-David (1504) liegen über acht Jahrzehnte intensiver Baukunst, Malerei und Bildhauerei in Florenz.',
      sourceIds: ['src-florenz-opera', 'src-florenz-uffizi', 'src-florenz-vasari'],
    },
  ],
};
