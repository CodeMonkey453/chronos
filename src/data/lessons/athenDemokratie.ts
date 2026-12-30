import type { Lesson } from '../../types/domain.ts';

/**
 * Lektion: Demokratie in Athen und die Akropolis.
 * Alle Jahresangaben v. Chr. sind negative Ganzzahlen; Jahr 0 existiert nicht.
 */
export const ATHEN_DEMOKRATIE_LESSON: Lesson = {
  id: 'athen-demokratie',
  civilizationId: 'klassisches_griechenland',
  epochId: 'antike',
  themeId: 'rom',
  orderInCivilization: 1,
  title: 'Demokratie in Athen',
  subtitle: 'Volksversammlung, Scherbengericht und die Grenzen politischer Teilhabe',
  periodLabel: 'ca. 508–432 v. Chr.',
  estimatedMinutes: 7,
  imageSrc: 'images/parthenon-athen.webp',
  imageAlt:
    'Ansicht der Ruine des dorischen Marmortempels Parthenon auf dem Felsplateau der Athener Akropolis unter tiefblauem Himmel',
  imageAttribution: {
    credit: 'Steve Swayne',
    license: 'CC BY 2.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:The_Parthenon_in_Athens.jpg',
  },
  historicalFigure: {
    name: 'Perikles',
    role: 'Politiker und Stratege Athens',
    eraLabel: 'ca. 495–429 v. Chr.',
  },
  sources: [
    {
      id: 'src-athen-ap',
      author: 'Aristoteles / Schule des Aristoteles',
      title: 'Athenaion Politeia (Der Staat der Athener)',
      passage: 'Kap. 21–22 (Reformen des Kleisthenes und Ostrakismos)',
      yearOrPeriod: 'ca. 330–320 v. Chr.',
      note: 'Verfassungsgeschichtliche Darstellung der athenischen Institutionen und der Einführung des Scherbengerichts.',
    },
    {
      id: 'src-athen-plutarch-arist',
      author: 'Plutarch',
      title: 'Parallelbiografien: Aristeides',
      passage: 'Kap. 7',
      yearOrPeriod: 'um 100–120 n. Chr.',
      note: 'Beschreibt das Verfahren des Ostrakismos und nennt ein Gesamtquorum von 6.000 abgegebenen Stimmen (im Widerspruch zu Philochoros).',
    },
    {
      id: 'src-athen-plutarch-per',
      author: 'Plutarch',
      title: 'Parallelbiografien: Perikles',
      passage: 'Kap. 12–13',
      yearOrPeriod: 'um 100–120 n. Chr.',
      note: 'Überliefert den Streit um die Finanzierung der Akropolisbauten aus der Kasse des Attischen Seebundes sowie die Namen von Phidias, Iktinos und Kallikrates.',
    },
  ],
  briefingCards: [
    {
      id: 'athen-card-1',
      audioSrc: 'audio/card-athen-card-1.mp3',
      title: 'Kleisthenes und die neue Bürgerordnung',
      yearLabel: '508/507 v. Chr.',
      body: 'Nach dem Sturz der Peisistratiden-Tyrannis ordnete Kleisthenes die Bürgerschaft Athens neu. Statt traditioneller adliger Verwandtschaftsverbände gliederte er Attika in zehn künstliche Phylen, die jeweils Küsten-, Stadt- und Binnenlandbezirke mischten. Der Rat der 500 bereitete Beschlüsse vor, während die Volksversammlung (Ekklesia) offen über Gesetze, Krieg und Frieden abstimmte. Viele Ämter wurden per Los vergeben, um dauerhafte Machtkonzentrationen zu erschweren.',
      keyTakeaway:
        'Die athenische Demokratie entstand nicht als abstrakte Theorie, sondern aus konkreten Reformen, die adlige Machtnetze aufbrachen.',
      sourceIds: ['src-athen-ap'],
    },
    {
      id: 'athen-card-2',
      audioSrc: 'audio/card-athen-card-2.mp3',
      title: 'Ostrakismos: Verbannung auf Zeit per Tonscherbe',
      yearLabel: '5. Jh. v. Chr.',
      body: 'Um eine Rückkehr der Tyrannis zu verhindern, schufen die Athener das Scherbengericht (Ostrakismos). Einmal im Jahr konnte die Volksversammlung beschließen, eine Abstimmung abzuhalten: Bürger ritzten den Namen eines Politikers, dessen Einfluss ihnen zu groß erschien, auf eine Tonscherbe (Ostrakon). Der Betroffene musste Athen für zehn Jahre verlassen — verlor aber weder sein Bürgerrecht noch seinen Besitz. Tausende erhaltene Scherben, etwa gegen Themistokles, zeigen die Praxis unmittelbar.',
      keyTakeaway:
        'Das Scherbengericht war keine Kriminalstrafe, sondern ein politisches Sicherheitsventil zur Begrenzung übermächtiger Einzelpersonen.',
      uncertainty: {
        summary: 'Die Bedeutung des 6.000-Stimmen-Quorums ist schon in antiken Quellen widersprüchlich.',
        details:
          'Plutarch (Aristeides 7) erklärt, es mussten insgesamt mindestens 6.000 Stimmen abgegeben werden; der Verbannte sei dann derjenige mit den meisten Nennungen. Der attische Historiker Philochoros (4. Jh. v. Chr.) behauptet dagegen, mindestens 6.000 Stimmen hätten sich gegen ein und dieselbe Person richten müssen. In der modernen Forschung wird meist Plutarchs Deutung bevorzugt, sicher belegt ist sie aber nicht.',
        sourceIds: ['src-athen-plutarch-arist', 'src-athen-ap'],
      },
      sourceIds: ['src-athen-plutarch-arist', 'src-athen-ap'],
    },
    {
      id: 'athen-card-3',
      audioSrc: 'audio/card-athen-card-3.mp3',
      title: 'Demokratie für wenige: Wer ausgeschlossen blieb',
      yearLabel: 'klassisches 5. Jh. v. Chr.',
      body: 'So radikal die politische Gleichheit unter athenischen Vollbürgern war, so eng war deren Kreis gezogen. Stimmberechtigt in der Ekklesia und in den Volksgerichten waren ausschließlich erwachsene, freie Männer mit athenischem Bürgerrecht. Frauen, ortsansässige Fremde ohne Bürgerrecht (Metöken) und die große Zahl unfreier Sklaven blieben von jeder formalen Mitbestimmung ausgeschlossen.',
      keyTakeaway:
        'Die athenische Demokratie war eine direkte Bürgerdemokratie — aber gemessen an der Gesamtbevölkerung Attikas eine Minderheitenherrschaft.',
      uncertainty: {
        summary: 'Die genauen Bevölkerungszahlen im 5. Jahrhundert v. Chr. sind Schätzungen.',
        details:
          'In der Forschung werden häufig rund 30.000–50.000 erwachsene männliche Vollbürger gegenüber einer deutlich größeren Gesamtbevölkerung (inklusive Frauen, Kindern, Metöken und Sklaven) angenommen. Exakte Zählungen existieren nicht.',
        sourceIds: ['src-athen-ap'],
      },
      sourceIds: ['src-athen-ap'],
    },
    {
      id: 'athen-card-4',
      audioSrc: 'audio/card-athen-card-4.mp3',
      title: 'Perikles, der Parthenon und der Attische Seebund',
      yearLabel: '447–432 v. Chr.',
      body: 'Nach der Zerstörung älterer Heiligtümer durch die Perser (480 v. Chr.) trieb Perikles ab 447 v. Chr. den Neubau des Parthenon auf der Akropolis voran. Entworfen von den Architekten Iktinos und Kallikrates unter der Gesamtleitung des Bildhauers Phidias, wurde der Marmortempel 438 v. Chr. geweiht und bis 432 v. Chr. vollendet. Die gewaltigen Kosten führten laut Plutarch (Perikles 12–13) zu heftiger Kritik: Finanziert wurde das Bauprogramm auch mit Rücklagen der verbündeten Städte des Attischen Seebundes.',
      keyTakeaway:
        'Der Parthenon steht sowohl für den künstlerischen Höhepunkt des klassischen Athen als auch für dessen imperialen Zugriff auf Bündnisgelder.',
      sourceIds: ['src-athen-plutarch-per'],
    },
  ],
  questions: [
    {
      id: 'athen-q-1',
      lessonId: 'athen-demokratie',
      type: 'multiple_choice',
      prompt:
        'Welcher Personenkreis war im klassischen Athen (5. Jh. v. Chr.) in der Volksversammlung stimmberechtigt?',
      options: [
        {
          id: 'a',
          text: 'Ausschließlich erwachsene, freie Männer mit athenischem Bürgerrecht.',
        },
        {
          id: 'b',
          text: 'Alle freien Einwohner Attikas einschließlich Frauen und zugezogener Händler.',
        },
        {
          id: 'c',
          text: 'Alle erwachsenen Bewohner einschließlich der Sklaven.',
        },
        {
          id: 'd',
          text: 'Nur Angehörige des alten Geburtsadels mit Großgrundbesitz.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Die direkte Teilhabe war rechtlich streng auf männliche Vollbürger beschränkt. Frauen, Metöken (ansässige Nichtbürger) und Sklaven hatten kein Stimmrecht in der Ekklesia.',
      sourceIds: ['src-athen-ap'],
      xpReward: 20,
    },
    {
      id: 'athen-q-2',
      lessonId: 'athen-demokratie',
      type: 'fact_or_myth',
      prompt: 'Prüfe die folgende Aussage zum athenischen Ostrakismos:',
      statement:
        'Ein durch Ostrakismos verbannter athenischer Politiker musste die Stadt für zehn Jahre verlassen, behielt dabei aber in der Regel sein Eigentum und kehrte danach mit vollen Bürgerrechten zurück.',
      isFact: true,
      explanation:
        'Richtig. Der Ostrakismos war keine Kapitalstrafe und keine dauerhafte Enteignung, sondern eine befristete politische Ausweisung gegen übermächtige Einzelpersonen. Nach zehn Jahren (oder vorzeitiger Rückberufung) blieben Vermögen und Bürgerrecht erhalten.',
      uncertainty: {
        summary: 'Einzelheiten des Verfahrens variieren in den antiken Quellen.',
        details:
          'Auch das genaue Quorum (6.000 Stimmen insgesamt vs. 6.000 gegen eine einzige Person) ist zwischen Plutarch und Philochoros umstritten.',
        sourceIds: ['src-athen-plutarch-arist'],
      },
      sourceIds: ['src-athen-plutarch-arist', 'src-athen-ap'],
      xpReward: 15,
    },
    {
      id: 'athen-q-3',
      lessonId: 'athen-demokratie',
      type: 'timeline_order',
      prompt:
        'Ordne diese vier Ereignisse aus der Geschichte des klassischen Athen vom frühesten zum spätesten Datum.',
      items: [
        {
          id: 'tl-athen-parthenon-start',
          label: 'Baubeginn des Parthenon auf der Akropolis',
          year: -447,
          yearLabel: '447 v. Chr.',
        },
        {
          id: 'tl-athen-themistokles',
          label: 'Ostrakismos des Themistokles',
          year: -471,
          yearLabel: 'ca. 471/470 v. Chr.',
        },
        {
          id: 'tl-athen-parthenon-end',
          label: 'Abschluss der Bau- und Skulpturarbeiten am Parthenon',
          year: -432,
          yearLabel: '432 v. Chr.',
        },
        {
          id: 'tl-athen-kleisthenes',
          label: 'Reformen des Kleisthenes in Athen',
          year: -508,
          yearLabel: '508/507 v. Chr.',
        },
      ],
      correctOrderIds: [
        'tl-athen-kleisthenes',
        'tl-athen-themistokles',
        'tl-athen-parthenon-start',
        'tl-athen-parthenon-end',
      ],
      explanation:
        'Kleisthenes reformierte die Bürgerschaft 508/507 v. Chr. Der Sieger von Salamis, Themistokles, wurde um 471/470 v. Chr. per Scherbengericht verbannt. Der Parthenon entstand zwischen 447 und 432 v. Chr.',
      sourceIds: [
        'src-athen-ap',
        'src-athen-plutarch-arist',
        'src-athen-plutarch-per',
      ],
      xpReward: 25,
    },
    {
      id: 'athen-q-4',
      lessonId: 'athen-demokratie',
      type: 'year_slider',
      prompt:
        'In welchem Jahr begann der Bau des Parthenon auf der Athener Akropolis?',
      minYear: -520,
      maxYear: -400,
      correctYear: -447,
      exactTolerance: 3,
      partialTolerance: 15,
      step: 1,
      explanation:
        'Der Bau des Parthenon begann 447 v. Chr. unter der Leitung von Iktinos, Kallikrates und Phidias. Die Weihung erfolgte 438 v. Chr., der letzte bildhauerische Schmuck wurde 432 v. Chr. vollendet.',
      sourceIds: ['src-athen-plutarch-per'],
      xpReward: 25,
    },
    {
      id: 'athen-q-5',
      lessonId: 'athen-demokratie',
      type: 'cause_effect',
      prompt: 'Ordne jede Ursache ihrer passenden Folge zu.',
      pairs: [
        {
          id: 'ce-athen-1',
          cause: 'Einteilung Attikas in zehn gemischte Phylen durch Kleisthenes',
          effect: 'Schwächung traditioneller adliger Verwandtschafts- und Regionalclans',
        },
        {
          id: 'ce-athen-2',
          cause: 'Furcht der Bürgerschaft vor einer erneuten Tyrannis',
          effect: 'Einführung des Ostrakismos zur zehnjährigen Ausweisung übermächtiger Politiker',
        },
        {
          id: 'ce-athen-3',
          cause: 'Verwendung von Mitteln des Attischen Seebundes für den Parthenonbau',
          effect: 'Innenpolitische Kritik an Perikles und wachsende Spannungen mit Bündnerstädten',
        },
        {
          id: 'ce-athen-4',
          cause: 'Widerspruch zwischen Plutarch und Philochoros beim 6.000-Stimmen-Quorum',
          effect: 'Moderne Forschung markiert das genaue Abstimmungsverfahren als unsicher',
        },
      ],
      explanation:
        'Die Zuordnung verbindet Verfassungsreformen, Machtkontrolle, die Finanzierung der Akropolisbauten und quellenkritische Probleme der Überlieferung.',
      sourceIds: [
        'src-athen-ap',
        'src-athen-plutarch-arist',
        'src-athen-plutarch-per',
      ],
      xpReward: 30,
    },
    {
      id: 'athen-q-6',
      lessonId: 'athen-demokratie',
      type: 'image_choice',
      prompt:
        'Welcher politische Streit begleitete laut Plutarch (Perikles 12–13) die Errichtung dieses hier gezeigten Tempels auf der Akropolis?',
      imageSrc: 'images/parthenon-athen.webp',
      imageAlt:
        'Ruine des Marmortempels Parthenon auf der Athener Akropolis mit dorischen Säulenreihen',
      imageCaption: 'Der Parthenon auf der Akropolis in Athen (447–432 v. Chr.).',
      imageAttribution: {
        credit: 'Steve Swayne',
        license: 'CC BY 2.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:The_Parthenon_in_Athens.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Kritiker warfen Perikles vor, die gemeinsamen Gelder des Attischen Seebundes zur prachtvollen Ausschmückung Athens einzusetzen.',
        },
        {
          id: 'b',
          text: 'Die Bürgerschaft protestierte gegen den Bau eines Tempels aus gebranntem Lehmziegel.',
        },
        {
          id: 'c',
          text: 'Sparta forderte per Volksbeschluss die sofortige Verdopplung der Bauhöhe.',
        },
        {
          id: 'd',
          text: 'Der Bau war im Geheimen durch das persische Königreich finanziert worden.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Plutarch schildert, dass politische Gegner Perikles bezichtigten, die Bundeskasse für repräsentative Bauten in Athen zu nutzen. Perikles hielt dagegen, Athen schulde den Bündnern Schutz — solange es diesen garantiere, dürfe es die Überschüsse frei verwenden.',
      sourceIds: ['src-athen-plutarch-per'],
      xpReward: 20,
    },
    {
      id: 'athen-q-7',
      lessonId: 'athen-demokratie',
      type: 'image_choice',
      prompt:
        'Wozu diente diese hier abgebildete Tonscherbe mit dem eingeritzten Namen „Themistokles, [Sohn des] Neokles“?',
      imageSrc: 'images/ostrakon-athen.webp',
      imageAlt:
        'Zerbrochener runder, schwarz glasierter Keramik-Gefäßfuß (Ostrakon) mit eingeritzter altgriechischer Inschrift für Themistokles, Sohn des Neokles',
      imageCaption:
        'Attisches Ostrakon mit der Inschrift „Themistokles, Neokles’ Sohn“, Agoramuseum Athen.',
      imageAttribution: {
        credit: 'Marsyas',
        license: 'CC BY-SA 2.5',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:AGMA_Ostrakon_Th%C3%A9mistocle_2.jpg',
      },
      options: [
        {
          id: 'a',
          text: 'Als Stimmzettel beim Ostrakismos (Scherbengericht), um über eine zehnjährige Verbannung abzustimmen.',
        },
        {
          id: 'b',
          text: 'Als metallene Eintrittskarte für die Olympischen Spiele.',
        },
        {
          id: 'c',
          text: 'Als Quittung über gezahlte Schiffsmiete im Hafen von Piräus.',
        },
        {
          id: 'd',
          text: 'Als Grabbeigabe zur Kennzeichnung der Todesursache.',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Bürger nutzten zerschlagene Gefäßscherben (Ostraka) als preiswerte Stimmzettel. Auf diesem Boden eines schwarz gefirnissten Gefäßes ist der Name Themistokles eingeritzt — ein direktes Sachzeugnis für das athenische Scherbengericht.',
      uncertainty: {
        summary: 'Einzelne erhaltene Scherben lassen nicht immer erkennen, ob sie aus einer erfolgreichen Abstimmung stammen.',
        details:
          'Da mehrere Tausend Ostraka (etwa auch aus Depotfunden am Kerameikos) erhalten sind und Themistokles wiederholt nominiert wurde, lässt sich nicht jede einzelne Scherbe einem einzigen Abstimmungsjahr zweifelsfrei zuweisen.',
        sourceIds: ['src-athen-plutarch-arist', 'src-athen-ap'],
      },
      sourceIds: ['src-athen-plutarch-arist', 'src-athen-ap'],
      xpReward: 20,
    },
    {
      id: 'athen-q-8',
      lessonId: 'athen-demokratie',
      type: 'two_bucket_sort',
      prompt: 'Wer hatte in der klassischen Demokratie Athens Stimmrecht?',
      buckets: [
        { id: 'stimme', label: 'Stimmberechtigt' },
        { id: 'ausgeschlossen', label: 'Ausgeschlossen' },
      ],
      items: [
        { id: 'at-1', text: 'Erwachsene männliche Vollbürger', bucketId: 'stimme' },
        { id: 'at-2', text: 'Per Los gewählte Bürger im Rat der 500', bucketId: 'stimme' },
        { id: 'at-3', text: 'Frauen in Attika', bucketId: 'ausgeschlossen' },
        { id: 'at-4', text: 'Metöken (ortsansässige Fremde)', bucketId: 'ausgeschlossen' },
        { id: 'at-5', text: 'Versklavte Arbeitskräfte', bucketId: 'ausgeschlossen' },
      ],
      explanation:
        'Die athenische Demokratie gewährte ausschließlich erwachsenen männlichen Vollbürgern formale politische Mitbestimmung. Frauen, Metöken und Sklaven blieben ausgeschlossen.',
      sourceIds: ['src-athen-ap'],
      xpReward: 20,
    },
    {
      id: 'athen-q-9',
      lessonId: 'athen-demokratie',
      type: 'pair_matching',
      prompt: 'Verbinde jede athenische Institution mit ihrer Aufgabe.',
      leftLabel: 'Institution',
      rightLabel: 'Aufgabe',
      pairs: [
        { id: 'pm-a-1', left: 'Ekklesia', right: 'Volksversammlung der Vollbürger' },
        { id: 'pm-a-2', left: 'Rat der 500', right: 'Vorbereitung der Beschlüsse' },
        { id: 'pm-a-3', left: 'Ostrakismos', right: 'Zehnjährige Verbannung per Scherbe' },
        { id: 'pm-a-4', left: 'Phylenreform', right: 'Zehn gemischte Bezirke (Kleisthenes)' },
      ],
      explanation:
        'Kleisthenes schuf zehn gemischte Phylen, deren Vertreter im Rat der 500 die Tagesordnung der Ekklesia vorbereiteten; der Ostrakismos diente als politisches Sicherheitsventil gegen Tyrannis.',
      sourceIds: ['src-athen-ap', 'src-athen-plutarch-arist'],
      xpReward: 25,
    },
  ],
};
