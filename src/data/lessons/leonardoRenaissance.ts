import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Leonardo da Vinci und das Erkenntnisideal der Renaissance.
 */
export const LEONARDO_RENAISSANCE_LESSON: Lesson = {
  id: 'leonardo-renaissance',
  civilizationId: 'renaissance_buchdruck',
  epochId: 'fruehe_neuzeit',
  themeId: 'neuzeit',
  orderInCivilization: 2,
  title: 'Leonardo da Vinci',
  subtitle: 'Beobachtung, Proportion, Skizzenbücher und die Grenzen des Machbaren',
  periodLabel: '1452–1519 n. Chr.',
  estimatedMinutes: 7,
  historicalFigure: {
    name: 'Leonardo da Vinci',
    role: 'Maler, Zeichner, Naturforscher und Ingenieur',
    eraLabel: '1452–1519 n. Chr.',
  },
  imageSrc: 'images/leonardo-vitruv.webp',
  imageAlt:
    'Tuschzeichnung des Vitruvianischen Menschen von Leonardo da Vinci mit männlicher Figur in Kreis und Quadrat sowie Spiegelschrift-Notizen',
  imageAttribution: {
    credit: 'Leonardo da Vinci',
    license: 'Public domain',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Da_Vinci_Vitruve_Luc_Viatour.jpg',
  },
  sources: [
    {
      id: 'src-leonardo-vitruv',
      author: 'Marcus Vitruvius Pollio (Vitruv)',
      title: 'De architectura',
      passage: 'Buch III, Kap. 1, Abschnitte 1–3',
      yearOrPeriod: 'ca. 25 v. Chr.',
      note: 'Antiker Architekturtraktat; beschreibt die Proportionen des menschlichen Körpers im Zusammenhang mit Kreis und Quadrat als Grundlage harmonischer Baukunst.',
    },
    {
      id: 'src-leonardo-msb',
      author: 'Leonardo da Vinci',
      title: 'Pariser Manuskript B',
      passage: 'folio 83v (Luftschraube / „vite aerea“)',
      yearOrPeriod: 'ca. 1487–1490 n. Chr.',
      note: 'Institut de France, Paris; Skizze einer schraubenförmigen Hebevorrichtung aus gestärktem Leinen mit zugehörigen Spiegelschrift-Anmerkungen.',
    },
    {
      id: 'src-leonardo-vasari',
      author: 'Giorgio Vasari',
      title: 'Le Vite de’ più eccellenti pittori, scultori e architettori',
      passage: 'Vita di Lionardo da Vinci',
      yearOrPeriod: 'Erstausgabe 1550 / erweitert 1568 n. Chr.',
      note: 'Prägende frühe Biografie; entstand mehr als 30 Jahre nach Leonardos Tod und enthält neben verlässlichen Angaben auch anekdotische Überformungen.',
    },
  ],
  briefingCards: [
    {
      id: 'leonardo-card-1',
      audioSrc: 'audio/card-leonardo-card-1.mp3',
      title: 'Werkstattbildung statt Universität',
      yearLabel: '1452–1482 n. Chr.',
      body: 'Leonardo wurde 1452 nahe Vinci in der Toskana als unehelicher Sohn eines Notars geboren. Anders als viele humanistische Gelehrte besuchte er keine Universität und beherrschte Latein zunächst nur begrenzt; seine Bildung erwarb er in der Werkstatt Andrea del Verrocchios in Florenz. Malerei, Bronzeguss, Perspektivlehre und Mechanik gehörten dort eng zusammen. Später wirkte er unter anderem in Mailand am Hof der Sforza, in Rom und zuletzt im französischen Amboise.',
      keyTakeaway:
        'Leonardos Stärke war nicht akademische Gelehrsamkeit, sondern präzise Naturbeobachtung verbunden mit handwerklicher Zeichnung.',
      uncertainty: {
        summary: 'Sein Ruf als „unerreichtes Einzelgenie“ wurde früh literarisch überhöht.',
        details:
          'Giorgio Vasari stilisierte Leonardo in den Vite (1550/1568) über drei Jahrzehnte nach dessen Tod zu einer übermenschlichen Gestalt. Tatsächlich schöpfte Leonardo auch aus spätmittelalterlichen Handwerks-, Ingenieur- und Anatomietraditionen seiner Zeit; viele seiner Aufträge blieben zudem unvollendet.',
        sourceIds: ['src-leonardo-vasari'],
      },
      sourceIds: ['src-leonardo-vasari'],
    },
    {
      id: 'leonardo-card-2',
      audioSrc: 'audio/card-leonardo-card-2.mp3',
      title: 'Antike Texte neu vermessen: Der Vitruvianische Mensch',
      yearLabel: 'ca. 1490 n. Chr.',
      body: 'In der Renaissance griffen Künstler und Architekten antike Schriften auf, prüften sie aber zunehmend an der eigenen Anschauung. Für seinen berühmten Vitruvianischen Menschen (um 1490, heute Venedig) studierte Leonardo das dritte Buch von Vitruvs De architectura. Statt den antiken Text blind zu kopieren, maß er reale menschliche Proportionen nach und zeichnete die Figur in zwei überlagerten Haltungen: mit ausgestreckten Armen im Quadrat und mit gespreizten Gliedmaßen im Kreis.',
      keyTakeaway:
        'Renaissance bedeutete nicht bloße Nachahmung der Antike, sondern ihre kritische Überprüfung durch Messung und Zeichnung.',
      uncertainty: {
        summary: 'Exakte Datierung und ursprünglicher Anlass der Zeichnung sind nicht dokumentiert.',
        details:
          'Das Blatt (ca. 1490) wird stilistisch und durch die Schriftmerkmale in Leonardos erste Mailänder Zeit datiert; weder ein Auftraggeber noch eine zeitgenössische Werkliste sichern den genauen Entstehungsmonat.',
        sourceIds: ['src-leonardo-vitruv'],
      },
      sourceIds: ['src-leonardo-vitruv'],
    },
    {
      id: 'leonardo-card-3',
      audioSrc: 'audio/card-leonardo-card-3.mp3',
      title: 'Spiegelschrift und tausende Seiten Notizbücher',
      yearLabel: 'ca. 1480–1519 n. Chr.',
      body: 'Leonardo hinterließ tausende lose Blätter und gebundene Notizbücher zu Anatomie, Wasserbau, Optik, Geologie, Festungsbau und Flugmechanik. Er schrieb als Linkshänder meist in Spiegelschrift von rechts nach links — wohl schlicht aus praktischer Gewohnheit, um die Tinte nicht zu verwischen, kaum aus paranoider Geheimniskrämerei. Da diese Manuskripte zu Lebzeiten nicht gedruckt wurden, blieb ein Großteil seiner Natur- und Technikstudien seinen Zeitgenossen weitgehend verborgen.',
      keyTakeaway:
        'Anders als durch den Buchdruck verbreitete Werke wirkten Leonardos Notizbücher zu Lebzeiten kaum als öffentliche Wissenschaft.',
      uncertainty: {
        summary: 'Viele Skizzen waren offene Denkexperimente — keine fertigen Baupläne.',
        details:
          'Manuskripte wie das Pariser Manuskript B enthalten Entwürfe, Korrekturen und Gedankenspiele ohne abschließende Berechnung oder Praxistest. Erst im 19. und 20. Jahrhundert wurden viele Blätter systematisch ediert und der Öffentlichkeit bekannt.',
        sourceIds: ['src-leonardo-msb', 'src-leonardo-vasari'],
      },
      sourceIds: ['src-leonardo-msb', 'src-leonardo-vasari'],
    },
    {
      id: 'leonardo-card-4',
      audioSrc: 'audio/card-leonardo-card-4.mp3',
      title: 'Die Luftschraube: Faszinierende Skizze, kein Helikopter',
      yearLabel: 'ca. 1487–1490 n. Chr.',
      body: 'Auf folio 83v seines Pariser Manuskripts B skizzierte Leonardo eine konische Schraube aus mit Stärke abgedichtetem Leinen auf einem Holzgerüst. Er überlegte, dass eine sehr schnell gedrehte Schraube sich ähnlich wie ein Bohrer in die Luft „hineinschrauben“ könne. Damit erfasste er intuitiv, dass Luft ein kompressibles Medium mit Widerstand ist — baute das Gerät aber nie als flugfähige Maschine.',
      keyTakeaway:
        'Technische Vorwegnahme einer Idee ist nicht gleichbedeutend mit einer realisierten, funktionsfähigen Erfindung.',
      uncertainty: {
        summary: 'Mit damaligen Materialien und Muskelkraft wäre die Luftschraube nicht flugfähig gewesen.',
        details:
          'Die Skizze nennt weder einen leistungsstarken Motor noch eine Lösung gegen das Gegendrehmoment. Mit Holz, Draht, Leinen und menschlicher Kraft wäre die Konstruktion viel zu schwer gewesen, um abzuheben; sie ist daher als theoretische Studie einzuordnen.',
        sourceIds: ['src-leonardo-msb'],
      },
      sourceIds: ['src-leonardo-msb'],
    },
  ],
  questions: [
    {
      id: 'leonardo-q-1',
      lessonId: 'leonardo-renaissance',
      type: 'multiple_choice',
      prompt:
        'Wie verhielt sich Leonardo da Vinci beim Entwurf des Vitruvianischen Menschen (um 1490) zu seiner antiken Quelle Vitruv (De architectura III,1)?',
      options: [
        {
          id: 'a',
          text: 'Er griff Vitruvs Idee auf, prüfte die Proportionen jedoch zeichnerisch selbst und setzte Kreis und Quadrat über leicht verschobene Mittelpunkte ins Verhältnis.',
        },
        {
          id: 'b',
          text: 'Er verwarf den antiken Text vollständig und malte ohne jedes Maßsystem.',
        },
        {
          id: 'c',
          text: 'Er druckte Vitruvs Originalkapitel unverändert in einer Mainzer Gutenberg-Presse nach.',
        },
        {
          id: 'd',
          text: 'Er übernahm eine exakte Zeichnung, die Vitruv selbst im Jahr 25 v. Chr. auf Leinwand geliefert hatte.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Antike Textvorlagen waren in der Renaissance Ausgangspunkt, aber nicht mehr unantastbare Endautorität. Leonardo verband Vitruvs Proportionsangaben mit eigener Beobachtung: Der Mittelpunkt des Kreises liegt im Nabel, der des Quadrats etwas tiefer im Schambereich.',
      sourceIds: ['src-leonardo-vitruv'],
      xpReward: 20,
    },
    {
      id: 'leonardo-q-2',
      lessonId: 'leonardo-renaissance',
      type: 'fact_or_myth',
      prompt: 'Prüfe die folgende Aussage über Leonardos Flugmaschinen:',
      statement:
        'Leonardo da Vinci baute seine Luftschraube in Mailand tatsächlich nach und absolvierte damit einen kurzen bemannten Probeflug.',
      isFact: false,
      explanation:
        'Das trifft nicht zu. Die Luftschraube auf folio 83v des Pariser Manuskripts B blieb eine reine Skizze und Denkstudie. Mit den Werkstoffen des späten 15. Jahrhunderts und menschlicher Muskelkraft hätte die Konstruktion wegen des Eigengewichts und fehlender Gegenrotation nicht abheben können.',
      sourceIds: ['src-leonardo-msb'],
      xpReward: 15,
    },
    {
      id: 'leonardo-q-3',
      lessonId: 'leonardo-renaissance',
      type: 'timeline_order',
      prompt:
        'Ordne diese vier Ereignisse rund um Leonardo da Vinci in die richtige zeitliche Reihenfolge.',
      items: [
        {
          id: 'tl-leo-vasari',
          label: 'Erstausgabe von Vasaris Künstlerbiografien („Le Vite“)',
          year: 1550,
          yearLabel: '1550 n. Chr.',
        },
        {
          id: 'tl-leo-vitruv',
          label: 'Zeichnung des Vitruvianischen Menschen (ca.)',
          year: 1490,
          yearLabel: 'ca. 1490 n. Chr.',
        },
        {
          id: 'tl-leo-geburt',
          label: 'Geburt Leonardos nahe Vinci in der Toskana',
          year: 1452,
          yearLabel: '1452 n. Chr.',
        },
        {
          id: 'tl-leo-tod',
          label: 'Tod Leonardos im französischen Amboise',
          year: 1519,
          yearLabel: '1519 n. Chr.',
        },
      ],
      correctOrderIds: [
        'tl-leo-geburt',
        'tl-leo-vitruv',
        'tl-leo-tod',
        'tl-leo-vasari',
      ],
      explanation:
        'Leonardo wurde 1452 geboren. Um 1490 entstand der Vitruvianische Mensch in seiner Mailänder Zeit. Er starb 1519 in Amboise; Vasaris einflussreiche Biografie erschien erst 1550, über 30 Jahre nach Leonardos Tod.',
      uncertainty: {
        summary: 'Die Datierung des Vitruvianischen Menschen auf 1490 ist ein Näherungswert.',
        details:
          'Auch die Skizze der Luftschraube im Pariser Manuskript B wird nur auf den Zeitraum um 1487–1490 eingegrenzt.',
        sourceIds: ['src-leonardo-vitruv', 'src-leonardo-vasari'],
      },
      sourceIds: ['src-leonardo-vitruv', 'src-leonardo-vasari'],
      xpReward: 25,
    },
    {
      id: 'leonardo-q-4',
      lessonId: 'leonardo-renaissance',
      type: 'year_slider',
      prompt:
        'Um welches Jahr entstand Leonardo da Vincis Zeichnung des Vitruvianischen Menschen?',
      minYear: 1450,
      maxYear: 1550,
      correctYear: 1490,
      exactTolerance: 3,
      partialTolerance: 15,
      step: 1,
      explanation:
        'Die Forschung datiert den Vitruvianischen Menschen meist um 1490 n. Chr. in Leonardos erste Mailänder Schaffensphase (parallel zu seinen anatomischen Studien und dem Pariser Manuskript B).',
      uncertainty: {
        summary: 'Ein exaktes Tages- oder Monatsdatum ist nicht belegt.',
        details:
          'Die Einordnung „um 1490“ beruht auf Schriftvergleich, Papiermerkmalen und dem Zusammenhang mit Mailänder Architektur- und Proportionsstudien.',
        sourceIds: ['src-leonardo-vitruv'],
      },
      sourceIds: ['src-leonardo-vitruv'],
      xpReward: 25,
    },
    {
      id: 'leonardo-q-5',
      lessonId: 'leonardo-renaissance',
      type: 'cause_effect',
      prompt: 'Verbinde jede Ursache mit der passenden Folge in Leonardos Schaffen.',
      pairs: [
        {
          id: 'ce-leo-1',
          cause: 'Ausbildung in der Florentiner Werkstatt statt an der Universität',
          effect: 'Prägung durch empirische Beobachtung, Zeichnung und angewandtes Handwerk',
        },
        {
          id: 'ce-leo-2',
          cause: 'Notizbücher blieben zu Lebzeiten unveröffentlichte Manuskripte',
          effect: 'Viele naturwissenschaftliche Studien blieben der Fachwelt lange unbekannt',
        },
        {
          id: 'ce-leo-3',
          cause: 'Fehlende leichte Motoren und zu schwere Werkstoffe um 1490',
          effect: 'Skizzen wie die Luftschraube waren theoretisch anregend, aber praktisch nicht flugfähig',
        },
        {
          id: 'ce-leo-4',
          cause: 'Biografie Vasaris entstand erst über 30 Jahre nach Leonardos Tod',
          effect: 'Stark idealisierte Darstellung mit teils unbelegten Anekdoten',
        },
      ],
      explanation:
        'Eine quellenkritische Sicht trennt Leonardos historische Arbeitsbedingungen klar vom späteren Mythos des allmächtigen Einzelgenies.',
      sourceIds: [
        'src-leonardo-vitruv',
        'src-leonardo-msb',
        'src-leonardo-vasari',
      ],
      xpReward: 30,
    },
    {
      id: 'leonardo-q-6',
      lessonId: 'leonardo-renaissance',
      type: 'image_choice',
      prompt:
        'Welches Renaissance-Verständnis von Wissen veranschaulicht Leonardos „Vitruvianischer Mensch“?',
      imageSrc: 'images/leonardo-vitruv.webp',
      imageAlt:
        'Tuschzeichnung des Vitruvianischen Menschen von Leonardo da Vinci mit männlicher Figur in Kreis und Quadrat sowie handschriftlichen Spiegelschrift-Texten',
      imageCaption: 'Leonardo da Vinci, Vitruvianischer Mensch (ca. 1490, Gallerie dell’Accademia, Venedig)',
      imageAttribution: {
        credit: 'Leonardo da Vinci',
        license: 'Public domain',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Da_Vinci_Vitruve_Luc_Viatour.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Die Verbindung antiker Texte (Vitruv) mit eigener Beobachtung, Geometrie und präziser Naturstudie in Wort und Zeichnung.',
        },
        {
          id: 'b',
          text: 'Den vollständigen Bruch mit jeglicher Geometrie zugunsten abstrakter Farbflächen.',
        },
        {
          id: 'c',
          text: 'Eine amtliche Bauzeichnung für eine gotische Kathedralfassade in Chartres.',
        },
        {
          id: 'd',
          text: 'Einen gedruckten Bilderbogen aus Gutenbergs Mainzer Offizin von 1455.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Die Zeichnung verbindet die Proportionen aus Vitruvs De architectura (III,1) mit Leonardos eigenen Messungen und Erläuterungen in Spiegelschrift. Kunst, Mathematik und Naturbeobachtung greifen als Einheit ineinander.',
      sourceIds: ['src-leonardo-vitruv'],
      xpReward: 20,
    },
    {
      id: 'leonardo-q-7',
      lessonId: 'leonardo-renaissance',
      type: 'image_choice',
      prompt:
        'Wie ist diese Skizze der „Luftschraube“ aus Leonardos Pariser Manuskript B (folio 83v) historisch korrekt einzuordnen?',
      imageSrc: 'images/leonardo-flugmaschine.webp',
      imageAlt:
        'Skizze der Luftschraube von Leonardo da Vinci mit spiralförmigem Rotor über einem konischen Gerüst und Spiegelschrift-Notizen',
      imageCaption: 'Luftschraube aus dem Pariser Manuskript B, fol. 83v (ca. 1487–1490)',
      imageAttribution: {
        credit: 'Leonardo da Vinci',
        license: 'Public domain',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Leonardo_da_Vinci_helicopter.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Als ungebaute, theoretisch interessante Skizze über Luftwiderstand — nicht als praktisch flugfähige Erfindung seiner Zeit.',
        },
        {
          id: 'b',
          text: 'Als Konstruktionszeichnung eines erfolgreich in Mailand eingesetzten Passagierhubschraubers.',
        },
        {
          id: 'c',
          text: 'Als Druckstock für eine frühneuzeitliche Spindelpresse nach Jost Amman.',
        },
        {
          id: 'd',
          text: 'Als Bauplan einer drehbaren Windmühle zur Bewässerung in Vinci.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Die Skizze zeigt ein spiralförmiges Gestell aus gestärktem Leinen, das nach Leonardos Überlegung Luft verdichten sollte. Sie dokumentiert seine Beschäftigung mit Aerodynamik, blieb jedoch ein Denkmodell ohne damaligen Antrieb und ohne gebauten Prototyp.',
      uncertainty: {
        summary: 'Skizzenblatt ohne gesicherten Praxistest.',
        details:
          'Es existieren keine Quellenbelege für den Bau oder Test der Luftschraube zu Leonardos Lebzeiten.',
        sourceIds: ['src-leonardo-msb'],
      },
      sourceIds: ['src-leonardo-msb'],
      xpReward: 20,
    },
    {
      id: 'leonardo-q-8',
      lessonId: 'leonardo-renaissance',
      type: 'odd_one_out',
      prompt: 'Welcher Punkt passt nicht zu den historisch belegten Arbeitsfeldern Leonardo da Vincis?',
      categoryHint: 'Skizzen & Wirkungsbereiche (um 1480–1519)',
      options: [
        { id: 'a', text: 'Anatomische Zeichnungen' },
        { id: 'b', text: 'Festungs- und Wasserbau' },
        { id: 'c', text: 'Notizbücher in Spiegelschrift' },
        { id: 'd', text: 'Erfindung der Dampflokomotive' },
      ],
      oddOptionId: 'd',
      explanation:
        'Anatomie, Wasser- und Festungsbau sowie seine Spiegelschrift-Notizen sind in erhaltenen Manuskripten dokumentiert. Die Dampflokomotive entstand erst im frühen 19. Jahrhundert (u. a. Trevithick und Stephenson).',
      sourceIds: ['src-leonardo-msb', 'src-leonardo-vasari'],
      xpReward: 20,
    },
  ],
};
