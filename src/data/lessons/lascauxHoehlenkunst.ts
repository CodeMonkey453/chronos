import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Höhlenkunst von Lascaux (Altsteinzeit).
 * Alle Jahresangaben v. Chr. sind negative Ganzzahlen; Jahr 0 existiert nicht.
 */
export const LASCAUX_HOEHLENKUNST_LESSON: Lesson = {
  id: 'lascaux-hoehlenkunst',
  civilizationId: 'fruehzeit_europa',
  epochId: 'fruehgeschichte',
  themeId: 'aegypten',
  orderInCivilization: 1,
  title: 'Höhlenkunst von Lascaux',
  subtitle: 'Eiszeitliche Bildwelten, Datierung und Deutungsgrenzen',
  periodLabel: 'ca. 19.500–15.000 v. Chr.',
  estimatedMinutes: 7,
  imageSrc: 'images/lascaux-hoehle.webp',
  imageAlt:
    'Ausschnitt aus dem Saal der Stiere in der Höhle von Lascaux mit gemalten Auerochsen, einem Pferd und kleineren Hirschen auf hellem Kalkstein',
  imageAttribution: {
    credit: 'Wikimedia Commons (EU-Archiv)',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lascaux_painting.jpg',
  },
  historicalFigure: {
    name: 'Namenlose Künstler des Jungpaläolithikums',
    role: 'Jäger- und Sammlergruppen im Tal der Vézère',
    eraLabel: 'ca. 19.500–15.000 v. Chr.',
  },
  sources: [
    {
      id: 'src-lascaux-aujoulat',
      author: 'Norbert Aujoulat',
      title: "Lascaux: Le geste, l'espace et le temps",
      passage: 'Kapitel zur Chronologie, Pigmenteinsatz und Raumkomposition',
      yearOrPeriod: '2004',
      note: 'Grundlegende Dokumentation der Maltechniken, Überlagerungen und Entstehungsphasen in der Höhle von Lascaux.',
    },
    {
      id: 'src-lascaux-ministere',
      author: 'Ministère de la Culture (Frankreich)',
      title: 'Grotte de Lascaux — Forschungsdokumentation und AMS-Datierungen',
      passage: 'Archäologische Chronologie (Übergang Badegoulien / frühes Magdalénien)',
      yearOrPeriod: 'ab 2010er Jahre',
      note: 'Amtliche Forschungsübersicht zur Erhaltung, Entdeckungsgeschichte (1940), Schließung (1963) und Radiokarbon-Neubewertung.',
    },
    {
      id: 'src-lascaux-weber',
      author: 'Gerhard W. Weber, Alexander Lukeneder, Mathias Harzhauser u. a.',
      title:
        'The microstructure and the origin of the Venus from Willendorf',
      passage: 'Scientific Reports 12, Art. 2926',
      yearOrPeriod: '2022',
      note: 'Mikro-CT-Untersuchung des oolithischen Kalksteins der Venus von Willendorf und Herkunftsbestimmung (Region Gardasee / Südalpen).',
    },
    {
      id: 'src-lascaux-antlweiser',
      author: 'Walpurga Antl-Weiser',
      title:
        'Die Frau von W. — Die Venus von Willendorf, ihre Zeit und ihre Geschichte(n)',
      passage: 'Veröffentlichungen der Prähistorischen Abteilung, NHM Wien',
      yearOrPeriod: '2008',
      note: 'Standardwerk zur Fundgeschichte (1908), Einordnung ins Gravettien und Forschungsdiskussion rund um die Figur.',
    },
  ],
  briefingCards: [
    {
      id: 'lascaux-card-1',
      audioSrc: 'audio/card-lascaux-card-1.mp3',
      title: 'Entdeckung und Gefährdung einer eiszeitlichen Höhle',
      yearLabel: '1940–1963 n. Chr.',
      body: 'Im September 1940 stießen vier Jugendliche bei Montignac im Tal der Vézère (Dordogne) durch ein freigelegtes Loch auf ein unterirdisches Höhlensystem. Auf den Kalksteinwänden fanden sich rund 600 Malereien und über 1.400 Ritzzeichnungen — vor allem Pferde, Auerochsen, Hirsche, Steinböcke und abstrakte Zeichen. Nach der Öffnung für Besucher im Jahr 1948 veränderten Atemluft, Feuchtigkeit und Licht das empfindliche Mikroklima so stark, dass Algen- und Kalkbeläge die Pigmente angriffen. 1963 wurde die Originalhöhle für das breite Publikum dauerhaft geschlossen.',
      keyTakeaway:
        'Erst die konsequente Abriegelung von 1963 sicherte den Bestand — seither ermöglichen detailgetreue Nachbauten (Lascaux II und IV) den Einblick.',
      sourceIds: ['src-lascaux-ministere', 'src-lascaux-aujoulat'],
    },
    {
      id: 'lascaux-card-2',
      audioSrc: 'audio/card-lascaux-card-2.mp3',
      title: 'Mineralpigmente und Licht in der Dunkelheit',
      yearLabel: 'ca. 19.500–15.000 v. Chr.',
      body: 'Die Künstler arbeiteten tief im Inneren der dunklen Höhle beim flackernden Schein von Kalksteinlampen, die mit Tierfett und pflanzlichen Dochten brannten. Als Farben dienten überwiegend anorganische Mineralpigmente: Eisenoxide (Ocker, Hämatit) für Rot- und Gelbtöne sowie Manganoxide und seltener Holzkohle für Schwarz. Die Farbe wurde teils mit Pinseln aus Tierhaar aufgetragen, teils in Pulverform mit Blasrohren auf den feuchten Fels geblasen. Wölbungen der Höhlenwand bezogen die Maler bewusst ein, um Tierkörper plastisch wirken zu lassen.',
      keyTakeaway:
        'Die Malereien entstanden nicht zufällig, sondern mit gezielter Vorbereitung, mineralischen Farben und bewusster Nutzung des Felsreliefs.',
      uncertainty: {
        summary: 'Die genaue Datierung der Malereien schwankt zwischen traditionellen und neueren Messungen.',
        details:
          'Ältere Handbücher nennen meist ca. 17.000–15.000 v. Chr. (klassisches Magdalénien). Neuere AMS-Radiokarbonmessungen an organischen Resten aus der Höhle ergeben kalibriert Werte um 21.500–21.000 Jahre vor heute (ca. 19.500–19.000 v. Chr.) und rücken die Nutzung in den Übergang vom Badegoulien zum frühen Magdalénien. Da reine Mineralpigmente selbst nicht per C-14 datierbar sind, bleibt eine direkte Altersbestimmung einzelner Bilder schwierig.',
        sourceIds: ['src-lascaux-aujoulat', 'src-lascaux-ministere'],
      },
      sourceIds: ['src-lascaux-aujoulat', 'src-lascaux-ministere'],
    },
    {
      id: 'lascaux-card-3',
      audioSrc: 'audio/card-lascaux-card-3.mp3',
      title: 'Warum wurden die Tiere gemalt?',
      yearLabel: 'Forschungsdebatte seit dem 20. Jh.',
      body: 'Auffällig ist, dass die abgebildeten Tiere in Lascaux nicht einfach den damaligen Speiseplan widerspiegeln: Knochenfunde aus Siedlungen der Region enthalten besonders oft Rentiere, an den Wänden dominieren hingegen Pferde und Auerochsen. Die Forschung entwickelte unterschiedliche Deutungen — von „Jagdmagie“ über strukturelle Symbolsysteme bis hin zu schamanischen Ritualen oder jahreszeitlichen Erzählungen. Keine dieser Theorien lässt sich ohne schriftliche Zeugnisse abschließend beweisen.',
      keyTakeaway:
        'Prähistorische Bilder erschließen sich uns technisch präzise, doch ihre ursprüngliche Bedeutung bleibt mangels Schriftquellen offen.',
      uncertainty: {
        summary: 'Einzelne Deutungen (Jagdmagie, Schamanismus, Sternkarten) sind unbewiesene Hypothesen.',
        details:
          'Weder eine reine Jagdmagie noch schamanistische Trance-Thesen oder angebliche Sternkonstellationen finden einen einheitlichen Konsens in der Urgeschichtsforschung. Verlässlich belegbar ist vor allem, dass die Höhle wiederholt über einen längeren Zeitraum für komplexe Bildkompositionen aufgesucht wurde.',
        sourceIds: ['src-lascaux-aujoulat', 'src-lascaux-ministere'],
      },
      sourceIds: ['src-lascaux-aujoulat', 'src-lascaux-ministere'],
    },
    {
      id: 'lascaux-card-4',
      audioSrc: 'audio/card-lascaux-card-4.mp3',
      title: 'Weitreichende Netzwerke: Die Venus von Willendorf',
      yearLabel: 'ca. 27.500 v. Chr.',
      body: 'Dass eiszeitliche Gruppen in Europa schon lange vor Lascaux über weite Strecken vernetzt waren, zeigen mobile Kunstwerke wie die 1908 in der Wachau (Niederösterreich) gefundene Venus von Willendorf. Die knapp 11 cm große Frauenfigur entstand im Gravettien vor rund 29.500 Jahren — also rund 10.000 Jahre vor den Bildern von Lascaux. Eine Mikro-CT-Studie von 2022 wies nach, dass ihr oolithischer Kalkstein nicht aus der Wachau stammt, sondern geologisch den Ablagerungen nahe dem Gardasee in Norditalien entspricht.',
      keyTakeaway:
        'Materialanalysen belegen Fernkontakte und Mobilität quer durch oder um die Alpen bereits in der Altsteinzeit.',
      uncertainty: {
        summary: 'Die Funktion der Frauenstatuetten ist ebenso umstritten wie ihr Transportweg.',
        details:
          'Der Name „Venus“ ist eine moderne Zuschreibung ohne historischen Bezug. Ob die Figur als Fruchtbarkeitssymbol, Amulett, Porträt oder Ritualobjekt diente, bleibt offen; auch eine direkte Herkunft des Steins aus Mähren wurde diskutiert, während die Studie von Weber u. a. (2022) auf Norditalien verweist.',
        sourceIds: ['src-lascaux-antlweiser', 'src-lascaux-weber'],
      },
      sourceIds: ['src-lascaux-antlweiser', 'src-lascaux-weber'],
    },
  ],
  questions: [
    {
      id: 'lascaux-q-1',
      lessonId: 'lascaux-hoehlenkunst',
      type: 'multiple_choice',
      prompt:
        'Warum lassen sich viele Wandmalereien von Lascaux nur indirekt datieren?',
      options: [
        {
          id: 'a',
          text: 'Weil viele der verwendeten Pigmente aus anorganischen Mineralien (wie Eisen- und Manganoxiden) bestehen und keinen organischen Kohlenstoff enthalten.',
        },
        {
          id: 'b',
          text: 'Weil die Radiokarbonmethode erst für Funde nach dem Jahr 5000 v. Chr. funktioniert.',
        },
        {
          id: 'c',
          text: 'Weil alle Malereien bei der Schließung 1963 mit Kunstharz überzogen wurden.',
        },
        {
          id: 'd',
          text: 'Weil die Bilder ausschließlich in Granit gemeißelt wurden.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Die C-14-Methode misst den Zerfall von Kohlenstoff in organischem Material (etwa Holzkohle, Knochen oder Lampenresten). Da in Lascaux überwiegend mineralische Pigmente auf Eisen- und Manganbasis eingesetzt wurden, stützt sich die Chronologie stark auf Begleitfunde und indirekte AMS-Datierungen.',
      uncertainty: {
        summary: 'Abweichende Angaben in älterer und neuerer Literatur.',
        details:
          'Während ältere Publikationen häufig ca. 17.000–15.000 v. Chr. anführen, datieren neuere kalibrierte Messungen an Begleitfunden die Hauptnutzung auf etwa 21.500–21.000 Jahre vor heute (ca. 19.500–19.000 v. Chr.).',
        sourceIds: ['src-lascaux-ministere', 'src-lascaux-aujoulat'],
      },
      sourceIds: ['src-lascaux-ministere', 'src-lascaux-aujoulat'],
      xpReward: 20,
    },
    {
      id: 'lascaux-q-2',
      lessonId: 'lascaux-hoehlenkunst',
      type: 'fact_or_myth',
      prompt: 'Prüfe die folgende Aussage zur Höhlenkunst von Lascaux:',
      statement:
        'Die Tierdarstellungen in der Höhle von Lascaux spiegeln nicht einfach die regionale Jagdbeute wider: Während an den Wänden vor allem Pferde, Auerochsen und Hirsche erscheinen, dominieren in gleichzeitigen Siedlungsfunden der Region häufig Rentierknochen.',
      isFact: true,
      explanation:
        'Richtig. Archäozoologische Vergleiche zeigen eine deutliche Lücke zwischen Nahrungsresten und Bildprogramm: Rentiere waren eine Hauptjagdtierart der Eiszeit, kommen in Lascaux aber kaum vor, während Pferde, Auerochsen und Hirsche im Mittelpunkt stehen.',
      sourceIds: ['src-lascaux-aujoulat'],
      xpReward: 15,
    },
    {
      id: 'lascaux-q-3',
      lessonId: 'lascaux-hoehlenkunst',
      type: 'timeline_order',
      prompt:
        'Ordne diese vier Stationen der altsteinzeitlichen Kunst und ihrer Forschungsgeschichte vom frühesten zum spätesten Ereignis.',
      items: [
        {
          id: 'tl-lascaux-paintings',
          label: 'Entstehung der Höhlenmalereien von Lascaux',
          year: -17000,
          yearLabel: 'ca. 19.500–15.000 v. Chr.',
        },
        {
          id: 'tl-lascaux-close',
          label: 'Schließung der Originalhöhle für den Publikumsverkehr',
          year: 1963,
          yearLabel: '1963 n. Chr.',
        },
        {
          id: 'tl-lascaux-venus',
          label: 'Entstehung der Venus von Willendorf (Gravettien)',
          year: -27500,
          yearLabel: 'ca. 27.500 v. Chr.',
        },
        {
          id: 'tl-lascaux-found',
          label: 'Wiederentdeckung der Höhle von Lascaux bei Montignac',
          year: 1940,
          yearLabel: '1940 n. Chr.',
        },
      ],
      correctOrderIds: [
        'tl-lascaux-venus',
        'tl-lascaux-paintings',
        'tl-lascaux-found',
        'tl-lascaux-close',
      ],
      explanation:
        'Die Venus von Willendorf entstand rund 10.000 Jahre vor den Bildern von Lascaux im Gravettien (vor ca. 29.500 Jahren). Lascaux wurde im September 1940 entdeckt und 1963 zum Schutz der Pigmente dauerhaft für Touristen geschlossen.',
      uncertainty: {
        summary: 'Die prähistorischen Jahreszahlen sind gerundete Richtwerte.',
        details:
          'Sowohl die Datierung der Venus von Willendorf (ca. 29.500 Jahre vor heute) als auch die Spannweite für Lascaux (ca. 19.500–15.000 v. Chr.) beruhen auf archäologischen und radiometrischen Näherungen.',
        sourceIds: ['src-lascaux-ministere', 'src-lascaux-antlweiser'],
      },
      sourceIds: [
        'src-lascaux-ministere',
        'src-lascaux-aujoulat',
        'src-lascaux-antlweiser',
      ],
      xpReward: 25,
    },
    {
      id: 'lascaux-q-4',
      lessonId: 'lascaux-hoehlenkunst',
      type: 'year_slider',
      prompt:
        'In welchem Jahr wurde die Höhle von Lascaux bei Montignac im Südwesten Frankreichs wiederentdeckt?',
      minYear: 1850,
      maxYear: 2000,
      correctYear: 1940,
      exactTolerance: 3,
      partialTolerance: 15,
      step: 1,
      explanation:
        'Am 12. September 1940 entdeckten vier Jugendliche (Marcel Ravidat, Jacques Marsal, Georges Agnel und Simon Coencas) den Zugang zur Höhle. 1948 folgte die Öffnung für Besucher, 1963 die Schließung zum Schutz des Mikroklimas.',
      sourceIds: ['src-lascaux-ministere'],
      xpReward: 25,
    },
    {
      id: 'lascaux-q-5',
      lessonId: 'lascaux-hoehlenkunst',
      type: 'cause_effect',
      prompt: 'Ordne jede Ursache ihrer passenden Folge zu.',
      pairs: [
        {
          id: 'ce-lascaux-1',
          cause: 'Atemluft, Feuchtigkeit und Beleuchtung durch Tausende Besucher ab 1948',
          effect: 'Algenbefall und Kalkschäden erzwingen 1963 die Schließung der Originalhöhle',
        },
        {
          id: 'ce-lascaux-2',
          cause: 'Verwendung von Eisen- und Manganoxiden statt organischer Farben',
          effect: 'Direkte C-14-Datierung einzelner Malereien ist meist nicht möglich',
        },
        {
          id: 'ce-lascaux-3',
          cause: 'Mikro-CT-Abgleich des Kalksteins der Venus von Willendorf (2022)',
          effect: 'Hinweis auf weitreichende eiszeitliche Netzwerke bis nach Norditalien',
        },
        {
          id: 'ce-lascaux-4',
          cause: 'Fehlen jeglicher Schriftquellen aus dem Jungpaläolithikum',
          effect: 'Deutungen wie „Jagdmagie“ oder „Schamanismus“ bleiben offene Hypothesen',
        },
      ],
      explanation:
        'Die vier Paare verbinden konservatorische Herausforderungen, Datierungsmethoden, Materialanalysen und die prinzipiellen Grenzen schriftloser Vorgeschichte.',
      sourceIds: [
        'src-lascaux-ministere',
        'src-lascaux-aujoulat',
        'src-lascaux-weber',
      ],
      xpReward: 30,
    },
    {
      id: 'lascaux-q-6',
      lessonId: 'lascaux-hoehlenkunst',
      type: 'image_choice',
      prompt:
        'Was zeigt diese Aufnahme aus dem Saal der Stiere in der Höhle von Lascaux?',
      imageSrc: 'images/lascaux-hoehle.webp',
      imageAlt:
        'Wandmalerei im Saal der Stiere in Lascaux mit schwarzen Umrisszeichnungen großer Auerochsen, einem Pferd und ockerfarbenen Hirschen',
      imageCaption:
        'Ausschnitt der Wandmalerei im sogenannten Saal der Stiere (Salle des Taureaux), Lascaux.',
      imageAttribution: {
        credit: 'Wikimedia Commons (EU-Archiv)',
        license: 'Public domain',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lascaux_painting.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Jungpaläolithische Tierdarstellungen (Auerochsen, Pferd, Hirsche), gemalt mit Mineralpigmenten auf Kalkstein.',
        },
        {
          id: 'b',
          text: 'Ein neolithisches Verzeichnis domestizierter Herden zur Steuererhebung.',
        },
        {
          id: 'c',
          text: 'Eine Szene aus der Bronzezeit mit Wagenlenkern und Metallwaffen.',
        },
        {
          id: 'd',
          text: 'Ein römisches Wandfresko, das erst im 1. Jahrhundert n. Chr. übermalt wurde.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Die dargestellten Auerochsen, Pferde und Hirsche gehören zur wildlebenden Fauna der Eiszeit und wurden mit erd- und manganhaltigen Pigmenten direkt auf die gekrümmte Kalksteinwand gemalt.',
      sourceIds: ['src-lascaux-aujoulat', 'src-lascaux-ministere'],
      xpReward: 20,
    },
    {
      id: 'lascaux-q-7',
      lessonId: 'lascaux-hoehlenkunst',
      type: 'image_choice',
      prompt:
        'Welchen wichtigen Befund ergab die 2022 veröffentlichte Mikro-CT-Untersuchung zu dieser knapp 11 cm großen Statuette?',
      imageSrc: 'images/venus-willendorf.webp',
      imageAlt:
        'Vorderansicht der Venus von Willendorf, einer kleinen geschnitzten Frauenfigur aus hellem, körnigem Kalkstein mit stark betonten Formen',
      imageCaption:
        'Venus von Willendorf (Gravettien, vor rund 29.500 Jahren), Naturhistorisches Museum Wien.',
      imageAttribution: {
        credit: 'MatthiasKabel',
        license: 'CC BY 2.5',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Venus_von_Willendorf_01.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Ihr oolithischer Kalkstein kommt nicht in der Wachau vor, sondern verweist am ehesten auf die Gegend um den Gardasee in Norditalien.',
        },
        {
          id: 'b',
          text: 'Sie besteht aus reinem Elfenbein eines westeuropäischen Mammuts aus Südfrankreich.',
        },
        {
          id: 'c',
          text: 'Im Inneren befindet sich eine eingeritzte Datumsangabe in früher Bilderschrift.',
        },
        {
          id: 'd',
          text: 'Sie wurde nachweislich erst in der Bronzezeit aus lokalem Donaukies gefertigt.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Gerhard W. Weber und Kollegen (2022) untersuchten den porösen, oolithischen Kalkstein zerstörungsfrei per Mikro-CT und fanden Übereinstimmungen mit Lagerstätten in Norditalien (nahe dem Gardasee) — ein Beleg für erstaunliche Mobilität im Gravettien.',
      uncertainty: {
        summary: 'Einzelne alternative Herkunftsregionen wurden historisch ebenfalls geprüft.',
        details:
          'Verglichen wurden Gesteinsproben von Frankreich bis in die Ukraine; Norditalien lieferte die stärkste strukturelle Übereinstimmung, eine sekundäre Herkunft des Rohstoffs (etwa über weite Tauschketten) bleibt möglich.',
        sourceIds: ['src-lascaux-weber', 'src-lascaux-antlweiser'],
      },
      sourceIds: ['src-lascaux-weber', 'src-lascaux-antlweiser'],
      xpReward: 20,
    },
    {
      id: 'lascaux-q-8',
      lessonId: 'lascaux-hoehlenkunst',
      type: 'cloze_chips',
      prompt: 'Ergänze den Lückentext zur Maltechnik und zum Schutz von Lascaux.',
      segments: [
        'Viele Tiere in Lascaux wurden mit anorganischen ',
        ' gemalt; wegen Algenbefalls durch Besucher wurde die Originalhöhle ',
        ' für die Öffentlichkeit geschlossen.',
      ],
      gaps: [
        { id: 'gap-1', correctChipId: 'chip-pigmente' },
        { id: 'gap-2', correctChipId: 'chip-1963' },
      ],
      chips: [
        { id: 'chip-pigmente', text: 'Mineralpigmenten' },
        { id: 'chip-1963', text: '1963' },
        { id: 'chip-oelfarben', text: 'Ölfarben' },
        { id: 'chip-1940', text: '1940' },
        { id: 'chip-1983', text: '1983' },
      ],
      explanation:
        'Eisen- und Manganoxide sind anorganische Mineralpigmente (deshalb meist nicht direkt per Radiokarbon datierbar). Nach der Öffnung 1948 gefährdeten Atemluft und Licht die Wände, sodass die Höhle 1963 geschlossen wurde.',
      sourceIds: ['src-lascaux-aujoulat', 'src-lascaux-ministere'],
      xpReward: 20,
    },
    {
      id: 'lascaux-q-9',
      lessonId: 'lascaux-hoehlenkunst',
      type: 'two_bucket_sort',
      prompt: 'Trenne gesicherte Befunde von offenen Deutungen.',
      buckets: [
        { id: 'befund', label: 'Gesicherter Befund' },
        { id: 'deutung', label: 'Offene Deutung' },
      ],
      items: [
        { id: 'ls-1', text: 'Schließung der Originalhöhle 1963', bucketId: 'befund' },
        { id: 'ls-2', text: 'Eisen- und Manganoxide als Farbstoffe', bucketId: 'befund' },
        { id: 'ls-3', text: 'Oolithischer Kalkstein der Venus-Figur', bucketId: 'befund' },
        { id: 'ls-4', text: 'Bilder dienten der Jagdmagie', bucketId: 'deutung' },
        { id: 'ls-5', text: 'Malereien als Zeugnis von Schamanismus', bucketId: 'deutung' },
      ],
      explanation:
        'Schließungsdatum, Pigmentchemie und Gesteinsstruktur sind messbar belegt. Da aus dem Jungpaläolithikum keine Schriftquellen vorliegen, bleiben Jagdmagie und Schamanismus offene Forschungshypothesen.',
      uncertainty: {
        summary: 'Der ursprüngliche Zweck der Höhlenbilder lässt sich nicht abschließend klären.',
        details:
          'Wegen fehlender Schriftüberlieferung nebeneinander diskutierte Theorien (Jagdmagie, Schamanismus, Gedächtnis- oder Initiationsorte) lassen sich nicht sicher beweisen.',
        sourceIds: ['src-lascaux-aujoulat', 'src-lascaux-ministere'],
      },
      sourceIds: ['src-lascaux-aujoulat', 'src-lascaux-ministere', 'src-lascaux-weber'],
      xpReward: 20,
    },
    {
      id: 'lascaux-q-10',
      lessonId: 'lascaux-hoehlenkunst',
      type: 'pair_matching',
      prompt: 'Verbinde jeden Begriff mit seiner passenden Einordnung.',
      leftLabel: 'Begriff',
      rightLabel: 'Einordnung',
      pairs: [
        { id: 'pm-l-1', left: 'Höhle von Lascaux', right: '1940 entdeckt, 1963 geschlossen' },
        { id: 'pm-l-2', left: 'Mineralpigmente', right: 'Eisen- und Manganoxide' },
        { id: 'pm-l-3', left: 'Venus von Willendorf', right: 'vor ca. 29.500 Jahren' },
        { id: 'pm-l-4', left: 'Oolith-Kalkstein', right: 'Hinweis auf weite Fernkontakte' },
      ],
      explanation:
        'Die vier Paare verbinden Entdeckungs- und Schutzgeschichte von Lascaux, die Pigmentbasis sowie Datierung und Gesteinsbefund der Venus von Willendorf.',
      sourceIds: ['src-lascaux-ministere', 'src-lascaux-aujoulat', 'src-lascaux-weber'],
      xpReward: 25,
    },
  ],
};
