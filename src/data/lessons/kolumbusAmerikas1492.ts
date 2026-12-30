import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Kolumbus, Amerikas und der „Columbian Exchange“ (ab 1492).
 * Bewusst ohne audioSrc (nutzt Web-Speech-Fallback de-DE).
 */
export const KOLUMBUS_AMERIKAS_1492_LESSON: Lesson = {
  id: 'kolumbus-amerikas-1492',
  civilizationId: 'europaeische_expansion',
  epochId: 'fruehe_neuzeit',
  themeId: 'neuzeit',
  orderInCivilization: 1,
  title: 'Kolumbus & die Amerikas (1492)',
  subtitle: 'Seereise nach Westen, Quellenprobleme und globaler Austausch',
  periodLabel: '1492–1550',
  estimatedMinutes: 8,
  imageSrc: 'images/kolumbus-waldseemueller-1507.webp',
  imageAlt:
    'Die zwölfblättrige Weltkarte Universalis Cosmographia von Martin Waldseemüller (1507) mit den Porträts von Ptolemäus und Amerigo Vespucci sowie der ersten Nennung von „America“',
  imageAttribution: {
    credit: 'Martin Waldseemüller (1507)',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Waldseemuller_map,_complete.jpg',
  },
  historicalFigure: {
    name: 'Christoph Kolumbus, Taíno-Gesellschaften und Bartolomé de las Casas',
    role: 'Atlantikfahrt, Begegnung und frühe Chronistik',
    eraLabel: '1492–1552',
  },
  sources: [
    {
      id: 'src-kolu-lascasas',
      author: 'Bartolomé de las Casas',
      title: 'Auszug aus dem Bordbuch des Kolumbus & Brevísima relación de la destrucción de las Indias',
      passage: 'Abschrift des verlorenen Logbuchs; Druck der Anklageschrift',
      yearOrPeriod: '1552 (Abschrift nach 1492/93)',
      note: 'Das Original-Bordbuch ist verloren; der überlieferte Text stammt aus der Bearbeitung von Las Casas.',
    },
    {
      id: 'src-kolu-waldsee',
      author: 'Martin Waldseemüller (und Matthias Ringmann)',
      title: 'Universalis Cosmographia & Cosmographiae Introductio',
      passage: 'Weltkarte in 12 Holzschnittblättern (Saint-Dié)',
      yearOrPeriod: '1507',
      note: 'Erste bekannte gedruckte Weltkarte, die den neuen Doppelkontinent mit „America“ bezeichnet.',
    },
    {
      id: 'src-kolu-crosby',
      author: 'Alfred W. Crosby',
      title: 'The Columbian Exchange: Biological and Cultural Consequences of 1492',
      passage: 'Standardwerk zu Pflanzen-, Tier- und Krankheitstransfers',
      yearOrPeriod: '1972',
      note: 'Prägte den Fachbegriff „Columbian Exchange“ für die weltweiten ökologischen Folgen nach 1492.',
    },
    {
      id: 'src-kolu-bpb',
      author: 'Bundeszentrale für politische Bildung (bpb)',
      title: '1492 — „Entdeckung“, Mythos der flachen Erde und koloniale Gewalt',
      passage: 'Kritische Einordnung der Atlantikfahrt',
      yearOrPeriod: 'aktuelle Darstellung',
      note: 'Widerlegt den Mythos vom mittelalterlichen Flacherd-Glauben unter Gelehrten und betont indigene Perspektiven.',
    },
  ],
  briefingCards: [
    {
      id: 'kolu-card-1',
      title: 'Worum es 1492 wirklich ging — nicht um die „runde Erde“',
      yearLabel: 'August–Oktober 1492',
      body: 'Im August 1492 segelte Christoph Kolumbus im Dienst der kastilischen Krone mit drei Schiffen (Niña, Pinta, Santa María) nach Westen, um einen Seeweg nach Asien zu finden. Dass die Erde eine Kugel ist, war unter gebildeten Europäern seit der Antike längst bekannt. Strittig war vielmehr der Erdumfang: Kolumbus rechnete mit einem viel zu kleinen Globus und einer stark überschätzten Ausdehnung Asiens — weshalb er die tatsächliche Strecke nach Ostasien massiv unterschätzte.',
      keyTakeaway:
        'Kolumbus bewies nicht, dass die Erde rund ist — er landete nur deshalb nicht im Desaster, weil ein zweiter Kontinent dazwischenlag.',
      sourceIds: ['src-kolu-bpb', 'src-kolu-lascasas'],
    },
    {
      id: 'kolu-card-2',
      title: 'Was aus dem Bordbuch überliefert ist — und was fehlt',
      yearLabel: '12. Oktober 1492',
      body: 'Am 12. Oktober 1492 erreichten die Schiffe eine Bahamas-Insel, die von den indigenen Taíno Guanahaní genannt wurde; bald folgten Kuba und Hispaniola. Bereits 1493 druckte Basel einen Brief über die neuen Inseln. Unser wichtigster Reisebericht — das berühmte Bordbuch — existiert jedoch nicht im Original, sondern nur als Jahrzehnte später erstellte Abschrift und Zusammenfassung des Dominikaners Bartolomé de las Casas.',
      keyTakeaway:
        'Selbst bei der bekanntesten Seereise der Weltgeschichte arbeiten Historiker mit einem verlorenen Original und bearbeiteten Abschriften.',
      uncertainty: {
        summary: 'Welche heutige Bahamas-Insel genau „Guanahaní“ war, ist bis heute umstritten.',
        details:
          'Diskutiert werden unter anderem San Salvador (Watling Island), Samana Cay und Grand Turk. Da sowohl das Original-Logbuch als auch exakte Koordinaten fehlen, lässt sich der erste Landeplatz nicht zweifelsfrei festlegen.',
        sourceIds: ['src-kolu-lascasas', 'src-kolu-bpb'],
      },
      sourceIds: ['src-kolu-lascasas', 'src-kolu-bpb'],
    },
    {
      id: 'kolu-card-3',
      title: 'Warum der Kontinent „America“ heißt',
      yearLabel: '1507',
      body: 'Kolumbus selbst blieb lange überzeugt, den Rand Asiens erreicht zu haben. Der Florentiner Seefahrer Amerigo Vespucci hingegen erkannte und propagierte in Berichten, dass es sich um eine eigenständige Landmasse („Neue Welt“) handelte. 1507 druckten Martin Waldseemüller und Matthias Ringmann in Saint-Dié die berühmte Weltkarte „Universalis Cosmographia“ und benannten den südlichen Teil erstmals „America“.',
      keyTakeaway:
        'Die Namensgebung „America“ entstand 1507 in einer europäischen Druckwerkstatt — nicht auf Kolumbus’ Schiffen.',
      sourceIds: ['src-kolu-waldsee', 'src-kolu-bpb'],
    },
    {
      id: 'kolu-card-4',
      title: '„Columbian Exchange“ und der demografische Kollaps',
      yearLabel: 'ab 1492',
      body: 'Mit der dauerhaften Verbindung beider Hemisphären begann ein globaler Austausch (Alfred W. Crosby): Kartoffel, Mais, Tomate und Kakao kamen nach Europa, Afrika und Asien; Weizen, Pferde, Rinder — aber auch Pocken und Masern — gelangten nach Amerika. Zusammen mit Ausbeutung, Zwangsarbeit und Eroberungskriegen führten die eingeschleppten Seuchen zu einem katastrophalen Bevölkerungsrückgang unter den indigenen Gesellschaften.',
      keyTakeaway:
        '1492 markiert keine harmlose „Entdeckung“ eines leeren Landes, sondern eine weltgeschichtliche Zäsur aus Austausch, Vernetzung und Gewalt.',
      uncertainty: {
        summary: 'Die genaue Einwohnerzahl Amerikas vor 1492 wird sehr unterschiedlich geschätzt.',
        details:
          'Moderne Studien nennen je nach Methode Spannen von rund 8 bis über 100 Millionen Menschen (häufig 40–60 Millionen für beide Kontinente). Entsprechend variieren auch Berechnungen der absoluten Opferzahlen des nachfolgenden Einbruchs.',
        sourceIds: ['src-kolu-crosby', 'src-kolu-bpb'],
      },
      sourceIds: ['src-kolu-crosby', 'src-kolu-lascasas', 'src-kolu-bpb'],
    },
  ],
  questions: [
    {
      id: 'kolu-q-1',
      lessonId: 'kolumbus-amerikas-1492',
      type: 'multiple_choice',
      prompt:
        'Warum rieten gelehrte Gutachter in Spanien und Portugal zunächst von Kolumbus’ Westfahrt-Plan ab?',
      options: [
        {
          id: 'a',
          text: 'Weil sie die Erde zu Recht als viel größer berechneten und den Seeweg nach Ostasien nach Westen für viel zu weit hielten.',
        },
        {
          id: 'b',
          text: 'Weil sie glaubten, die Erde sei eine flache Scheibe, an deren Rand Schiffe hinabstürzten.',
        },
        {
          id: 'c',
          text: 'Weil sie bereits vollständige Satellitenkarten des Pazifiks besaßen.',
        },
        {
          id: 'd',
          text: 'Weil im Jahr 1492 sämtliche Atlantikreisen vom Papst verboten worden waren.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Die Kugelgestalt der Erde war unter Gelehrten seit der Antike Konsens. Die Gutachter lagen rechnerisch sogar deutlich näher an der Wahrheit als Kolumbus, der den Erdumfang unterschätzt hatte.',
      sourceIds: ['src-kolu-bpb'],
      xpReward: 20,
    },
    {
      id: 'kolu-q-2',
      lessonId: 'kolumbus-amerikas-1492',
      type: 'fact_or_myth',
      prompt: 'Prüfe diese häufig erzählte Schulbuch-Geschichte:',
      statement:
        'Vor Kolumbus’ Fahrt von 1492 glaubten die meisten gebildeten Gelehrten Europas, die Erde sei eine flache Scheibe.',
      isFact: false,
      explanation:
        'Mythos. Die Kugelgestalt der Erde gehörte seit der Antike (u. a. Eratosthenes, Aristoteles, Ptolemäus) zum Standardwissen mittelalterlicher Universitäten. Die Legende vom „flacherdgläubigen Mittelalter“ wurde vor allem im 19. Jahrhundert populär.',
      sourceIds: ['src-kolu-bpb'],
      xpReward: 15,
    },
    {
      id: 'kolu-q-3',
      lessonId: 'kolumbus-amerikas-1492',
      type: 'timeline_order',
      prompt:
        'Ordne vier Daten aus der frühen Atlantik- und Kartengeschichte chronologisch.',
      items: [
        {
          id: 'tl-kolu-waldsee',
          label: 'Waldseemüllers Weltkarte mit dem Namen „America“',
          year: 1507,
          yearLabel: '1507',
        },
        {
          id: 'tl-kolu-lascasas',
          label: 'Druck von Las Casas’ Anklageschrift über die Kolonialgewalt',
          year: 1552,
          yearLabel: '1552',
        },
        {
          id: 'tl-kolu-1492',
          label: 'Landung der Flotte Kolumbus’ auf Guanahaní',
          year: 1492,
          yearLabel: '1492',
        },
        {
          id: 'tl-kolu-basel',
          label: 'Illustrierter Basler Druck von Kolumbus’ Brief',
          year: 1493,
          yearLabel: '1493',
        },
      ],
      correctOrderIds: [
        'tl-kolu-1492',
        'tl-kolu-basel',
        'tl-kolu-waldsee',
        'tl-kolu-lascasas',
      ],
      explanation:
        'Auf die Landung (Oktober 1492) folgten bereits 1493 der Basler Briefdruck, 1507 Waldseemüllers Karte und 1552 der Druck von Las Casas’ Anklageschrift.',
      sourceIds: ['src-kolu-lascasas', 'src-kolu-waldsee'],
      xpReward: 25,
    },
    {
      id: 'kolu-q-4',
      lessonId: 'kolumbus-amerikas-1492',
      type: 'year_slider',
      prompt:
        'In welchem Jahr erschien Martin Waldseemüllers Weltkarte „Universalis Cosmographia“, die erstmals den Namen „America“ druckte?',
      minYear: 1485,
      maxYear: 1545,
      correctYear: 1507,
      exactTolerance: 2,
      partialTolerance: 8,
      step: 1,
      explanation:
        '1507 — rund 15 Jahre nach Kolumbus’ erster Fahrt — veröffentlichten Martin Waldseemüller und Matthias Ringmann in Saint-Dié die große zwölfblättrige Weltkarte.',
      sourceIds: ['src-kolu-waldsee'],
      xpReward: 25,
    },
    {
      id: 'kolu-q-5',
      lessonId: 'kolumbus-amerikas-1492',
      type: 'cause_effect',
      prompt: 'Ordne jede Ursache ihrer passenden Folge zu.',
      pairs: [
        {
          id: 'ce-kolu-1',
          cause: 'Kolumbus unterschätzte den Erdumfang erheblich',
          effect: 'Er erwartete Asien dort, wo tatsächlich die Karibik lag',
        },
        {
          id: 'ce-kolu-2',
          cause: 'Dauerhafte Seeverbindungen zwischen Amerika und Afro-Eurasien',
          effect: 'Austausch von Kartoffel, Mais, Pferden und Weizen („Columbian Exchange“)',
        },
        {
          id: 'ce-kolu-3',
          cause: 'Einschleppung von Pocken und Gewalt kolonialer Eroberer',
          effect: 'Dramatischer Bevölkerungsrückgang indigener Gesellschaften',
        },
        {
          id: 'ce-kolu-4',
          cause: 'Reiseberichte Amerigo Vespuccis über eine „Neue Welt“',
          effect: 'Benennung des Kontinents als „America“ bei Waldseemüller (1507)',
        },
      ],
      explanation:
        'Die vier Paare verbinden geografische Fehlkalkulation, biologischen Austausch, koloniale Folgen und kartografische Namensgebung.',
      sourceIds: ['src-kolu-crosby', 'src-kolu-waldsee', 'src-kolu-bpb'],
      xpReward: 30,
    },
    {
      id: 'kolu-q-6',
      lessonId: 'kolumbus-amerikas-1492',
      type: 'image_choice',
      prompt:
        'Was stellt dieser frühe Basler Holzschnitt von 1493 aus dem gedruckten Brief „Epistola de insulis nuper inventis“ dar?',
      imageSrc: 'images/kolumbus-brief-1493.webp',
      imageAlt:
        'Holzschnitt aus dem Basler Druck von 1493 mit der Überschrift „Insula hyspana“: Ein Ruderboot nähert sich von einem großen Segelschiff aus einer Gruppe von Menschen am Ufer',
      imageCaption: 'Basler Holzschnitt „Insula hyspana“ (Hispaniola) aus dem Kolumbus-Brief, 1493.',
      imageAttribution: {
        credit: 'Unbekannter Holzschneider (Basel 1493)',
        license: 'Public domain',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Columbus_Letter_(Basel_1493)_Illustration_1.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Eine europäische Buchdruck-Vorstellung der Landung auf Hispaniola — kein getreues Augenzeugenbild vor Ort.',
        },
        {
          id: 'b',
          text: 'Eine präzise Seekarte mit GPS-Längengraden, angefertigt auf der Santa María.',
        },
        {
          id: 'c',
          text: 'Eine indigene Handschrift der Taíno über europäische Schiffe.',
        },
        {
          id: 'd',
          text: 'Eine Illustration zur ersten Umsegelung Australiens im Jahr 1770.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Der Basler Künstler hatte weder die Karibik noch eine Karavelle Kolumbus’ gesehen: Er zeichnete im Vordergrund eine zeitgenössische Mittelmeer-Galeere mit Rudern — ein frühes Beispiel europäischer Bildvorstellungen über die „Neue Welt“.',
      sourceIds: ['src-kolu-lascasas', 'src-kolu-bpb'],
      xpReward: 20,
    },
    {
      id: 'kolu-q-7',
      lessonId: 'kolumbus-amerikas-1492',
      type: 'cloze_chips',
      prompt: 'Ergänze den Lückentext zur Quellenlage und zum Begriff.',
      segments: [
        'Das verlorene Bordbuch kennen wir vor allem aus einer Abschrift von ',
        '; den globalen Tausch ab 1492 nannte Alfred W. Crosby „',
        '“.',
      ],
      gaps: [
        { id: 'gap-1', correctChipId: 'chip-lascasas' },
        { id: 'gap-2', correctChipId: 'chip-exchange' },
      ],
      chips: [
        { id: 'chip-lascasas', text: 'Bartolomé de las Casas' },
        { id: 'chip-exchange', text: 'Columbian Exchange' },
        { id: 'chip-magellan', text: 'Ferdinand Magellan' },
        { id: 'chip-seidenstrasse', text: 'Seidenstraße' },
        { id: 'chip-hanse', text: 'Hansebund' },
      ],
      explanation:
        'Las Casas überlieferte den wichtigsten Auszug des verlorenen Bordbuchs; Alfred W. Crosby prägte 1972 den Begriff „Columbian Exchange“ für den weltweiten Austausch von Pflanzen, Tieren und Krankheiten.',
      sourceIds: ['src-kolu-lascasas', 'src-kolu-crosby'],
      xpReward: 20,
    },
    {
      id: 'kolu-q-8',
      lessonId: 'kolumbus-amerikas-1492',
      type: 'two_bucket_sort',
      prompt: 'Sortiere die Güter nach ihrer Herkunftsrichtung im „Columbian Exchange“.',
      buckets: [
        { id: 'amerika', label: 'Aus Amerika → Europa' },
        { id: 'afro', label: 'Aus Afro-Eurasien → Amerika' },
      ],
      items: [
        { id: 'ku-s1', text: 'Kartoffel und Mais', bucketId: 'amerika' },
        { id: 'ku-s2', text: 'Tomate und Kakao', bucketId: 'amerika' },
        { id: 'ku-s3', text: 'Pferd und Rind', bucketId: 'afro' },
        { id: 'ku-s4', text: 'Weizen', bucketId: 'afro' },
        { id: 'ku-s5', text: 'Pocken und Masern', bucketId: 'afro' },
      ],
      explanation:
        'Kartoffeln, Mais, Tomaten und Kakao stammen aus den Amerikas und veränderten weltweit die Ernährung. Pferde, Rinder, Weizen sowie verheerende Infektionskrankheiten wie Pocken wurden über den Atlantik nach Westen gebracht.',
      sourceIds: ['src-kolu-crosby'],
      xpReward: 20,
    },
    {
      id: 'kolu-q-9',
      lessonId: 'kolumbus-amerikas-1492',
      type: 'pair_matching',
      prompt: 'Verbinde Person oder Ort mit der passenden Bedeutung rund um 1492.',
      leftLabel: 'Person / Ort',
      rightLabel: 'Einordnung',
      pairs: [
        { id: 'pm-ku-1', left: 'Guanahaní', right: 'Taíno-Name der ersten Lande-Insel' },
        { id: 'pm-ku-2', left: 'Martin Waldseemüller', right: 'Erster Kartendruck „America“ (1507)' },
        { id: 'pm-ku-3', left: 'Amerigo Vespucci', right: 'Berichte über eine „Neue Welt“' },
        { id: 'pm-ku-4', left: 'Bartolomé de las Casas', right: 'Abschrift Bordbuch & Kolonialkritik' },
      ],
      explanation:
        'Die vier Paare fassen indigene Ortsbezeichnung, Namensgebung des Kontinents und die entscheidende schriftliche Überlieferung zusammen.',
      sourceIds: ['src-kolu-lascasas', 'src-kolu-waldsee'],
      xpReward: 25,
    },
  ],
};
