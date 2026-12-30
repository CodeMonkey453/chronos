import type { TopicMediaPack, TopicPath } from '../../types/index.ts';

const AI_DISCLOSURE =
  'KI-produziert auf Basis der Chronos-Quellen (kein historisches Originaldokument)';

/**
 * Übergeordnetes Themen-Paket „Antike im Überblick“ (NotebookLM-Pilot).
 * Erscheint ausschließlich auf Themen-Pfade-Übersicht bzw. als Querverweis —
 * niemals auf einzelnen Lektionskarten oder Stationen.
 */
export const ANTIKE_OVERVIEW_MEDIA: TopicMediaPack = {
  id: 'media-antike-ueberblick',
  title: 'Antike im Überblick',
  subtitle: 'Pyramiden, Caesar und Pompeji im kompakten Faktencheck',
  status: 'available',
  audio: {
    src: 'audio/podcasts/antike-ueberblick.mp3',
    durationLabel: '6:07',
    fileSizeLabel: '2,8 MiB',
  },
  video: {
    src: 'media/antike-ueberblick.mp4',
    durationLabel: '6:52',
    fileSizeLabel: '10,7 MiB',
    posterSrc: 'images/antike-ueberblick-poster.webp',
  },
  summaryBullets: [
    'Pyramiden von Gizeh: Großbaustelle organisierter Arbeiterteams — keine Sklavenkolonnen-Legende.',
    'Caesar am Rubikon: Rechtliche Grenze Italiens; berühmtes Zitat fehlt in Caesars eigenem Bellum Civile.',
    'Pompeji & Vesuv 79 n. Chr.: Kohleinschrift und Herbstbefunde stellen das August-Datum infrage.',
  ],
  sources: [
    {
      id: 'src-ov-caesar',
      author: 'Gaius Iulius Caesar / Sueton / Plutarch',
      title: 'Bellum Civile 1,7–8; Divus Iulius 32; Caesar 32',
      yearOrPeriod: '1. Jh. v. Chr. – 2. Jh. n. Chr.',
      note: 'Quellenvergleich zum Rubikon-Übergang 49 v. Chr.',
    },
    {
      id: 'src-ov-plinius',
      author: 'Plinius der Jüngere / Parco Archeologico di Pompei',
      title: 'Epistulae 6,16 & 6,20; Kohleinschrift Regio V',
      yearOrPeriod: 'ca. 106 n. Chr. / 2018',
      note: 'Grundlage der Datierungsdebatte zum Vesuvausbruch 79 n. Chr.',
    },
  ],
  quizPathId: 'roemisches-reich',
  aiDisclosure: AI_DISCLOSURE,
};

export const ROEMER_MEDIA_PACK: TopicMediaPack = {
  id: 'media-roemer',
  title: 'Die Römer — Hörfolge & Erklärvideo',
  subtitle: 'Kompaktes Themen-Paket (Ziel: 5–7 Min., NotebookLM Länge „Kurz“)',
  status: 'in_preparation',
  preparationNote:
    'Hörfolge zu den Römern in Vorbereitung — die Quellenbasis ist für alle 6 Stationen erstellt.',
  expectedDropPaths: {
    audio: 'audio/podcasts/roemer-ueberblick.mp3',
    video: 'media/roemer-ueberblick.mp4',
  },
  summaryBullets: [
    'Gründung & Republik: Hügelsiedlungen statt Gründung an einem Tag; geschriebenes Recht (Zwölftafeln).',
    'Hannibal & Punische Kriege: Cannae, Fabianische Taktik, Zama und der Mythos vom Salz.',
    'Caesar, Augustus, Pompeji & Limes: Vom Bürgerkrieg bis zum langen Wandel nach 476 n. Chr.',
  ],
  sources: [
    {
      id: 'src-rommed-liv',
      author: 'Titus Livius / Polybios / Augustus',
      title: 'Ab urbe condita; Historien; Res Gestae Divi Augusti',
      yearOrPeriod: '2. Jh. v. Chr. – 1. Jh. n. Chr.',
    },
    {
      id: 'src-rommed-bpb',
      author: 'bpb / Deutsche Limeskommission',
      title: 'Römische Republik, Limes und Spätantike bis 476',
      yearOrPeriod: 'aktuelle Fachdarstellungen',
    },
  ],
  quizPathId: 'roemisches-reich',
  aiDisclosure: AI_DISCLOSURE,
};

/**
 * Alle 8 Themen-Pfade (gruppieren alle 27 Lektionen per ID ohne Kopien).
 * Jede Lektion ist sofort im Duolingo-Schach-Modus spielbar; kein Pfad ist gesperrt.
 */
export const TOPIC_PATHS: readonly TopicPath[] = [
  {
    id: 'ur-fruehgeschichte',
    title: 'Ur- & Frühgeschichte',
    subtitle: 'Eiszeitkunst, frühe Heiligtümer und Sesshaftigkeit',
    periodLabel: 'ca. 35.000–800 v. Chr.',
    epochId: 'fruehgeschichte',
    themeId: 'aegypten',
    coverImageSrc: 'images/lascaux-hoehle.webp',
    coverImageAlt: 'Eiszeitliche Höhlenmalereien aus Lascaux',
    summary:
      'Von den ersten großen Bilderwelten der Eiszeit über die Steinpfeiler von Göbekli Tepe bis zu Ackerbau, Viehzucht und Kupferzeit.',
    expansionNote: 'Wird weiter ausgebaut',
    bossMixQuestionCount: 6,
    stations: [
      {
        lessonId: 'lascaux-hoehlenkunst',
        teaser: 'Farben, Perspektiven und die Frage nach dem Sinn eiszeitlicher Tierbilder.',
        rewardArtifactIds: ['art-venus-willendorf'],
      },
      {
        lessonId: 'goebekli-tepe',
        teaser: 'Monolithische Pfeileranlagen, errichtet noch vor Keramik und voll entwickeltem Ackerbau.',
        rewardArtifactIds: ['art-goebekli-pfeiler'],
      },
      {
        lessonId: 'neolithische-revolution',
        teaser: 'Wie dauerhafte Siedlungen, Getreideanbau und Metallfunde das Leben umbauten.',
        rewardArtifactIds: ['art-oetzi-rekonstruktion'],
      },
    ],
  },
  {
    id: 'aegypten-griechenland',
    title: 'Altes Ägypten & Griechenland',
    subtitle: 'Pyramidenbau am Nil und frühe Demokratie in Athen',
    periodLabel: 'ca. 2700–323 v. Chr.',
    epochId: 'antike',
    themeId: 'aegypten',
    coverImageSrc: 'images/gizeh-pyramiden.webp',
    coverImageAlt: 'Die Pyramiden von Gizeh am westlichen Nilufer',
    summary:
      'Zwei prägende Kulturen des östlichen Mittelmeerraums im kompakten Einstieg — später erweiterbar um Mesopotamien und Alexander den Großen.',
    expansionNote: 'Wird weiter ausgebaut',
    bossMixQuestionCount: 6,
    linkedOverviewMediaId: ANTIKE_OVERVIEW_MEDIA.id,
    stations: [
      {
        lessonId: 'aegypten-pyramiden',
        teaser: 'Logistik, Arbeiterdörfer und Schriftquellen statt moderner Sklaven-Klischees.',
        rewardArtifactIds: ['art-stein-von-rosette'],
      },
      {
        lessonId: 'athen-demokratie',
        teaser: 'Volksversammlung, Scherbengericht und wer von der direkten Demokratie ausgeschlossen blieb.',
        rewardArtifactIds: ['art-ostrakon-themistokles'],
      },
    ],
  },
  {
    id: 'roemisches-reich',
    title: 'Das Römische Reich',
    subtitle: 'Von den Hügeln am Tiber über Hannibal und Caesar bis 476 n. Chr.',
    periodLabel: 'ca. 753 v. Chr. – 476 n. Chr.',
    epochId: 'antike',
    themeId: 'rom',
    coverImageSrc: 'images/rom-forum-romanum.webp',
    coverImageAlt: 'Ruinen des Forum Romanum in Rom bei Abendsonne',
    summary:
      'Unser erster voll ausgebauter Themen-Pfad: 6 Etappen mit kurzen Impulsen, allen Übungstypen, Entscheidungsszenen aus der Ich-Perspektive, Alltagsfakten und Kapitel-Boss-Mix.',
    isFeatured: true,
    bossMixQuestionCount: 8,
    media: ROEMER_MEDIA_PACK,
    stations: [
      {
        lessonId: 'rom-gruendung-republik',
        stationTitle: 'Gründung & Republik',
        teaser: 'Romulus-Mythos vs. Archäologie, zwei Konsuln und die zwölf Gesetzestafeln.',
        rewardArtifactIds: ['art-elefanten-denar'],
        everydayFact: {
          id: 'fact-rom-zwolftafel',
          title: 'Recht auf dem Marktplatz',
          body: 'Nach der Tradition wurden die Zwölftafeln öffentlich auf dem Forum aufgestellt, damit einfache Bürger Regeln nicht mehr nur vom Adel erfragen mussten.',
          source: {
            id: 'src-fact-rom-12',
            author: 'Bundeszentrale für politische Bildung (bpb)',
            title: 'Römische Republik: Verfassung und Zwölftafelgesetz',
            yearOrPeriod: 'aktuelle Darstellung',
          },
          uncertainty: {
            summary: 'Die originalen Bronzetafeln sind verloren.',
            details: 'Ihr Wortlaut ist nur bruchstückhaft in Zitaten späterer antiker Autoren erhalten.',
          },
        },
        dilemma: {
          id: 'dil-rom-staende',
          stationLessonId: 'rom-gruendung-republik',
          title: 'Auszug oder Verhandlung?',
          roleLabel: 'Du bist ein plebejischer Handwerker in Rom, 494/451 v. Chr.',
          situation:
            'Die Schulden drücken, die Patrizier kennen die ungeschriebenen Gesetze allein, und wieder ruft der Senat zum Kriegsdienst. Wie würdest du reagieren?',
          options: [
            {
              id: 'auszug',
              label: 'Mit den anderen Plebejern gemeinsam die Arbeit niederlegen und ausziehen (secessio)',
              perspective: 'Druckmittel durch Verweigerung',
              historicalOutcome:
                'Genau so zwangen Plebejer den Senat historisch zu Zugeständnissen — u. a. zum Schutzamt der Volkstribunen.',
            },
            {
              id: 'recht',
              label: 'Verhandeln und zuerst schriftliche, öffentlich sichtbare Gesetze fordern',
              perspective: 'Institutioneller Ausgleich',
              historicalOutcome:
                'Dieses Ziel mündete um 451/450 v. Chr. in das Zwölftafelgesetz: kein mildes, aber ein nachprüfbares Recht.',
            },
            {
              id: 'bleiben',
              label: 'Aus Angst vor äußeren Feinden zunächst stillschweigend weiterdienen',
              perspective: 'Vorrang äußerer Sicherheit',
              historicalOutcome:
                'Einzelne Bürger sorgten sich um Rom — doch ohne kollektiven Druck blieb die politische Benachteiligung der Plebejer lange bestehen.',
            },
          ],
          historicalContext:
            'Über rund zwei Jahrhunderte (Ständekämpfe) erreichten Plebejer schrittweise eigene Schutzbeamte, schriftliches Recht und Zugang zu Spitzenämtern.',
          sources: [
            {
              id: 'src-dil-rom-1',
              author: 'Titus Livius',
              title: 'Ab urbe condita',
              passage: 'Bücher 2–3',
              yearOrPeriod: 'spätes 1. Jh. v. Chr.',
            },
            {
              id: 'src-dil-rom-1b',
              author: 'bpb',
              title: 'Römische Republik: Senat und Ständekämpfe',
            },
          ],
        },
      },
      {
        lessonId: 'rom-hannibal-punische-kriege',
        stationTitle: 'Hannibal & die Punischen Kriege',
        teaser: 'Alpenübergang, Cannae und warum Rom die zäheste Gegenstrategie wählte.',
        rewardArtifactIds: ['art-elefanten-denar'],
        everydayFact: {
          id: 'fact-rom-salz',
          title: 'Kein Salz in der Erde Karthagos',
          body: 'Der dramatische Bericht, Rom habe 146 v. Chr. Salz auf die Ruinen Karthagos gestreut, taucht in keiner antiken Quelle auf — später baute Rom selbst dort eine große Hafenstadt.',
          source: {
            id: 'src-fact-ridley',
            author: 'Ronald T. Ridley',
            title: 'To Be Taken with a Pinch of Salt: The Destruction of Carthage',
            passage: 'Classical Philology 81 (1986), S. 140–146',
            yearOrPeriod: '1986',
          },
        },
        dilemma: {
          id: 'dil-rom-cannae',
          stationLessonId: 'rom-hannibal-punische-kriege',
          title: 'Nach der Niederlage bei Cannae',
          roleLabel: 'Du sitzt im römischen Senat, Spätsommer 216 v. Chr.',
          situation:
            'Hannibal hat gerade ein riesiges römisches Heer eingekesselt. Italienische Städte wanken. Welchen Kurs unterstützt du?',
          options: [
            {
              id: 'hinhalten',
              label: 'Offene Schlachten meiden und Hannibals Versorgung langsam stören',
              perspective: 'Fabianische Ausdauer-Strategie',
              historicalOutcome:
                'Diese Geduld brachte Quintus Fabius Maximus zunächst Spott („Zauderer“) ein, verhinderte aber neue Vernichtungsschlachten.',
            },
            {
              id: 'gegenangriff',
              label: 'Rasch ein neues Heer aufstellen und den Krieg später nach Nordafrika tragen',
              perspective: 'Strategische Verlagerung',
              historicalOutcome:
                'Genau diese Option setzte Scipio ab 204 v. Chr. erfolgreich um und zwang Karthago 202 v. Chr. zur Schlacht bei Zama.',
            },
            {
              id: 'frieden',
              label: 'Sofort einen Kompromissfrieden mit Hannibal schließen',
              perspective: 'Schadensbegrenzung nach Verlusten',
              historicalOutcome:
                'Viele Zeitgenossen hätten dies erwartet — doch der Senat lehnte Verhandlungen demonstrativ ab und mobilisierte weitere Jahrgänge.',
            },
          ],
          historicalContext:
            'Durch eine Mischung aus Ermattungsstrategie in Italien, enormer Rekrutierung und Scipios Afrika-Feldzug wendete Rom den Krieg trotz Cannae.',
          sources: [
            {
              id: 'src-dil-rom-2',
              author: 'Polybios',
              title: 'Historien',
              passage: 'Bücher 3 und 15',
              yearOrPeriod: '2. Jh. v. Chr.',
            },
          ],
        },
      },
      {
        lessonId: 'caesar-rubikon',
        stationTitle: 'Caesar & der Fall der Republik',
        teaser: 'Grenzübertritt am Rubikon, Bürgerkrieg und Caesars eigener Bericht.',
        rewardArtifactIds: ['art-elefanten-denar'],
        everydayFact: {
          id: 'fact-rom-kalender',
          title: 'Warum der Januar damals im Herbst lag',
          body: 'Der alte römische Mond-Sonnen-Kalender lief der Sonne weit hinterher — erst Caesars Julianischer Kalender ordnete die Jahreszeiten neu.',
          source: {
            id: 'src-fact-sueton',
            author: 'Sueton',
            title: 'Divus Iulius',
            passage: 'Kap. 40 (Kalenderreform)',
            yearOrPeriod: 'ca. 120 n. Chr.',
          },
        },
        dilemma: {
          id: 'dil-rom-rubikon',
          stationLessonId: 'caesar-rubikon',
          title: 'Am Ufer des Rubikon',
          roleLabel: 'Du bist ein Stabsoffizier in Caesars Lager, Januar 49 v. Chr.',
          situation:
            'Der Senat fordert die Entlassung der Legionen. Ein Überschreiten der Grenze Italiens bedeutet offenen Bürgerkrieg. Was rätst du?',
          options: [
            {
              id: 'marsch',
              label: 'Schnell vorrücken, um dem Gegner keine Zeit zur Sammlung zu lassen',
              perspective: 'Militärische Initiative',
              historicalOutcome:
                'Caesar setzte tatsächlich auf Tempo und überrumpelte Italien, bevor Pompeius eine Verteidigung aufbauen konnte.',
            },
            {
              id: 'verhandeln',
              label: 'Weiter verhandeln und auf gegenseitige Abrüstung bestehen',
              perspective: 'Wahrung des Rechtsfriedens',
              historicalOutcome:
                'Beide Seiten stellten Forderungen — doch gegenseitiges Misstrauen ließ die diplomatischen Gespräche scheitern.',
            },
            {
              id: 'abwarten',
              label: 'In der Provinz warten und keinen ersten Regelbruch begehen',
              perspective: 'Legitimität vor Vorteil',
              historicalOutcome:
                'Politisch hätte dies Caesars Lager moralisch gestärkt, militärisch aber seinen Gegnern wertvolle Monate verschafft.',
            },
          ],
          historicalContext:
            'Caesar rückte über den Grenzfluss nach Ariminum vor. Der folgende Bürgerkrieg zerstörte die alte Senatsherrschaft dauerhaft.',
          sources: [
            {
              id: 'src-dil-rom-3',
              author: 'Gaius Iulius Caesar',
              title: 'Bellum Civile',
              passage: '1,7–8',
              yearOrPeriod: 'ca. 49–45 v. Chr.',
            },
            {
              id: 'src-dil-rom-3b',
              author: 'Sueton',
              title: 'Divus Iulius',
              passage: 'Kap. 32',
              yearOrPeriod: 'ca. 120 n. Chr.',
            },
          ],
        },
      },
      {
        lessonId: 'rom-augustus-kaiserzeit',
        stationTitle: 'Augustus, Kaiserzeit & Alltag',
        teaser: 'Principat, Insulae, Thermopolia und „Brot und Spiele“.',
        rewardArtifactIds: ['art-augustus-prima-porta'],
        everydayFact: {
          id: 'fact-rom-fastfood',
          title: 'Warmes Essen direkt an der Straße',
          body: 'Weil viele obere Mietwohnungen (Insulae) aus Brandgefahr keine eigene Küche besaßen, holten sich Bewohner warme Speisen und Wein an gemauerten Garküchen (Thermopolia).',
          source: {
            id: 'src-fact-ostia',
            author: 'Parco Archeologico di Ostia Antica',
            title: 'Thermopolium der Via di Diana',
            yearOrPeriod: '2. Jh. n. Chr.',
          },
        },
        dilemma: {
          id: 'dil-rom-augustus',
          stationLessonId: 'rom-augustus-kaiserzeit',
          title: 'Frieden gegen Mitbestimmung?',
          roleLabel: 'Du bist ein wohlhabender Bürger in Rom, 27 v. Chr.',
          situation:
            'Nach Jahrzehnten voller Bürgerkriege bietet Octavian (Augustus) Ruhe und Ordnung — behält aber faktisch das Heer und die letzte Entscheidung. Wie blickst du darauf?',
          options: [
            {
              id: 'frieden',
              label: 'Die stabile Ordnung begrüßen und die republikanische Fassade akzeptieren',
              perspective: 'Wunsch nach Ruhe und Handel',
              historicalOutcome:
                'Viele Zeitgenossen waren kriegsmüde und stützten Augustus’ Neuordnung als Grundlage der Pax Romana.',
            },
            {
              id: 'skepsis',
              label: 'Die Machtbündelung kritisch beobachten, aber offen keinen neuen Krieg riskieren',
              perspective: 'Pragmatische Zurückhaltung',
              historicalOutcome:
                'Ein Großteil des Senats arrangierte sich genau so mit dem Principat — offene Opposition blieb die Ausnahme.',
            },
            {
              id: 'freiheit',
              label: 'Trotz der Gefahr die alte, geteilte Senatsherrschaft zurückfordern',
              perspective: 'Republikanische Überzeugung',
              historicalOutcome:
                'Das Streben nach der alten libertas lebte in Schriften fort, setzte sich politisch jedoch nicht mehr durch.',
            },
          ],
          historicalContext:
            'Augustus sicherte den inneren Frieden, beendete damit aber faktisch die offene Machtkonkurrenz der Republik.',
          sources: [
            {
              id: 'src-dil-rom-4',
              author: 'Augustus',
              title: 'Res Gestae Divi Augusti',
              passage: 'Kap. 34',
              yearOrPeriod: '14 n. Chr.',
            },
            {
              id: 'src-dil-rom-4b',
              author: 'Juvenal',
              title: 'Satiren',
              passage: '10,81',
              yearOrPeriod: 'frühes 2. Jh. n. Chr.',
            },
          ],
        },
      },
      {
        lessonId: 'pompeji-vesuv',
        stationTitle: 'Pompeji & Leben am Vesuv',
        teaser: 'Eine lebendige Baustelle, Plinius’ Briefe und das Rätsel ums genaue Datum.',
        rewardArtifactIds: ['art-alexandermosaik'],
        everydayFact: {
          id: 'fact-rom-pompeji-bau',
          title: 'Pompeji war voller Handwerker',
          body: 'Schon 62 n. Chr. hatte ein Erdbeben die Stadt getroffen. Beim Vesuvausbruch 79 n. Chr. standen viele Wände noch im Umbau — etwa mit jener Kohleinschrift, die heute auf den Herbst hinweist.',
          source: {
            id: 'src-fact-pomp',
            author: 'Parco Archeologico di Pompei',
            title: 'Dokumentation Regio V (Casa con giardino)',
            yearOrPeriod: 'Oktober 2018',
          },
        },
        dilemma: {
          id: 'dil-rom-vesuv',
          stationLessonId: 'pompeji-vesuv',
          title: 'Asche über dem Golf',
          roleLabel: 'Du wohnst am Stadtrand Pompejis, Herbst 79 n. Chr.',
          situation:
            'Seit Stunden rieseln Bimssteine herab, die Dächer knacken unter dem Gewicht, und im Hafen herrscht dichtes Gedränge. Bleibst du oder gehst du?',
          options: [
            {
              id: 'flucht',
              label: 'Sofort zu Fuß Richtung Küste oder Hinterland aufbrechen',
              perspective: 'Vorrang für nacktes Überleben',
              historicalOutcome:
                'Wer früh vor den pyroklastischen Strömen aufbrach, hatte die beste Chance — viele flohen tatsächlich noch rechtzeitig.',
            },
            {
              id: 'schutz',
              label: 'Im stabilen Keller auf das Abklingen des Steinregens warten',
              perspective: 'Schutz vor fallendem Bimsstein',
              historicalOutcome:
                'Gegen den Bimsstein halfen feste Gewölbe kurzzeitig, doch gegen die späteren heißen Ascheströme boten sie kaum Rettung.',
            },
            {
              id: 'besitz',
              label: 'Zuerst Geld, Urkunden und Hausrat sichern und dann erst losziehen',
              perspective: 'Angst vor völligem Verlust',
              historicalOutcome:
                'Archäologische Funde belegen, dass viele Flüchtende Münzen und Wertgegenstände mit sich trugen — manche verloren dabei entscheidende Zeit.',
            },
          ],
          historicalContext:
            'Plinius’ Briefe beschreiben das mehrphasige Geschehen aus der Sicht von Misenum; ein Großteil der Bevölkerung entkam vermutlich vor den tödlichen Strömen.',
          sources: [
            {
              id: 'src-dil-rom-5',
              author: 'Plinius der Jüngere',
              title: 'Epistulae',
              passage: '6,16 und 6,20',
              yearOrPeriod: 'ca. 106–107 n. Chr.',
            },
          ],
        },
      },
      {
        lessonId: 'rom-limes-ende-westreich',
        stationTitle: 'Limes, Krise & Ende des Westreichs',
        teaser: 'Offene Kontrollgrenze, Konstantinopel und der lange Wandel bis 476 n. Chr.',
        rewardArtifactIds: ['art-limes-wachturm'],
        everydayFact: {
          id: 'fact-rom-limes-handel',
          title: 'Zollstelle mitten im Grenzwald',
          body: 'Am Obergermanisch-Raetischen Limes kreuzten regelmäßig Händler, Handwerker und Reisende — römische Münzen und Keramik finden sich weit außerhalb der Grenze.',
          source: {
            id: 'src-fact-limes',
            author: 'Deutsche Limeskommission',
            title: 'Der Obergermanisch-Raetische Limes',
            yearOrPeriod: 'aktuelle Fachdokumentation',
          },
        },
        dilemma: {
          id: 'dil-rom-limes',
          stationLessonId: 'rom-limes-ende-westreich',
          title: 'Entscheidung am Grenzposten',
          roleLabel: 'Du bist Kommandant eines kleinen Limes-Kastells, ca. 230 n. Chr.',
          situation:
            'Vor der Palisade warten einerseits Händler mit Vieh und Bernstein, andererseits melden Späher bewaffnete Gruppen in der Ferne. Wie handelst du?',
          options: [
            {
              id: 'kontrolle',
              label: 'Händler kontrolliert passieren lassen und Signalfeuer für die Nachbartürme bereithalten',
              perspective: 'Zoll und Wachsamkeit verbinden',
              historicalOutcome:
                'Genau diese doppelte Aufgabe — Verkehr steuern und früh warnen — entsprach dem Alltagskonzept des Limes.',
            },
            {
              id: 'sperre',
              label: 'Den Übergang vorübergehend schließen und Boten an das Hauptkastell senden',
              perspective: 'Sicherheit vor Handel',
              historicalOutcome:
                'Bei konkreten Warnungen wurden Tore gesichert; ein dauerhaftes Abschotten hätte jedoch den regionalen Grenzhandel getroffen.',
            },
            {
              id: 'verhandeln',
              label: 'Gespräche mit lokalen Anführern jenseits der Linie suchen',
              perspective: 'Diplomatie an der Grenze',
              historicalOutcome:
                'Diplomatie, Bündnisse und Geschenke spielten an den römischen Grenzen oft eine größere Rolle als offene Schlachten.',
            },
          ],
          historicalContext:
            'Als sich die Krisen im 3. Jh. häuften, gab Rom den vorgeschobenen Limes um 260 n. Chr. auf; der Schwerpunkt des Reiches verlagerte sich später nach Osten.',
          sources: [
            {
              id: 'src-dil-rom-6',
              author: 'Deutsche Limeskommission',
              title: 'Der Obergermanisch-Raetische Limes',
            },
            {
              id: 'src-dil-rom-6b',
              author: 'bpb',
              title: 'Spätantike, Reichsteilung 395 und das Jahr 476',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'mittelalter',
    title: 'Mittelalter',
    subtitle: 'Frankenreich, Wikinger, Kathedralen und die Pestwelle',
    periodLabel: 'ca. 500–1500 n. Chr.',
    epochId: 'mittelalter',
    themeId: 'mittelalter',
    coverImageSrc: 'images/chartres-kathedrale.webp',
    coverImageAlt: 'Gotische Kathedrale von Chartres mit Türmen und Strebewerk',
    summary:
      'Zwischen Herrschaftsreformen, Fernhandelsfahrten, aufstrebenden Bürgerstädten und tiefen Krisen — künftig ausbaubar um Seidenstraße und Hanse.',
    bossMixQuestionCount: 7,
    stations: [
      {
        lessonId: 'karl-der-grosse',
        teaser: 'Kaiserkrönung 800, Bildungsreformen und die Grenzen von Einhards Biografie.',
        rewardArtifactIds: ['art-silberdenar-karl'],
      },
      {
        lessonId: 'wikinger-seefahrt',
        teaser: 'Klinkerschiffe, Handel im Norden und warum Hörnerhelme eine Erfindung sind.',
        rewardArtifactIds: ['art-oseberg-schiff'],
      },
      {
        lessonId: 'hochmittelalter-kathedralen',
        teaser: 'Spitzbogen, Strebewerk und die Bauhütten wachsender Städte.',
        rewardArtifactIds: [],
      },
      {
        lessonId: 'pest-spaetmittelalter',
        teaser: 'Der „Schwarze Tod“ 1347–1353, DNA-Funde und der Mythos der Schnabelmaske.',
        rewardArtifactIds: ['art-pest-chronik-tournai'],
      },
    ],
  },
  {
    id: 'fruehe-neuzeit',
    title: 'Frühe Neuzeit',
    subtitle: 'Buchdruck, Renaissance, Reformation und Atlantikreisen',
    periodLabel: 'ca. 1450–1789',
    epochId: 'fruehe_neuzeit',
    themeId: 'neuzeit',
    coverImageSrc: 'images/gutenberg-bibel.webp',
    coverImageAlt: 'Aufgeschlagene Seite der Gutenberg-Bibel',
    summary:
      'Wie neue Drucktechnik, Kunstwissenschaft, Kirchenspaltung und globale Seewege Europa und die Welt dauerhaft vernetzten.',
    bossMixQuestionCount: 7,
    stations: [
      {
        lessonId: 'gutenberg-buchdruck',
        teaser: 'Bewegliche Metalllettern als Medienrevolution Europas.',
        rewardArtifactIds: ['art-gutenberg-bibel'],
      },
      {
        lessonId: 'leonardo-renaissance',
        teaser: 'Beobachtung, Notizbücher und die Werkstattkultur der Renaissance.',
        rewardArtifactIds: ['art-vitruvianischer-mensch'],
      },
      {
        lessonId: 'reformation-1517',
        teaser: 'Ablassstreit, Flugschriftenboom und der Weg bis 1555.',
        rewardArtifactIds: ['art-luther-thesen-1517'],
      },
      {
        lessonId: 'kolumbus-amerikas-1492',
        teaser: 'Irrtümer über die Erdkugel, Waldseemüller-Karte und Columbian Exchange.',
        rewardArtifactIds: ['art-waldseemueller-1507'],
      },
    ],
  },
  {
    id: 'jahrhundert-19',
    title: '19. Jahrhundert',
    subtitle: 'Revolutionen, Dampfkraft, Paulskirche und Kolonialismus',
    periodLabel: 'ca. 1760–1914',
    epochId: 'jh19',
    themeId: 'neuzeit',
    coverImageSrc: 'images/paulskirche-1848.webp',
    coverImageAlt: 'Historische Ansicht der Frankfurter Paulskirche 1848',
    summary:
      'Industrialisierung, Menschenrechte, gescheiterte Revolution 1848 und die europäische Aufteilung Afrikas prägen die moderne Welt.',
    bossMixQuestionCount: 7,
    stations: [
      {
        lessonId: 'aufklaerung-franzoesische-revolution',
        teaser: 'Menschenrechte 1789, Widersprüche und Radikalisierung.',
        rewardArtifactIds: ['art-menschenrechte-1789'],
      },
      {
        lessonId: 'industrielle-revolution',
        teaser: 'Kohle, Dampf, Schiene und die neue soziale Frage.',
        rewardArtifactIds: ['art-stephenson-rocket'],
      },
      {
        lessonId: 'wiener-kongress-1848',
        teaser: 'Restauration nach 1815 und der Aufbruch zur Paulskirchenverfassung.',
        rewardArtifactIds: [],
      },
      {
        lessonId: 'kolonialismus-berliner-konferenz',
        teaser: 'Die Berliner Konferenz 1884/85 und koloniale Grenzziehung ohne Afrika.',
        rewardArtifactIds: [],
      },
    ],
  },
  {
    id: 'weltkrieg-weimar',
    title: 'Erster Weltkrieg & Weimar',
    subtitle: 'Industrialisierter Krieg und erste deutsche Demokratie',
    periodLabel: '1914–1933',
    epochId: 'jh20',
    themeId: 'moderne',
    coverImageSrc: 'images/ww1-schuetzengraben.webp',
    coverImageAlt: 'Soldaten in einem Schützengraben des Ersten Weltkriegs',
    summary:
      'Vom Stellungskrieg 1914–1918 über das Ende der Kaiserreiche in die Chancen und Krisen der Weimarer Republik.',
    expansionNote: 'Wird weiter ausgebaut',
    bossMixQuestionCount: 6,
    stations: [
      {
        lessonId: 'erster-weltkrieg',
        teaser: 'Allianzen, Schützengräben, Heimatfront und die Neuordnung 1919.',
        rewardArtifactIds: [],
      },
      {
        lessonId: 'weimarer-republik-krise',
        teaser: 'Verfassung 1919, Hyperinflation 1923 und Weltwirtschaftskrise ab 1929.',
        rewardArtifactIds: ['art-weimar-banknote-1923'],
      },
    ],
  },
  {
    id: 'kalter-krieg-raumfahrt',
    title: 'Kalter Krieg & Raumfahrt',
    subtitle: 'Geteiltes Berlin, Mauerfall und der Weg zum Mond',
    periodLabel: '1949–1990',
    epochId: 'jh20',
    themeId: 'moderne',
    coverImageSrc: 'images/apollo11-aldrin.webp',
    coverImageAlt: 'Buzz Aldrin während der Apollo-11-Mondlandung 1969',
    summary:
      'Blockkonfrontation zwischen Erde und Orbit: vom Bau und Fall der Berliner Mauer bis zur Mondlandung 1969.',
    expansionNote: 'Wird weiter ausgebaut',
    bossMixQuestionCount: 6,
    stations: [
      {
        lessonId: 'kalter-krieg-berliner-mauer',
        teaser: 'Abriegelung 1961, Grenzregime und die Friedliche Revolution 1989.',
        rewardArtifactIds: [],
      },
      {
        lessonId: 'mondlandung-1969',
        teaser: 'Systemwettlauf, Saturn V und die Originaldokumente von Apollo 11.',
        rewardArtifactIds: ['art-apollo11-aufnahme'],
      },
    ],
  },
];

export const ALL_OVERVIEW_MEDIA_PACKS: readonly TopicMediaPack[] = [
  ANTIKE_OVERVIEW_MEDIA,
];

export function getTopicPathById(id: string): TopicPath | undefined {
  return TOPIC_PATHS.find((path) => path.id === id);
}

export function getOverviewMediaById(id: string): TopicMediaPack | undefined {
  return ALL_OVERVIEW_MEDIA_PACKS.find((pack) => pack.id === id);
}

export function getTopicPathsForLesson(lessonId: string): readonly TopicPath[] {
  return TOPIC_PATHS.filter((path) =>
    path.stations.some((station) => station.lessonId === lessonId),
  );
}
