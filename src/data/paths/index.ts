import type { PathStation, TopicMediaPack, TopicPath } from '../../types/index.ts';
import { PATH_TAGS } from '../taxonomyTags.ts';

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
  subtitle: 'Irrtümer über Rom, Archäologie und Quellen im kompakten Faktencheck',
  status: 'available',
  audio: {
    src: 'audio/podcasts/roemer-ueberblick.mp3',
    durationLabel: '7:22',
    fileSizeLabel: '3,4 MiB',
  },
  video: {
    src: 'media/roemer-ueberblick.mp4',
    durationLabel: '9:54',
    fileSizeLabel: '12,2 MiB',
    posterSrc: 'images/roemer-ueberblick-poster.webp',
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

export const ITALIEN_KULTUR_MEDIA_PACK: TopicMediaPack = {
  id: 'media-italien-kultur',
  title: 'Italien — Kirchen, Kunst & Städte',
  subtitle: 'Kompaktes Hörpaket (Florenz, Venedig, Barock-Rom & Risorgimento)',
  status: 'available',
  audio: {
    src: 'audio/podcasts/italien-kultur-ueberblick.mp3',
    durationLabel: '6:28',
    fileSizeLabel: '3,0 MiB',
  },
  summaryBullets: [
    'Wie Brunelleschis Doppelschale in Florenz ohne Boden-Gerüst gelang',
    'Warum das Pantheon dank seiner Umwidmung 609 bis heute steht',
    'Wie Venedigs Lagune und der Vierte Kreuzzug 1204 die Kunst prägten',
    'Warum das Risorgimento-Zitat 1861 quellenkritisch unsicher ist',
  ],
  sources: [
    {
      id: 'src-it-media-opera',
      author: 'Opera di Santa Maria del Fiore / Musei Vaticani',
      title: 'Baugeschichten von Domkuppel Florenz und Neu-St.-Peter',
      yearOrPeriod: 'aktuelle Museumsdokumentation',
    },
    {
      id: 'src-it-media-bpb',
      author: 'bpb / Treccani',
      title: 'Italienische Einigung (Risorgimento) und Quellenkritik',
      yearOrPeriod: 'Standardreferenzen',
    },
  ],
  quizPathId: 'italien-kultur',
  aiDisclosure: AI_DISCLOSURE,
};

export const MITTELALTER_MEDIA_PACK: TopicMediaPack = {
  id: 'media-mittelalter',
  title: 'Mittelalter — Hörfolge & Erklärvideo',
  subtitle: 'Karl der Große, Wikinger, Kathedralen und der „Schwarze Tod“',
  status: 'available',
  audio: {
    src: 'audio/podcasts/mittelalter-ueberblick.mp3',
    durationLabel: '6:49',
    fileSizeLabel: '3,1 MiB',
  },
  video: {
    src: 'media/mittelalter-ueberblick.mp4',
    durationLabel: '9:54',
    fileSizeLabel: '11,8 MiB',
    posterSrc: 'images/mittelalter-ueberblick-poster.webp',
  },
  summaryBullets: [
    'Karl der Große: Reformen & Kaiserkrönung 800 — unsicheres Geburtsjahr 747/748.',
    'Wikinger: Klinkerschiffe & Handel bis Neufundland — Hörnerhelme sind ein Mythos.',
    'Gotische Kathedralen: Spitzbogen & Strebewerk statt „finsteres“ Mittelalter.',
    'Pest 1347–1353: DNA belegt Yersinia pestis; Schnabelmaske entstand erst im 17. Jh.',
  ],
  sources: [
    {
      id: 'src-ma-media-einhard',
      author: 'Einhard / Annales regni Francorum',
      title: 'Vita Karoli Magni & Frankfurter Kapitulare (794)',
      yearOrPeriod: 'ca. 794–830 n. Chr.',
    },
    {
      id: 'src-ma-media-dna',
      author: 'Bos et al. / Spyrou et al. / bpb',
      title: 'Yersinia pestis (Nature 2011 / 2022) & Quellen zur Pest',
      yearOrPeriod: '2011–2022',
    },
  ],
  quizPathId: 'mittelalter',
  aiDisclosure: AI_DISCLOSURE,
};

export const FRUEHE_NEUZEIT_MEDIA_PACK: TopicMediaPack = {
  id: 'media-fruehe-neuzeit',
  title: 'Frühe Neuzeit — Hörfolge im Überblick',
  subtitle: 'Gutenberg, Leonardo, Reformation 1517 und Kolumbus im Faktencheck',
  status: 'available',
  audio: {
    src: 'audio/podcasts/fruehe-neuzeit-ueberblick.mp3',
    durationLabel: '6:36',
    fileSizeLabel: '3,0 MiB',
  },
  summaryBullets: [
    'Gutenberg: Handgießinstrument, Ölfarbe & Presse — Streit mit Fust 1455 (Helmasperger).',
    'Leonardo da Vinci: Naturbeobachtung & Mechanik; viele Flugentwürfe blieben Papierstudien.',
    'Reformation 1517: Brief an Albrecht & Flugschriftenboom; Thesenanschlag erst 1546 belegt.',
    'Kolumbus 1492: Columbian Exchange & Waldseemüller 1507; keine „flache Erde“ bei Gelehrten.',
  ],
  sources: [
    {
      id: 'src-fnz-media-gutenberg',
      author: 'Ulrich Helmasperger / Martin Luther',
      title: 'Notariatsinstrument (1455) & Brief vom 31.10.1517 (WA Br 1, Nr. 48)',
      yearOrPeriod: '1455 / 1517',
    },
    {
      id: 'src-fnz-media-kol',
      author: 'Martin Waldseemüller / Alfred W. Crosby / bpb',
      title: 'Universalis Cosmographia (1507) & The Columbian Exchange (1972)',
      yearOrPeriod: '1507–1972',
    },
  ],
  quizPathId: 'fruehe-neuzeit',
  aiDisclosure: AI_DISCLOSURE,
};

export const JAHRHUNDERT_19_MEDIA_PACK: TopicMediaPack = {
  id: 'media-jahrhundert-19',
  title: '19. Jahrhundert — Hörfolge im Überblick',
  subtitle: 'Französische Revolution, Dampfkraft, 1848 und Berliner Konferenz',
  status: 'in_preparation',
  preparationNote:
    'Hörfolge in Vorbereitung — das kompakte Audio (ca. 5–7 Min., Deutsch) wird aktuell auf Basis der Chronos-Quellen erstellt.',
  expectedDropPaths: {
    audio: 'audio/podcasts/jahrhundert-19-ueberblick.mp3',
  },
  summaryBullets: [
    'Menschenrechte 1789: Volkssouveränität & Gewaltenteilung — ohne Frauen und Versklavte.',
    'Industrialisierung: Kohle, Watt-Kondensator, Eisenbahn & Factory Act 1833.',
    'Wiener Kongress 1815 & Paulskirchenverfassung 1849 als Grundrechts-Vorläufer.',
    'Berliner Konferenz 1884/85: 14 Staaten ohne Afrika; Kongoakte Art. 34/35.',
  ],
  sources: [
    {
      id: 'src-j19-media-ddhc',
      author: 'Französische Nationalversammlung / Frankfurter Nationalversammlung',
      title: "Déclaration (1789) & Paulskirchenverfassung (1849)",
      yearOrPeriod: '1789 / 1849',
    },
    {
      id: 'src-j19-media-kongo',
      author: 'General-Akte der Berliner Konferenz / DHM LeMO / bpb',
      title: 'Kongoakte vom 26. Februar 1885 & Industrialisierung',
      yearOrPeriod: '1885',
    },
  ],
  quizPathId: 'jahrhundert-19',
  aiDisclosure: AI_DISCLOSURE,
};

const ROME_STATIONS: readonly PathStation[] = [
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
];

/**
 * Alle 9 Themen-Pfade (gruppieren alle 34 Lektionen per ID ohne Kopien).
 * Jede Lektion ist sofort im Duolingo-Schach-Modus spielbar; kein Pfad ist gesperrt.
 */
const RAW_TOPIC_PATHS: readonly TopicPath[] = [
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
      'Voll ausgebauter Einstiegspfad: Von den eiszeitlichen Bilderwelten in Lascaux über Göbekli Tepe bis zu Ackerbau, Kupferzeit und Stonehenge.',
    bossMixQuestionCount: 6,
    stations: [
      {
        lessonId: 'lascaux-hoehlenkunst',
        teaser: 'Farben, Perspektiven und die Frage nach dem Sinn eiszeitlicher Tierbilder.',
        rewardArtifactIds: ['art-venus-willendorf'],
        everydayFact: {
          id: 'fact-ur-lascaux-lampen',
          title: 'Malen bei Fettlampen-Licht',
          body: 'Über 100 kleine Kalksteinlampen in Lascaux brannten mit Tierfett und Wacholderdochten — ihr ruhiges Flackerlicht verlieh den gewölbten Tierkörpern Bewegung.',
          source: {
            id: 'src-fact-ur-lascaux',
            author: 'Ministère de la Culture (Frankreich)',
            title: 'Grotte de Lascaux — Forschungsdokumentation',
          },
        },
        dilemma: {
          id: 'dil-ur-lascaux-1963',
          stationLessonId: 'lascaux-hoehlenkunst',
          title: 'Öffnen oder schützen?',
          roleLabel: 'Du berätst 1963 den französischen Kulturminister.',
          situation:
            'Atemluft und Scheinwerfer lassen Algen auf den rund 20.000 Jahre alten Bildern wachsen. Tausende Besucher reisen jährlich nach Montignac. Was empfiehlst du?',
          options: [
            {
              id: 'schliessen',
              label: 'Die Originalhöhle sofort schließen und später originalgetreu nachbauen',
              perspective: 'Vorrang für den langfristigen Erhalt',
              historicalOutcome:
                'Genau so wurde 1963 entschieden: Das Original blieb geschützt, und Nachbauten wie Lascaux II und IV ermöglichen heute Besuche ohne Schaden.',
            },
            {
              id: 'begrenzen',
              label: 'Nur noch kleine Gruppen mit strengen Pausen zulassen',
              perspective: 'Kompromiss zwischen Zugang und Schutz',
              historicalOutcome:
                'Selbst begrenzte Führungen bringen Feuchtigkeit und CO₂ hinein; später kam es dennoch zu Pilzbefall, der aufwendige Pflege erforderte.',
            },
            {
              id: 'offen',
              label: 'Die Höhle offen halten, da sie allen Menschen zugänglich sein sollte',
              perspective: 'Kultureller Zugang vor Konservierung',
              historicalOutcome:
                'Ohne Klimaschutz wären die Mineralpigmente wohl innerhalb weniger Jahrzehnte unwiederbringlich zerstört worden.',
            },
          ],
          historicalContext:
            'Lascaux gilt als Meilenstein der modernen Denkmalpflege — die Abwägung zwischen Originalerhalt und Öffentlichkeit besteht bis heute.',
          sources: [
            {
              id: 'src-dil-ur-lascaux',
              author: 'Ministère de la Culture (Frankreich) / Norbert Aujoulat',
              title: 'Grotte de Lascaux (Schließung 1963 und Erhaltung)',
            },
          ],
        },
      },
      {
        lessonId: 'goebekli-tepe',
        teaser: 'Monolithische Pfeileranlagen, errichtet noch vor Keramik und voll entwickeltem Ackerbau.',
        rewardArtifactIds: ['art-goebekli-pfeiler'],
        everydayFact: {
          id: 'fact-ur-goebekli-regen',
          title: 'Zisternen aus dem Kalkstein',
          body: 'Grabungen des Deutschen Archäologischen Instituts entdeckten eingetiefte Kanäle und Zisternen, mit denen die Menschen in der trockenen Region Regenwasser sammelten.',
          source: {
            id: 'src-fact-ur-gt',
            author: 'Lee Clare (Deutsches Archäologisches Institut)',
            title: 'Göbekli Tepe: e-Forschungsberichte 2020',
          },
        },
        dilemma: {
          id: 'dil-ur-goebekli-pfeiler',
          stationLessonId: 'goebekli-tepe',
          title: 'Gemeinschaftsbau ohne Dorf?',
          roleLabel: 'Du bist Mitglied einer frühneolithischen Gruppe in Südostanatolien, um 9000 v. Chr.',
          situation:
            'Ein tonnenschwerer Kalksteinpfeiler soll aus dem Steinbruch auf den Hügel gezogen werden. Dafür brauchst du dutzende Helfer aus anderen Gruppen. Wie gewinnst du sie?',
          options: [
            {
              id: 'fest',
              label: 'Ein großes Gemeinschaftsfest mit Fleisch und Getreidebrei ausrichten',
              perspective: 'Zusammenhalt durch Bewirtung',
              historicalOutcome:
                'Tierknochen und riesige Steingefäße in Göbekli Tepe legen genau solche gemeinsamen Feste als sozialen Kitt nahe.',
            },
            {
              id: 'austausch',
              label: 'Feuerstein, Werkzeuge und Wissen im Gegenzug tauschen',
              perspective: 'Gegenseitiger Nutzen',
              historicalOutcome:
                'Funde belegen weitgespannte Tauschkontakte, u. a. mit Obsidian über große Entfernungen.',
            },
            {
              id: 'zeichen',
              label: 'Die Arbeit auf kleinere saisonale Treffen aufteilen',
              perspective: 'Ressourcen schonen',
              historicalOutcome:
                'Die Monumentalanlagen entstanden tatsächlich in mehreren Bauphasen über viele Generationen hinweg.',
            },
          ],
          historicalContext:
            'Neuere DAI-Forschungen zeigen, dass Göbekli Tepe kein isolierter „leerer Tempel“ war, sondern von Wohn- und Nutzungsbauten umgeben wurde.',
          uncertainty: {
            summary: 'Die genaue religiöse oder soziale Bedeutung der Tierreliefs bleibt unbekannt.',
          },
          sources: [
            {
              id: 'src-dil-ur-gt',
              author: 'Lee Clare / Oliver Dietrich, Jens Notroff & Klaus Schmidt',
              title: 'Göbekli Tepe: Feasting and Social Complexity (2017/2020)',
            },
          ],
        },
      },
      {
        lessonId: 'neolithische-revolution',
        teaser: 'Wie dauerhafte Siedlungen, Getreideanbau und Metallfunde das Leben umbauten.',
        rewardArtifactIds: ['art-oetzi-rekonstruktion'],
        everydayFact: {
          id: 'fact-ur-oetzi-kupfer',
          title: 'Fernhandel vor über 5.000 Jahren',
          body: 'Blei-Isotopen zeigen: Das Kupfer in Ötzis Beilklinge stammte nicht aus den nächsten Alpentälern, sondern aus der südlichen Toskana — hunderte Kilometer entfernt.',
          source: {
            id: 'src-fact-ur-oetzi',
            author: 'Gilberto Artioli et al.',
            title: "PLOS ONE 12(7): Alpine Iceman's copper axe (2017)",
          },
        },
        dilemma: {
          id: 'dil-ur-neo-sesshaft',
          stationLessonId: 'neolithische-revolution',
          title: 'Wandern oder bleiben?',
          roleLabel: 'Du führst eine Familie im Übergang zur Jungsteinzeit, um 5500 v. Chr.',
          situation:
            'Ein Tal verspricht fruchtbaren Boden für dauerhafte Äcker — doch feste Vorräte machen abhängig von Ernte, Wetter und harter Arbeit. Wofür entscheidest du dich?',
          options: [
            {
              id: 'ackerbau',
              label: 'Dauerhaft roden, Getreide säen und Vorratsspeicher anlegen',
              perspective: 'Mehr Nahrung pro Fläche',
              historicalOutcome:
                'Langfristig konnten deutlich mehr Menschen ernährt werden — allerdings stiegen anfangs körperliche Belastung und Infektionsrisiken.',
            },
            {
              id: 'mischform',
              label: 'Ackerbau im Sommer mit Jagen und Sammeln verbinden',
              perspective: 'Risiko breit streuen',
              historicalOutcome:
                'Viele frühe Gemeinschaften mischten tatsächlich über Jahrhunderte beide Lebensweisen, statt von heute auf morgen umzusteigen.',
            },
            {
              id: 'mobil',
              label: 'Weiterhin saisonal ziehen und feste Bindung an ein Feld vermeiden',
              perspective: 'Flexibilität bei Missernten',
              historicalOutcome:
                'In Teilen Europas lebten Jäger-Sammler-Gruppen noch lange neben den ersten Bauernfamilien.',
            },
          ],
          historicalContext:
            'Die sogenannte „Neolithische Revolution“ war kein plötzlicher Bruch, sondern ein tausendjähriger Umbau von Arbeit, Ernährung und Gesundheit.',
          sources: [
            {
              id: 'src-dil-ur-neo',
              author: 'V. Gordon Childe / Gilberto Artioli et al.',
              title: 'Man Makes Himself (1936) & Copper Age Connections (2017)',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'aegypten-griechenland',
    title: 'Altes Ägypten & Griechenland',
    subtitle: 'Von Mesopotamien über Gizeh und Athen bis Alexander',
    periodLabel: 'ca. 3500–30 v. Chr.',
    epochId: 'antike',
    themeId: 'aegypten',
    coverImageSrc: 'images/gizeh-pyramiden.webp',
    coverImageAlt: 'Die Pyramiden von Gizeh am westlichen Nilufer',
    summary:
      'Unser zweiter voll ausgebauter Themen-Pfad: 4 Stationen von frühen Städten in Mesopotamien über Pyramidenbau und attische Demokratie bis zum Hellenismus — alle mit Entscheidungsszene, Alltagsfakt und Boss-Mix.',
    bossMixQuestionCount: 8,
    linkedOverviewMediaId: ANTIKE_OVERVIEW_MEDIA.id,
    stations: [
      {
        lessonId: 'mesopotamien-keilschrift',
        stationTitle: 'Mesopotamien & die ersten Städte',
        teaser: 'Keilschrift aus Buchführung, Zikkurat von Ur und Hammurapis Ständenrecht.',
        rewardArtifactIds: ['art-kodex-hammurapi'],
        everydayFact: {
          id: 'fact-meso-quittung',
          title: 'Die erste Schrift war eine Quittung',
          body: 'Viele der frühesten Tontafeln aus Uruk verzeichnen Getreide, Bier-Rationen und Schafe — lange bevor Epen oder Gesetze notiert wurden.',
          source: {
            id: 'src-fact-meso-bm',
            author: 'British Museum',
            title: 'Early cuneiform administrative tablets',
            yearOrPeriod: 'ca. 3200 v. Chr.',
          },
        },
        dilemma: {
          id: 'dil-meso-stadt',
          stationLessonId: 'mesopotamien-keilschrift',
          title: 'Verwaltung einer frühen Großstadt',
          roleLabel: 'Du bist Vorsteher eines Tempelspeichers in Uruk, ca. 3100 v. Chr.',
          situation:
            'Immer mehr Dörfer liefern Getreide ab und verlangen Anteile für Kanalarbeiter. Mündliche Zusagen führen dauernd zu Streit. Was schlägst du vor?',
          options: [
            {
              id: 'tafel',
              label: 'Alle Lieferungen mit Zahl- und Bildzeichen dauerhaft in weichen Ton ritzen',
              perspective: 'Verlässliche Dokumentation',
              historicalOutcome:
                'Genau dieser praktische Bedarf trieb in Mesopotamien die Entwicklung von Zählmarken zur Keilschrift voran.',
            },
            {
              id: 'vertrauen',
              label: 'Weiterhin mündlich über angesehene Zeugen verteilen',
              perspective: 'Traditionelle Nähe',
              historicalOutcome:
                'In kleinen Dörfern funktionierte das — bei Zehntausenden Einwohnern geriet das mündliche Gedächtnis jedoch rasch an Grenzen.',
            },
            {
              id: 'strenge',
              label: 'Einheitliche Strafregeln öffentlich sichtbar aufstellen lassen',
              perspective: 'Klare Rechtsordnung',
              historicalOutcome:
                'Diese Idee wurde Jahrhunderte später unter Herrschern wie Hammurapi auf großen Stelen eindrucksvoll umgesetzt.',
            },
          ],
          historicalContext:
            'Wirtschaftliche Verwaltung, Schrift und sichtbare Rechtsregeln stärkten einander und machten die frühen Großstädte am Euphrat und Tigris steuerbar.',
          sources: [
            {
              id: 'src-dil-meso-1',
              author: 'British Museum',
              title: 'Ur excavations & early cuneiform administrative tablets',
            },
            {
              id: 'src-dil-meso-2',
              author: 'bpb',
              title: 'Frühe Hochkulturen: Zweistromland, Städte und Schrift',
            },
          ],
        },
      },
      {
        lessonId: 'aegypten-pyramiden',
        stationTitle: 'Pyramiden von Gizeh',
        teaser: 'Logistik, Arbeiterdörfer und Schriftquellen statt moderner Sklaven-Klischees.',
        rewardArtifactIds: ['art-stein-von-rosette'],
        everydayFact: {
          id: 'fact-egypt-versorgung',
          title: 'Brot, Bier und Knochenbefunde',
          body: 'Ausgrabungen am Arbeiterdorf von Gizeh belegen eine aufwendige Versorgung mit Brot, Bier und Fleisch — sowie verheilte Knochenbrüche, also medizinische Pflege.',
          source: {
            id: 'src-fact-egypt-giza',
            author: 'Ancient Egypt Research Associates / Lehner',
            title: 'Giza Plateau Mapping Project (Heit el-Ghurab)',
            yearOrPeriod: 'aktuelle Grabungsdokumentation',
          },
        },
        dilemma: {
          id: 'dil-egypt-nil',
          stationLessonId: 'aegypten-pyramiden',
          title: 'Wenn der Nil die Felder flutet',
          roleLabel: 'Du bist ein Bauer im Niltal, ca. 2560 v. Chr.',
          situation:
            'Während des jährlichen Nilhochwassers stehen deine Felder unter Wasser. Beamte des Pharao rufen deine Dorfgemeinschaft zum Arbeitseinsatz in Gizeh. Wie gehst du damit um?',
          options: [
            {
              id: 'einsatz',
              label: 'Für die Saison in einem Arbeitstrupp mitziehen und Versorgung beziehen',
              perspective: 'Teilnahme am Großprojekt',
              historicalOutcome:
                'Archäologische Befunde sprechen dafür, dass Zehntausende in rotierenden Teams arbeiteten und gut verpflegt wurden.',
            },
            {
              id: 'tausch',
              label: 'Zunächst Werkzeuge, Boote oder Vorräte für die Versorgung bereitstellen',
              perspective: 'Logistische Unterstützung',
              historicalOutcome:
                'Das Großprojekt brauchte nicht nur Steinzieher, sondern ein riesiges Netzwerk aus Bäckern, Zimmerleuten und Schiffern.',
            },
            {
              id: 'skepsis',
              label: 'Auf die Fertigstellung der Aussaat achten und auf faire Ablösung drängen',
              perspective: 'Schutz der eigenen Lebensgrundlage',
              historicalOutcome:
                'Die Arbeitskräfte wurden jahreszeitlich rotiert, damit die landwirtschaftliche Produktion im Niltal stabil blieb.',
            },
          ],
          historicalContext:
            'Der Pyramidenbau beruhte auf einem straff organisierten Verwaltungsstaat — nicht auf dem Klischee endloser Sklavenheere.',
          sources: [
            {
              id: 'src-dil-egypt-1',
              author: 'Herodot / neuzeitliche Archäologie (Gizeh)',
              title: 'Quellenkritik zum Pyramidenbau im Alten Reich',
            },
          ],
        },
      },
      {
        lessonId: 'athen-demokratie',
        stationTitle: 'Demokratie in Athen',
        teaser: 'Volksversammlung, Scherbengericht und wer von der direkten Demokratie ausgeschlossen blieb.',
        rewardArtifactIds: ['art-ostrakon-themistokles'],
        everydayFact: {
          id: 'fact-athen-scherbe',
          title: 'Abstimmung mit zerbrochener Keramik',
          body: 'Für den Ostrakismos ritzten Bürger den Namen eines unliebsamen Politikers in billige Tonscherben — ein praktisches Mittel gegen drohende Alleinherrschaft.',
          source: {
            id: 'src-fact-athen-agora',
            author: 'American School of Classical Studies (Agora-Grabung)',
            title: 'Ostraka aus Athen (5. Jh. v. Chr.)',
            yearOrPeriod: 'ca. 480–470 v. Chr.',
          },
        },
        dilemma: {
          id: 'dil-athen-ostrakon',
          stationLessonId: 'athen-demokratie',
          title: 'Eine Scherbe für oder gegen die Macht',
          roleLabel: 'Du bist ein stimmberechtigter Bürger auf der Agora in Athen, ca. 471 v. Chr.',
          situation:
            'Ein erfolgreicher Feldherr wird von vielen verehrt, doch Kritiker fürchten, er könnte sich zum Tyrannen aufschwingen. Stimmst du für eine Verbannung auf zehn Jahre?',
          options: [
            {
              id: 'verbannen',
              label: 'Einen Namen einritzen, um die Demokratie vorsorglich zu schützen',
              perspective: 'Präventiver Machtausgleich',
              historicalOutcome:
                'Genau dafür war der Ostrakismos gedacht: Verbannung ohne Vermögensverlust, um innere Konflikte zu entschärfen.',
            },
            {
              id: 'leer',
              label: 'Keine Stimme abgeben und den Streit lieber in der Volksversammlung klären',
              perspective: 'Vertrauen auf Debatte',
              historicalOutcome:
                'Die Ekklesia blieb tatsächlich das wichtigste Forum für offene Abstimmungen über Krieg, Frieden und Gesetze.',
            },
            {
              id: 'behalten',
              label: 'Gegen die Verbannung stimmen, weil er Athen militärisch nützt',
              perspective: 'Pragmatismus in unsicherer Zeit',
              historicalOutcome:
                'Bei Persönlichkeiten wie Themistokles prallten Dankbarkeit für Siege und Sorge um Übermacht hart aufeinander.',
            },
          ],
          historicalContext:
            'Die attische Demokratie band männliche Vollbürger eng ein — schloss jedoch Frauen, Metöken und Versklavte aus.',
          sources: [
            {
              id: 'src-dil-athen-1',
              author: 'Aristoteles',
              title: 'Athenaion Politeia',
              passage: 'Kap. 22 (Ostrakismos)',
              yearOrPeriod: '4. Jh. v. Chr.',
            },
          ],
        },
      },
      {
        lessonId: 'alexander-hellenismus',
        stationTitle: 'Alexander der Große & Hellenismus',
        teaser: 'Perserfeldzug bis zum Indus, Alexandria und das Zerbrechen nach 323 v. Chr.',
        rewardArtifactIds: ['art-alexander-azara'],
        everydayFact: {
          id: 'fact-alex-muenze',
          title: 'Geld, das länger überlebte als das Reich',
          body: 'Alexanders Silber-Tetradrachmen (Herakles / Zeus) waren im Handel so anerkannt, dass Städte sie noch Jahrzehnte nach seinem Tod unverändert weiterprägten.',
          source: {
            id: 'src-fact-alex-bm',
            author: 'British Museum',
            title: 'Posthumous Alexander tetradrachms',
            yearOrPeriod: 'ab 323 v. Chr.',
          },
        },
        dilemma: {
          id: 'dil-alex-babel',
          stationLessonId: 'alexander-hellenismus',
          title: 'Ein Weltreich ohne klaren Nachfolger',
          roleLabel: 'Du bist ein enger Vertrauter Alexanders in Babylon, Juni 323 v. Chr.',
          situation:
            'Der König liegt mit hohem Fieber im Sterben, ein erwachsener Erbe fehlt. Die Generäle blicken bereits misstrauisch aufeinander. Wie sicherst du die Zukunft?',
          options: [
            {
              id: 'teilen',
              label: 'Das Reich geordnet in große Statthalterschaften aufteilen',
              perspective: 'Realistische Begrenzung',
              historicalOutcome:
                'Nach langen Kriegen entstand genau das: die stabileren Diadochenreiche der Ptolemäer, Seleukiden und Antigoniden.',
            },
            {
              id: 'einheit',
              label: 'Auf einen gemeinsamen Reichsverweser bis zur Volljährigkeit eines Erben drängen',
              perspective: 'Bewahrung der Einheit',
              historicalOutcome:
                'Diese Regelung wurde zunächst versucht, scheiterte aber bald an der Rivalität der ehrgeizigen Feldherren.',
            },
            {
              id: 'heimat',
              label: 'Die erschöpften Veteranen geordnet zurück nach Makedonien führen',
              perspective: 'Sicherung des Kernlands',
              historicalOutcome:
                'Viele Soldaten sehnten sich längst nach Hause — die eroberten Gebiete blieben jedoch weiterhin hellenistisch geprägt.',
            },
          ],
          historicalContext:
            'Politisch zerfiel Alexanders Reich rasch nach 323 v. Chr. — kulturell jedoch verbanden Alexandria, die griechische Koine und das Münzwesen den Raum über drei Jahrhunderte.',
          sources: [
            {
              id: 'src-dil-alex-1',
              author: 'Arrian',
              title: 'Anabasis Alexandri',
              passage: 'Buch 7',
              yearOrPeriod: '2. Jh. n. Chr.',
            },
            {
              id: 'src-dil-alex-2',
              author: 'Plutarch',
              title: 'Parallelbiografien: Alexander',
              passage: 'Kap. 75–77',
            },
          ],
        },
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
    stations: ROME_STATIONS,
  },
  {
    id: 'italien-kultur',
    title: 'Italien: Geschichte, Kirchen & Kunst',
    subtitle: 'Von Rom über Florenz und Venedig bis 1861 — inkl. Italienisch für unterwegs',
    periodLabel: 'ca. 753 v. Chr. – heute',
    epochId: 'fruehe_neuzeit',
    themeId: 'neuzeit',
    coverImageSrc: 'images/florenz-duomo-kuppel.webp',
    coverImageAlt: 'Kuppel von Santa Maria del Fiore und Campanile in Florenz',
    summary:
      'Unser kuratierter Italien-Kurs: verbindet alle 6 Rom-Stationen und Leonardo da Vinci mit Florenz & Renaissance, Pantheon & Petersdom, Venedig, der Einigung 1861 und 18 italienischen Sprach-Häppchen.',
    bossMixQuestionCount: 12,
    media: ITALIEN_KULTUR_MEDIA_PACK,
    stations: [
      { ...ROME_STATIONS[0], chapterTitle: 'Kapitel 1 · Antikes Rom' },
      ...ROME_STATIONS.slice(1),
      {
        lessonId: 'italien-venedig-markusdom',
        chapterTitle: 'Kapitel 2 · Kunst, Kirchen & Einigung',
        stationTitle: 'Venedig: Lagune & Markusdom',
        teaser: 'Pfahlbauten im Schlick, San Marco, Bronzepferde von 1204 und Dogenpalast.',
        rewardArtifactIds: ['art-venedig-markusdom-pferde'],
        everydayFact: {
          id: 'fact-it-venedig-pfaehle',
          title: 'Warum Venedigs Holzpfähle halten',
          body: 'Im sauerstoffarmen Schlick der Lagune fehlen holzzersetzende Pilze — dicht gesetzte Erlen-, Eichen- und Lärchenpfähle überdauerten Jahrhunderte.',
          source: {
            id: 'src-fact-it-venedig',
            author: 'Fondazione Musei Civici di Venezia',
            title: 'Baugeschichte Palazzo Ducale und Lagunenfundamente',
          },
        },
        dilemma: {
          id: 'dil-it-venedig-1204',
          stationLessonId: 'italien-venedig-markusdom',
          title: 'Schulden und die Umleitung der Flotte',
          roleLabel: 'Du bist Mitglied des venezianischen Rats, 1202–1204.',
          situation:
            'Die Kreuzfahrer können die gebaute Flotte nicht bezahlen. Der Doge schlägt vor, erst Zara und später Konstantinopel anzusteuern. Wie stimmst du ab?',
          options: [
            {
              id: 'flotte',
              label: 'Auf Vertragserfüllung und Zahlung bestehen, notfalls durch Umleitung',
              perspective: 'Handels- und Staatsinteresse',
              historicalOutcome:
                'Genau so handelte Venedig — und gewann Handelsprivilegien sowie Beute wie die Bronzepferde, vertiefte aber den Bruch zwischen West- und Ostkirche.',
            },
            {
              id: 'abbruch',
              label: 'Die Schiffe nicht für Angriffe auf christliche Städte freigeben',
              perspective: 'Prinzipientreue vor Gewinn',
              historicalOutcome:
                'Auch Papst Innozenz III. verurteilte den Angriff auf Zara scharf; vor Ort setzten sich jedoch politische Interessen durch.',
            },
            {
              id: 'stundung',
              label: 'Einen Teil der Kosten stunden und direkt Kurs auf Ägypten halten',
              perspective: 'Mittelweg mit Risiko',
              historicalOutcome:
                'Ein solcher Aufschub hätte Venedigs enorme Vorfinanzierung im Arsenal stark belastet — historisch kam es nicht dazu.',
            },
          ],
          historicalContext:
            'Der Vierte Kreuzzug machte Venedig zur beherrschenden Macht in der Adria und Ägäis, hinterließ aber schwere Schäden in Konstantinopel.',
          sources: [
            {
              id: 'src-dil-it-ven',
              author: 'Thomas F. Madden / Procuratoria di San Marco',
              title: 'Republic of Venice & Fourth Crusade (1204)',
            },
          ],
        },
      },
      {
        lessonId: 'italien-florenz-renaissance',
        stationTitle: 'Florenz, Medici & Renaissance',
        teaser: 'Brunelleschis Doppelschale, Botticelli, Michelangelo und Vasari.',
        rewardArtifactIds: ['art-florenz-brunelleschi-kuppel'],
        everydayFact: {
          id: 'fact-it-florenz-fischgraet',
          title: 'Ziegel im Fischgrätmuster',
          body: 'Damit der Mörtel auf den steilen Schalen nicht abrutschte, ließ Brunelleschi senkrecht stehende Ziegel (spina di pesce) als Haltepunkte einmauern.',
          source: {
            id: 'src-fact-it-florenz',
            author: 'Opera di Santa Maria del Fiore',
            title: 'Baugeschichte der Kuppel von Brunelleschi (1420–1436)',
          },
        },
        dilemma: {
          id: 'dil-it-florenz-1420',
          stationLessonId: 'italien-florenz-renaissance',
          title: 'Wie wölbt man 40 Meter ohne Balken?',
          roleLabel: 'Du sitzt 1418 im Bauausschuss des Doms von Florenz.',
          situation:
            'Ein gigantisches Loch klafft über dem Kirchenschiff. Kein Wald liefert Balken für ein durchgehendes Gerüst. Welchen Entwurf unterstützt du?',
          options: [
            {
              id: 'doppelschale',
              label: 'Brunelleschis gewagte Doppelschale ohne Boden-Gerüst ausprobieren',
              perspective: 'Mut zum technischen Neubau',
              historicalOutcome:
                'Nach jahrelangen Tests stimmte die Bauhütte zu — 1436 wurde die Kuppel erfolgreich geweiht.',
            },
            {
              id: 'hilfspfeiler',
              label: 'Sicherheitsbetonte Stützpfeiler aus Mauerwerk im Innenraum hochziehen',
              perspective: 'Risikominimierung',
              historicalOutcome:
                'Mehrere Konkurrenten schlugen Pfeiler oder Erdhügel im Kirchenschiff vor — das hätte den Raum jedoch entstellt oder verstopft.',
            },
            {
              id: 'warten',
              label: 'Die Öffnung mit einem provisorischen Dach schließen und weiter abwarten',
              perspective: 'Verzögerung bis zur sicheren Lösung',
              historicalOutcome:
                'Tatsächlich blieb das Domdach über Jahrzehnte offen, bis sich die Stadt zum Wettbewerb von 1418 durchrang.',
            },
          ],
          historicalContext:
            'Die Kuppel von Florenz verband handwerkliche Erfahrung, Finanzkraft der Zünfte und bürgerlichen Stolz.',
          sources: [
            {
              id: 'src-dil-it-flo',
              author: 'Opera di Santa Maria del Fiore',
              title: 'Archivdokumente 1420–1436',
            },
          ],
        },
      },
      {
        lessonId: 'leonardo-renaissance',
        stationTitle: 'Leonardo da Vinci & die Werkstätten',
        teaser: 'Zeichnung, Anatomie, Beobachtung und die Verknüpfung von Kunst und Technik.',
        rewardArtifactIds: ['art-vitruvianischer-mensch'],
        everydayFact: {
          id: 'fact-it-leo-spiegel',
          title: 'Spiegelschrift von rechts nach links',
          body: 'Der Linkshänder Leonardo schrieb viele seiner Notizbücher in sauberer Spiegelschrift — so verwischte die frische Tinte beim Schreiben weniger leicht.',
          source: {
            id: 'src-fact-it-leo',
            author: 'Gallerie dell’Accademia, Venedig',
            title: 'Uomo vitruviano & Leonardo-Notizbücher',
          },
        },
        dilemma: {
          id: 'dil-it-leo-praxis',
          stationLessonId: 'leonardo-renaissance',
          title: 'Auftrag oder freie Forschung?',
          roleLabel: 'Du bist ein junger Künstler in Leonardos Werkstatt, ca. 1500.',
          situation:
            'Ein Fürst drängt auf ein fertiges Gemälde, doch dein Meister will erst Lichtbrechung und Muskelverlauf noch genauer zeichnen. Was empfiehlst du?',
          options: [
            {
              id: 'termin',
              label: 'Das Gemälde abschließen, um die finanzielle Sicherheit der Werkstatt zu wahren',
              perspective: 'Wirtschaftliche Verlässlichkeit',
              historicalOutcome:
                'Leonardo verlor mehrfach Aufträge oder ließ Werke unvollendet — pünktliche Fertigstellung sicherte in der Renaissance Ansehen und Lohn.',
            },
            {
              id: 'studium',
              label: 'Die Naturbeobachtung fortführen und die Studien als langfristiges Kapital sehen',
              perspective: 'Neugier vor Zeitdruck',
              historicalOutcome:
                'Genau diese Skizzenbücher machen Leonardos Rang heute mit aus, auch wenn nur vergleichsweise wenige Gemälde vollendet wurden.',
            },
            {
              id: 'aufteilen',
              label: 'Gehilfen den Hauptauftrag malen lassen und selbst weiter forschen',
              perspective: 'Arbeitsteilung in der Werkstatt',
              historicalOutcome:
                'Große Renaissance-Werkstätten arbeiteten tatsächlich stark arbeitsteilig unter Leitung des Meisters.',
            },
          ],
          historicalContext:
            'Renaissance-Kunst entstand in gut organisierten Werkstätten zwischen handwerklicher Termintreue und neuer Naturbeobachtung.',
          sources: [
            {
              id: 'src-dil-it-leo',
              author: 'Giorgio Vasari',
              title: 'Vite: Leonardo da Vinci',
              yearOrPeriod: '1550 / 1568',
            },
          ],
        },
      },
      {
        lessonId: 'italien-rom-petersdom-barock',
        stationTitle: 'Rom: Pantheon, Petersdom & Barock',
        teaser: 'Antikes Betonwunder (609 Kirche), Neu-St.-Peter, Sixtina und Fontana di Trevi.',
        rewardArtifactIds: ['art-rom-pantheon-kuppel'],
        everydayFact: {
          id: 'fact-it-pantheon-regen',
          title: 'Regen mitten im Pantheon',
          body: 'Weil das runde Lichtauge (Opaion) offen bleibt, regnet es tatsächlich hinein — ein leicht gewölbter Marmorboden mit 22 Abflusslöchern leitet das Wasser sofort ab.',
          source: {
            id: 'src-fact-it-pantheon',
            author: 'Ministero della Cultura (Italien)',
            title: 'Pantheon Roma — Architektur und Entwässerung',
          },
        },
        dilemma: {
          id: 'dil-it-petersdom-1506',
          stationLessonId: 'italien-rom-petersdom-barock',
          title: 'Erhalten oder neu bauen?',
          roleLabel: 'Du berätst Papst Julius II. in Rom, Frühjahr 1506.',
          situation:
            'Die alte Basilika aus dem 4. Jahrhundert zeigt Risse und wirkt zu klein für die wachsende Christenheit. Ein kompletter Neubau kostet enorme Summen. Wie rätst du?',
          options: [
            {
              id: 'neubau',
              label: 'Einen monumentalen Neubau beginnen, der Roms Bedeutung sichtbar zeigt',
              perspective: 'Prestige und Zukunftsbild',
              historicalOutcome:
                'Genau so entschied Julius II. — doch die Finanzierung über Ablassgelder half mit, die Reformation nördlich der Alpen auszulösen.',
            },
            {
              id: 'sanieren',
              label: 'Die alte konstantinische Kirche behutsam sanieren und schützen',
              perspective: 'Bewahrung des Originals',
              historicalOutcome:
                'Einige Kardinäle und Zeitgenossen trauerten dem spätantiken Bauwerk tatsächlich nach; es wurde dennoch Stück für Stück abgetragen.',
            },
            {
              id: 'schrittweise',
              label: 'Nur das baufällige Chorhaus erneuern und das Langhaus erhalten',
              perspective: 'Begrenzte Kosten',
              historicalOutcome:
                'Aus Teilplänen erwuchs in 120 Jahren Bauzeit dennoch ein komplett neues Gotteshaus.',
            },
          ],
          historicalContext:
            'Der Bau von Neu-St.-Peter (1506–1626) prägte nicht nur die Kunstgeschichte Roms, sondern auch die Kirchenspaltung Europas.',
          sources: [
            {
              id: 'src-dil-it-peter',
              author: 'Musei Vaticani / Fabbrica di San Pietro',
              title: 'Baugeschichte Neu-St.-Peter (1506–1626)',
            },
          ],
        },
      },
      {
        lessonId: 'italien-risorgimento-1861',
        stationTitle: 'Italien 1861: Das Risorgimento',
        teaser: 'Cavour, Garibaldi, 1861 in Turin und die offene Nord-Süd-Frage.',
        rewardArtifactIds: [],
        everydayFact: {
          id: 'fact-it-sprache-1861',
          title: 'Wie wenige 1861 Italienisch sprachen',
          body: 'Sprachhistoriker schätzen, dass bei der Staatsgründung 1861 nur ein kleiner Bruchteil der Bevölkerung die gemeinsame Hochsprache aktiv beherrschte — Dialekte dominierten den Alltag.',
          source: {
            id: 'src-fact-it-risorg',
            author: 'Tullio De Mauro / Treccani',
            title: 'Storia linguistica dell’Italia unita',
          },
          uncertainty: {
            summary: 'Die genauen Prozentzahlen (zwischen ca. 2,5 % und 10 %) hängen von der Zählweise ab.',
          },
        },
        dilemma: {
          id: 'dil-it-risorg-1860',
          stationLessonId: 'italien-risorgimento-1861',
          title: 'Handeln bei Teano',
          roleLabel: 'Du stehst im Herbst 1860 im Lager Giuseppe Garibaldis.',
          situation:
            'Der Süden ist erobert, doch König Vittorio Emanuele II. rückt von Norden heran. Eine eigene Republik riskiert Bürgerkrieg und Eingreifen Frankreichs. Was rätst du?',
          options: [
            {
              id: 'uebergabe',
              label: 'Die eroberten Gebiete dem König übergeben, um die Einheit ohne Bürgerkrieg zu retten',
              perspective: 'Vorrang der Einheit',
              historicalOutcome:
                'Garibaldi wählte diesen Weg bei Teano am 26. Oktober 1860 — im März 1861 entstand das Königreich Italien.',
            },
            {
              id: 'republik',
              label: 'Auf einer sofortigen demokratischen Republik im Süden bestehen',
              perspective: 'Treue zu republikanischen Idealen',
              historicalOutcome:
                'Militärisch wäre die Republik sowohl gegen Piemont als auch gegen konservative Großmächte kaum zu halten gewesen.',
            },
            {
              id: 'autonomie',
              label: 'Breite Selbstverwaltungsrechte für den Süden vertraglich absichern',
              perspective: 'Schutz vor Zentralismus',
              historicalOutcome:
                'Tatsächlich setzte Turin einen starken Zentralstaat durch — was die Spannungen im Süden verschärfte.',
            },
          ],
          historicalContext:
            'Das Risorgimento schuf einen Nationalstaat, ließ aber soziale, kirchliche und regionale Gegensätze lange ungelöst.',
          sources: [
            {
              id: 'src-dil-it-risorg',
              author: 'bpb / Lucy Riall',
              title: 'Italienische Einigung (Risorgimento) 1859–1871',
            },
          ],
        },
      },
      {
        lessonId: 'italien-sprache-kultur',
        chapterTitle: 'Kapitel 3 · Sprache für unterwegs',
        stationTitle: 'Italienische Sprache & Kultur',
        teaser: '18 zentrale Begriffe für Kirchen, Plätze, Kunstwerke und unterwegs (it-IT).',
        rewardArtifactIds: [],
        everydayFact: {
          id: 'fact-it-dom-wort',
          title: 'Warum „duomo“ auch „Haus“ bedeutet',
          body: 'Das italienische Wort duomo stammt nicht vom Dachgewölbe, sondern vom lateinischen domus [Dei] — also „Haus Gottes“.',
          source: {
            id: 'src-fact-it-treccani',
            author: 'Treccani',
            title: 'Vocabolario italiano: duomo',
          },
        },
        dilemma: {
          id: 'dil-it-sprache-tag',
          stationLessonId: 'italien-sprache-kultur',
          title: 'Erster Tag in Florenz',
          roleLabel: 'Du stehst morgens auf einer kleinen Piazza in der Toskana.',
          situation:
            'Du suchst den Weg zur alten Kuppelkirche und stehst an einem Schild „Chiostro / Cappella“. Wie gehst du auf einen Einheimischen zu?',
          options: [
            {
              id: 'hoeflich',
              label: 'Mit „Buongiorno! Scusi, dove si trova il duomo?“ fragen',
              perspective: 'Höflicher Einstieg auf Italienisch',
              historicalOutcome:
                'Ein kurzes „Buongiorno“ und „Scusi“ gilt in Italien als zentraler Ausdruck von Respekt — danach hilft man fast überall gern weiter.',
            },
            {
              id: 'woerter',
              label: 'Erst die Hinweisschilder mithilfe von Wortstämmen wie cupola und piazza lesen',
              perspective: 'Eigenständig orientieren',
              historicalOutcome:
                'Wer lateinische Grundwörter kennt, findet Dom, Brücke (ponte) und Palast (palazzo) oft schon ohne Stadtplan.',
            },
            {
              id: 'danke',
              label: 'Am Schluss auf jeden Fall „Grazie, per favore“ für den Tipp sagen',
              perspective: 'Freundlicher Abschluss',
              historicalOutcome:
                'Kurz und natürlich: „Grazie mille!“ — „per favore“ nutzt man beim Bitten, „grazie“ beim Bedanken.',
            },
          ],
          historicalContext:
            'Viele italienische Begriffe für Kirchen und Kunst gingen europaweit in den Wortschatz über — von Fresko und Kuppel bis Loggia und Piazza.',
          sources: [
            {
              id: 'src-dil-it-lang',
              author: 'Treccani / Accademia della Crusca',
              title: 'Architektur- und Alltagswortschatz Italienisch',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'mittelalter',
    title: 'Mittelalter',
    subtitle: 'Frankenreich, Wikinger, Kathedralen, Hanse und die Pestwelle',
    periodLabel: 'ca. 500–1500 n. Chr.',
    epochId: 'mittelalter',
    themeId: 'mittelalter',
    coverImageSrc: 'images/chartres-kathedrale.webp',
    coverImageAlt: 'Gotische Kathedrale von Chartres mit Türmen und Strebewerk',
    summary:
      'Voll ausgebauter Mittelalter-Pfad: 5 Etappen zwischen Herrschaftsreformen, Seefahrt, gotischer Lichtarchitektur, Fernhandel der Hanse und tiefer Krisenzeit.',
    bossMixQuestionCount: 8,
    media: MITTELALTER_MEDIA_PACK,
    stations: [
      {
        lessonId: 'karl-der-grosse',
        teaser: 'Kaiserkrönung 800, Bildungsreformen und die Grenzen von Einhards Biografie.',
        rewardArtifactIds: ['art-silberdenar-karl'],
        everydayFact: {
          id: 'fact-ma-karl-pfund',
          title: 'Das Silberpfund als Geldstandard',
          body: 'Nach Karls Reform (794) wurden aus einem Pfund Silber 240 Denare geschlagen — diese Rechnung (1 Pfund = 20 Schillinge = 240 Pfennige) prägte Europa bis nach Großbritannien 1971.',
          source: {
            id: 'src-fact-ma-karl',
            author: 'Karl der Große (Hofkanzlei)',
            title: 'Capitulare Francofurtense (794), Kap. 5',
          },
        },
        dilemma: {
          id: 'dil-ma-karl-800',
          stationLessonId: 'karl-der-grosse',
          title: 'Krönung in Rom — Geschenk oder Risiko?',
          roleLabel: 'Du berätst Karl den Großen im Winter 800 in Rom.',
          situation:
            'Papst Leo III. will dir zu Weihnachten die römische Kaiserkrone aufsetzen. Das erhöht dein Ansehen im Westen, verärgert aber das Oströmische Reich in Konstantinopel. Wie entscheidest du?',
          options: [
            {
              id: 'annehmen',
              label: 'Die Krone annehmen und den neuen Rang mit Reformen im Reich untermauern',
              perspective: 'Anspruch auf westliche Führungsrolle',
              historicalOutcome:
                'Karl wurde am 25. Dezember 800 gekrönt; später rang er jahrelang um diplomatische Anerkennung aus Konstantinopel.',
            },
            {
              id: 'verhandeln',
              label: 'Zuerst ein Abkommen mit Konstantinopel aushandeln',
              perspective: 'Außenpolitische Vorsicht',
              historicalOutcome:
                'Einhard behauptet, Karl sei von der Krönung überrascht gewesen — Historiker werten das jedoch meist als politische Inszenierung.',
            },
            {
              id: 'ablehnen',
              label: 'Beim Titel „König der Franken und Langobarden“ bleiben',
              perspective: 'Unabhängigkeit vom Papst',
              historicalOutcome:
                'Ein Verzicht hätte verhindert, dass Päpste später dauerhaft das Recht beanspruchten, Kaiser zu krönen.',
            },
          ],
          historicalContext:
            'Die Krönung von 800 schuf eine neue politische Ordnung im Westen, deren Verhältnis zwischen Papsttum und Kaisertum das gesamte Mittelalter prägte.',
          sources: [
            {
              id: 'src-dil-ma-karl',
              author: 'Einhard / Fränkische Reichsannalen',
              title: 'Vita Karoli Magni, Kap. 28 & Annales regni Francorum',
            },
          ],
        },
      },
      {
        lessonId: 'wikinger-seefahrt',
        teaser: 'Klinkerschiffe, Handel im Norden und warum Hörnerhelme eine Erfindung sind.',
        rewardArtifactIds: ['art-oseberg-schiff'],
        everydayFact: {
          id: 'fact-ma-wikinger-1021',
          title: 'Exaktes Holzdatum dank Sonnensturm',
          body: 'An einem extremen Radiokarbon-Sprung des Jahres 993 n. Chr. konnten Forschende 2021/2022 nachweisen, dass Menschen in L’Anse aux Meadows (Neufundland) exakt im Jahr 1021 Holz schlugen.',
          source: {
            id: 'src-fact-ma-wikinger',
            author: 'Margot Kuitems et al.',
            title: 'Nature 601: European presence in the Americas in AD 1021',
          },
        },
        dilemma: {
          id: 'dil-ma-wikinger-jelling',
          stationLessonId: 'wikinger-seefahrt',
          title: 'Alter Glaube oder neuer Königsschutz?',
          roleLabel: 'Du bist Händler in Jütland zur Zeit Harald Blauzahns, um 965 n. Chr.',
          situation:
            'König Harald lässt sich taufen und verkündet auf einem Runenstein, die Dänen seien nun Christen. Ein Teil deiner Familie hält noch an den alten Göttern fest. Wie reagierst du?',
          options: [
            {
              id: 'taufe',
              label: 'Dich taufen lassen, um in christlichen Häfen leichter Handel zu treiben',
              perspective: 'Wirtschaftliche Öffnung',
              historicalOutcome:
                'Die Annahme des Christentums öffnete Dänemark diplomatisch und wirtschaftlich stärker nach Mitteleuropa.',
            },
            {
              id: 'doppelt',
              label: 'Öffentlich den König achten, privat aber alte Bräuche beibehalten',
              perspective: 'Übergang ohne Bruch',
              historicalOutcome:
                'Archäologische Grabfunde zeigen tatsächlich jahrzehntelange Übergangsphasen mit christlichen und älteren Symbolen nebeneinander.',
            },
            {
              id: 'beharren',
              label: 'Offen bei den alten Traditionen bleiben',
              perspective: 'Treue zur Herkunft',
              historicalOutcome:
                'In Teilen Skandinaviens hielten sich ältere Kulte noch über eine Generation nach der königlichen Taufe.',
            },
          ],
          historicalContext:
            'Christianisierung war im Norden selten ein einziger Tag, sondern ein schrittweiser Prozess zwischen Politik, Handel und Alltagsglauben.',
          sources: [
            {
              id: 'src-dil-ma-wik',
              author: 'Harald Blauzahn / Adam von Bremen',
              title: 'Runenstein von Jelling (DR 42) & Gesta Hammaburgensis II',
            },
          ],
        },
      },
      {
        lessonId: 'hochmittelalter-kathedralen',
        teaser: 'Spitzbogen, Strebewerk und die Bauhütten wachsender Städte.',
        rewardArtifactIds: ['art-chartres-fensterrose'],
        everydayFact: {
          id: 'fact-ma-chartres-bauzeit',
          title: 'Jahrzehnte statt „über Nacht“',
          body: 'Nach dem Stadtbrand von 1194 gelang in Chartres ein außergewöhnlich schneller Neubau — dennoch arbeiteten Steinmetze, Zimmerleute und Glaser über mehr als drei Jahrzehnte am Hauptschiff und den Rosen.',
          source: {
            id: 'src-fact-ma-chartres',
            author: 'UNESCO World Heritage Centre',
            title: 'Chartres Cathedral (World Heritage List, Ref. 81)',
          },
        },
        dilemma: {
          id: 'dil-ma-kathedrale-1194',
          stationLessonId: 'hochmittelalter-kathedralen',
          title: 'Großes Risiko für mehr Licht?',
          roleLabel: 'Du leitest 1194 eine Bauhütte nach dem Brand der alten Kirche.',
          situation:
            'Die Bürger wollen ein helles, hohes Gotteshaus mit riesigen Glasfenstern. Die neuen dünnen Mauern erfordern jedoch mutiges außenliegendes Strebewerk. Wie entscheidest du?',
          options: [
            {
              id: 'gotik',
              label: 'Spitzbogen, Rippengewölbe und Strebewerk wagen',
              perspective: 'Technische Neuerung',
              historicalOutcome:
                'Die Kombination leitete die Last gezielt nach außen ab und machte farbig durchflutete Kathedralen wie Chartres überhaupt erst möglich.',
            },
            {
              id: 'romanik',
              label: 'Bewährte dicke Mauern mit kleinen Fenstern beibehalten',
              perspective: 'Maximale Sicherheit',
              historicalOutcome:
                'Ältere romanische Kirchen waren sehr stabil, blieben im Innenraum aber deutlich dunkler.',
            },
            {
              id: 'modell',
              label: 'Erst kleinere Seitenkapellen testen und Erfahrungen sammeln',
              perspective: 'Schrittweises Lernen',
              historicalOutcome:
                'Tatsächlich entwickelten Bauhütten wie Villard de Honnecourt ihre Geometrie aus praktischen Skizzen und schrittweiser Erprobung.',
            },
          ],
          historicalContext:
            'Gotische Großbauten waren Hochleistungen mittelalterlicher Statik, Logistik und städtischer Finanzierung — das Gegenteil eines „finsteren“ Stillstands.',
          sources: [
            {
              id: 'src-dil-ma-kath',
              author: 'Abt Suger / Villard de Honnecourt',
              title: 'De administratione (1144) & Bauhüttenbuch (MS Fr 19093)',
            },
          ],
        },
      },
      {
        lessonId: 'mittelalter-hanse',
        stationTitle: 'Die Hanse: Koggen & Kontore',
        teaser: 'Kaufmannsbund, Bremer Kogge (1380), Lübecker Holstentor und die vier Kontore.',
        rewardArtifactIds: ['art-bremer-kogge'],
        everydayFact: {
          id: 'fact-ma-hanse-salz',
          title: 'Salz als „weißes Gold“ der Ostsee',
          body: 'Ohne Kühlung war Salz aus Lüneburg entscheidend, um Ostseehering haltbar zu machen — auf der „Alten Salzstraße“ gelangte es per Schiff und Wagen bis nach Lübeck.',
          source: {
            id: 'src-fact-ma-hanse',
            author: 'Europäisches Hansemuseum Lübeck',
            title: 'Salz, Stockfisch und der Alltag des Hansehandels',
          },
        },
        dilemma: {
          id: 'dil-ma-hanse-1367',
          stationLessonId: 'mittelalter-hanse',
          title: 'Handelsblockade oder offener Krieg?',
          roleLabel: 'Du sitzt 1367 als Ratsherr deiner Stadt auf dem Hansetag in Köln.',
          situation:
            'Der dänische König Waldemar IV. erhöht Zölle im Öresund und erobert Visby. Viele Städte fürchten hohe Kosten eines Seekriegs. Wie stimmst du?',
          options: [
            {
              id: 'konfoederation',
              label: 'Mit anderen Städten eine gemeinsame Flotte und Blockade finanzieren',
              perspective: 'Geschlossene Gegenwehr',
              historicalOutcome:
                'Die Kölner Konföderation setzte sich durch — der Friede von Stralsund (1370) sicherte der Hanse jahrzehntelange Vorrechte.',
            },
            {
              id: 'blockade',
              label: 'Nur wirtschaftliche Boykotte ohne eigene Kriegsschiffe verhängen',
              perspective: 'Kosten begrenzen',
              historicalOutcome:
                'Ohne militärischen Druck ignorierten Fürsten reine Handelssperren oft — gerade bei lebenswichtigen Seeengen.',
            },
            {
              id: 'einzeln',
              label: 'Mit dem König allein einen günstigen Sonderzoll aushandeln',
              perspective: 'Eigennutz vor Bündnis',
              historicalOutcome:
                'Einzelabkommen schwächten das gesamte Netzwerk — genau deshalb hielt man gemeinsame Hansetage ab.',
            },
          ],
          historicalContext:
            'Die Hanse war kein Reich, konnte aber in Krisen wie 1367–1370 kurzzeitig erstaunliche gemeinsame Schlagkraft entfalten.',
          sources: [
            {
              id: 'src-dil-ma-hanse',
              author: 'Philippe Dollinger / Europäisches Hansemuseum Lübeck',
              title: 'Die Hanse (Kölner Konföderation & Friede von Stralsund 1370)',
            },
          ],
        },
      },
      {
        lessonId: 'pest-spaetmittelalter',
        teaser: 'Der „Schwarze Tod“ 1347–1353, DNA-Funde und der Mythos der Schnabelmaske.',
        rewardArtifactIds: ['art-pest-chronik-tournai'],
        everydayFact: {
          id: 'fact-ma-pest-maske',
          title: 'Die Schnabelmaske kam 300 Jahre später',
          body: 'Die berühmte Pest-Schnabelmaske gehörte nicht ins Jahr 1348: Sie ist erst im 17. Jahrhundert belegt, unter anderem durch einen Stich von Paulus Fürst aus dem Jahr 1656.',
          source: {
            id: 'src-fact-ma-pest',
            author: 'Manfred Vasold / bpb',
            title: 'Die Pest — Ausbreitung und spätere Mythen',
          },
        },
        dilemma: {
          id: 'dil-ma-pest-1348',
          stationLessonId: 'pest-spaetmittelalter',
          title: 'Gerüchte in der Krise',
          roleLabel: 'Du bist Mitglied eines Stadtrats im Jahr 1348.',
          situation:
            'Fast täglich sterben Menschen an der unbekannten Seuche. Panik breitet sich aus; einzelne Gruppen fordern Gewalt gegen Minderheiten und werfen ihnen Brunnenvergiftung vor. Was tust du?',
          options: [
            {
              id: 'schutz',
              label: 'Wachen aufstellen, Gerüchte stoppen und Hafen-/Handelswege abschotten',
              perspective: 'Rechtsschutz und praktische Vorsorge',
              historicalOutcome:
                'Einige Räte versuchten Schutzmaßnahmen (später entstand in Ragusa/Venedig die Quarantäne); an vielen Orten versagte der Schutz jedoch tragisch.',
            },
            {
              id: 'isolation',
              label: 'Krankenhäuser und Vorräte außerhalb der Stadtmauern einrichten',
              perspective: 'Trennung von Gesunden und Kranken',
              historicalOutcome:
                'Ohne Kenntnis von Yersinia pestis blieb die medizinische Hilfe machtlos, räumliche Trennung senkte aber teils die Ansteckung.',
            },
            {
              id: 'schweigen',
              label: 'Abwarten, um die wütende Menge nicht gegen den Rat aufzubringen',
              perspective: 'Angst vor Aufruhr',
              historicalOutcome:
                'Wo Behörden nachgaben oder untätig blieben, kam es zwischen 1348 und 1350 zu grausamen Pogromen gegen jüdische Gemeinden.',
            },
          ],
          historicalContext:
            'Die Pestwelle 1347–1353 zeigt, wie tödlich fehlendes Wissen in Krisen auf Angst und Sündenbock-Denken treffen kann.',
          sources: [
            {
              id: 'src-dil-ma-pest',
              author: 'Giovanni Boccaccio / Manfred Vasold (bpb)',
              title: 'Decamerone (Erster Tag) & Pestpogrome 1348–1350',
            },
          ],
        },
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
      'Voll ausgebauter Pfad: 4 Etappen, wie Drucktechnik, Naturbeobachtung, Kirchenspaltung und globale Seewege Europa und die Welt dauerhaft vernetzten.',
    bossMixQuestionCount: 7,
    media: FRUEHE_NEUZEIT_MEDIA_PACK,
    stations: [
      {
        lessonId: 'gutenberg-buchdruck',
        teaser: 'Bewegliche Metalllettern als Medienrevolution Europas.',
        rewardArtifactIds: ['art-gutenberg-bibel'],
        everydayFact: {
          id: 'fact-fnz-gutenberg-farbe',
          title: 'Warum normale Tinte versagte',
          body: 'Dünnflüssige Schreibtinte perlte an Gutenbergs Metalllettern einfach ab — erst eine dickflüssige Druckfarbe auf Leinöl- und Rußbasis haftete gleichmäßig am Typensatz.',
          source: {
            id: 'src-fact-fnz-gutenberg',
            author: 'Gutenberg-Museum Mainz / Jost Amman',
            title: 'Drucktechnik und Ständebuch (1568)',
          },
        },
        dilemma: {
          id: 'dil-fnz-gutenberg-1455',
          stationLessonId: 'gutenberg-buchdruck',
          title: 'Kredit und Kontrolle der Presse',
          roleLabel: 'Du arbeitest um 1455 als Drucker in Mainz neben Johannes Gutenberg.',
          situation:
            'Das Geld aus dem Kredit von Johann Fust reicht kaum für Pergament, Papier und die 42-zeilige Bibel. Fust fordert Mitsprache und Rückzahlung. Wie entscheidest du?',
          options: [
            {
              id: 'offenlegung',
              label: 'Werkstattanteile an Fust abgeben, um die Bibel-Auflage sicher fertigzustellen',
              perspective: 'Finanzielle Absicherung vor alleiniger Kontrolle',
              historicalOutcome:
                'Im Rechtsstreit von 1455 (Helmasperger-Notariatsinstrument) übernahm Fust große Teile von Werkstatt und Material — die Bibel gelangte dennoch auf den Markt.',
            },
            {
              id: 'schneller',
              label: 'Kleinere, schneller verkäufliche Drucke wie Ablassbriefe vorziehen',
              perspective: 'Kurzfristige Einnahmen',
              historicalOutcome:
                'Tatsächlich druckten frühe Werkstätten lukrative Einblattdrucke und Schulbücher, um teure Großprojekte mitzufinanzieren.',
            },
            {
              id: 'geheimnis',
              label: 'Die genaue Technik des Handgießinstruments streng geheim halten',
              perspective: 'Vorsprung sichern',
              historicalOutcome:
                'Schon wenige Jahrzehnte nach 1455 verbreiteten ehemalige Gesellen den Buchdruck in über 200 europäische Städte.',
            },
          ],
          historicalContext:
            'Gutenbergs Durchbruch war ebenso sehr eine wirtschaftliche wie eine technische Leistung — mit hohem Kapitalbedarf und riskanter Vorfinanzierung.',
          sources: [
            {
              id: 'src-dil-fnz-gut',
              author: 'Ulrich Helmasperger / Enea Silvio Piccolomini',
              title: 'Helmasperger-Notariatsinstrument & Brief an Kardinal Carvajal (1455)',
            },
          ],
        },
      },
      {
        lessonId: 'leonardo-renaissance',
        teaser: 'Beobachtung, Notizbücher und die Werkstattkultur der Renaissance.',
        rewardArtifactIds: ['art-vitruvianischer-mensch'],
        everydayFact: {
          id: 'fact-fnz-leo-linkshaender',
          title: 'Notizbücher in Spiegelschrift',
          body: 'Der Linkshänder Leonardo schrieb viele seiner über 7.000 erhaltenen Seiten von rechts nach links in Spiegelschrift — vermutlich vor allem, um frische Tinte nicht zu verwischen.',
          source: {
            id: 'src-fact-fnz-leo',
            author: 'Leonardo da Vinci / Gallerie dell’Accademia',
            title: 'Uomo vitruviano und Skizzenbücher',
          },
          uncertainty: {
            summary: 'Ob Spiegelschrift daneben auch Geheimhaltung diente, ist nicht eindeutig belegt.',
          },
        },
        dilemma: {
          id: 'dil-fnz-leo-1500',
          stationLessonId: 'leonardo-renaissance',
          title: 'Idee auf Papier oder fertiger Auftrag?',
          roleLabel: 'Du bist um 1500 ein junger Zeichner in Leonardos Werkstatt.',
          situation:
            'Ein Stadtrat verlangt endlich den vereinbarten Entwurf, doch dein Meister untersucht lieber noch Wasserwirbel und Muskelzüge. Was rätst du ihm?',
          options: [
            {
              id: 'abgabe',
              label: 'Einen abgeschlossenen Zwischenstand abliefern, damit die Werkstatt bezahlt bleibt',
              perspective: 'Verlässlichkeit gegenüber dem Auftraggeber',
              historicalOutcome:
                'Leonardos Perfektionismus führte wiederholt zu abgebrochenen Aufträgen — dennoch schätzten Fürsten seine Vielseitigkeit.',
            },
            {
              id: 'forschung',
              label: 'Die genauen Naturstudien weiterführen, auch wenn das Projekt sich verzögert',
              perspective: 'Erkenntnisgewinn vor Zeitplan',
              historicalOutcome:
                'Viele seiner wegweisenden Skizzen — etwa zur Anatomie oder Strömungslehre — wurden erst Jahrhunderte später veröffentlicht.',
            },
            {
              id: 'team',
              label: 'Teilaufgaben an erfahrene Werkstattgehilfen übergeben',
              perspective: 'Arbeitsteilung im Atelier',
              historicalOutcome:
                'Große Renaissance-Werkstätten verbanden tatsächlich Meisterentwürfe mit der Arbeit qualifizierter Gehilfen.',
            },
          ],
          historicalContext:
            'Die Verbindung von Handwerk, Beobachtung und Zeichnung machte Leonardo zum Sinnbild der Renaissance — jenseits des Mythos vom unfehlbaren „Alleskönner“.',
          sources: [
            {
              id: 'src-dil-fnz-leo',
              author: 'Leonardo da Vinci / Giorgio Vasari',
              title: 'Pariser Manuskript B & Vite (1550/1568)',
            },
          ],
        },
      },
      {
        lessonId: 'reformation-1517',
        teaser: 'Ablassstreit, Flugschriftenboom und der Weg bis 1555.',
        rewardArtifactIds: ['art-luther-thesen-1517'],
        everydayFact: {
          id: 'fact-fnz-ref-flugschrift',
          title: 'Das erste Massenmedium Europas',
          body: 'Während Luthers lateinische Thesen 1517 zunächst für Gelehrte gedacht waren, sorgten übersetzte Flugschriften auf Deutsch binnen Wochen für eine reichsweite Debatte.',
          source: {
            id: 'src-fact-fnz-ref',
            author: 'DHM / LeMO & bpb',
            title: 'Die Reformation und der Buchdruck',
          },
        },
        dilemma: {
          id: 'dil-fnz-ref-1521',
          stationLessonId: 'reformation-1517',
          title: 'Widerrufen oder bleiben?',
          roleLabel: 'Du beobachtest im April 1521 als Gesandter einer Reichsstadt den Reichstag zu Worms.',
          situation:
            'Kaiser Karl V. fordert Martin Luther auf, seine Schriften zu widerrufen. Ein offener Bruch spaltet Kirche und Reich — ein Schweigen lässt Streitfragen ungelöst. Wie beurteilst du die Lage?',
          options: [
            {
              id: 'gewissen',
              label: 'Luthers Berufung auf Schrift und Gewissen als mutiges Prinzip verteidigen',
              perspective: 'Vorrang persönlicher Überzeugung',
              historicalOutcome:
                'Luther verweigerte den Widerruf — doch die Überlieferung „Hier stehe ich, ich kann nicht anders“ ist quellenkritisch unsicher.',
            },
            {
              id: 'vermittlung',
              label: 'Ein allgemeines Konzil fordern, um den offenen Kirchenbruch zu verhindern',
              perspective: 'Einheit durch Verhandlung',
              historicalOutcome:
                'Viele Humanisten und Fürsten hofften jahrelang auf ein Konzil — die Trennung verfestigte sich dennoch bis 1555.',
            },
            {
              id: 'ordnung',
              label: 'Die Reichsordnung über den Streit stellen und die Reichsacht mittragen',
              perspective: 'Politische Stabilität wahren',
              historicalOutcome:
                'Mit dem Wormser Edikt wurde Luther geächtet, doch der Schutz durch Kurfürst Friedrich den Weisen ließ die Reformation weiterwachsen.',
            },
          ],
          historicalContext:
            'In Worms prallten kaiserliche Ordnung, päpstliche Autorität und gedruckte Öffentlichkeit frontal aufeinander — erst 1555 brachte der Augsburger Religionsfrieden einen brüchigen Ausgleich.',
          sources: [
            {
              id: 'src-dil-fnz-ref',
              author: 'Martin Luther / DHM LeMO / bpb',
              title: 'Brief 31.10.1517 (WA Br 1) & Reichstag zu Worms 1521',
            },
          ],
        },
      },
      {
        lessonId: 'kolumbus-amerikas-1492',
        teaser: 'Irrtümer über die Erdkugel, Waldseemüller-Karte und Columbian Exchange.',
        rewardArtifactIds: ['art-waldseemueller-1507'],
        everydayFact: {
          id: 'fact-fnz-kol-teller',
          title: 'Tomate und Kartoffel waren neu',
          body: 'Vor 1492 kannte Europa weder Kartoffeln noch Tomaten, Mais oder Kakao — erst der „Columbian Exchange“ brachte diese Pflanzen in die Alte Welt, zugleich aber auch tödliche Seuchen nach Amerika.',
          source: {
            id: 'src-fact-fnz-kol',
            author: 'Alfred W. Crosby',
            title: 'The Columbian Exchange (1972)',
          },
        },
        dilemma: {
          id: 'dil-fnz-kol-1511',
          stationLessonId: 'kolumbus-amerikas-1492',
          title: 'Hinschauen oder profitieren?',
          roleLabel: 'Du bist um 1511 ein spanischer Schreiber auf der Karibikinsel Hispaniola.',
          situation:
            'Du erlebst, wie das Encomienda-System indigene Taíno zur Zwangsarbeit presst und Krankheiten ganze Dörfer auslöschen. Ein Priester fordert, alles nach Spanien zu melden. Was tust du?',
          options: [
            {
              id: 'bericht',
              label: 'Die Gewalt offen dokumentieren und Beschwerde an die Krone senden',
              perspective: 'Zeugnis gegen Unrecht',
              historicalOutcome:
                'Chronisten wie Bartolomé de las Casas klagten die Misshandlungen an — die Krone erließ Schutzgesetze, die in Übersee aber oft unterlaufen wurden.',
            },
            {
              id: 'schweigen',
              label: 'Das System hinnehmen, um deine eigene Stellung in der Kolonie nicht zu verlieren',
              perspective: 'Anpassung an koloniale Macht',
              historicalOutcome:
                'Ein Großteil der Siedler und Beamten profitierte direkt von Goldabbau und Landvergabe — die indigene Bevölkerung brach dramatisch ein.',
            },
            {
              id: 'reform',
              label: 'Begrenzte Arbeitsregeln vorschlagen, ohne die Kolonie grundsätzlich infrage zu stellen',
              perspective: 'Milderung statt Bruch',
              historicalOutcome:
                'Die „Leyes Nuevas“ (1542) versuchten Reformen, stießen jedoch auf heftigen Widerstand der Encomenderos vor Ort.',
            },
          ],
          historicalContext:
            'Das Jahr 1492 bedeutete nicht einfach eine „Entdeckung“, sondern das Zusammentreffen längst bewohnter Welten — mit globalem Pflanzenaustausch ebenso wie extremer Gewalt.',
          sources: [
            {
              id: 'src-dil-fnz-kol',
              author: 'Bartolomé de las Casas / bpb',
              title: 'Brevísima relación (1552) & 1492 Einordnung',
            },
          ],
        },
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
      'Voll ausgebauter Pfad: 4 Etappen über Menschenrechte 1789, Industrialisierung, das Ringen um 1848/49 und die Berliner Afrika-Konferenz 1884/85.',
    bossMixQuestionCount: 7,
    media: JAHRHUNDERT_19_MEDIA_PACK,
    stations: [
      {
        lessonId: 'aufklaerung-franzoesische-revolution',
        teaser: 'Menschenrechte 1789, Widersprüche und Radikalisierung.',
        rewardArtifactIds: ['art-menschenrechte-1789'],
        everydayFact: {
          id: 'fact-j19-frrev-kalender',
          title: 'Zehn-Tage-Woche in Frankreich',
          body: 'Ab 1793 führte die Republik einen eigenen Revolutionskalender mit Monaten wie „Thermidor“ und Zehn-Tage-Wochen ein — bei vielen Handwerkern war er unbeliebt, weil seltener arbeitsfrei war.',
          source: {
            id: 'src-fact-j19-frrev',
            author: 'bpb / DHM LeMO',
            title: 'Die Französische Revolution 1789–1799',
          },
        },
        dilemma: {
          id: 'dil-j19-frrev-1791',
          stationLessonId: 'aufklaerung-franzoesische-revolution',
          title: 'Rechte für alle — wirklich?',
          roleLabel: 'Du bist im September 1791 Zuhörer auf der Tribüne in Paris.',
          situation:
            'Die Erklärung von 1789 verkündet, alle Menschen seien frei und gleich an Rechten. Olympe de Gouges legt eine Gegenschrift für Frauenrechte vor. Wie stellst du dich dazu?',
          options: [
            {
              id: 'frauenrechte',
              label: 'De Gouges unterstützen und das Wahlrecht auch für Frauen einfordern',
              perspective: 'Konsequente Auslegung der Gleichheit',
              historicalOutcome:
                'Die Revolution schloss Frauen dennoch von politischen Bürgerrechten aus; Olympe de Gouges wurde 1793 hingerichtet.',
            },
            {
              id: 'schrittweise',
              label: 'Erst die junge Verfassung absichern und spätere Reformen abwarten',
              perspective: 'Stabilität vor Erweiterung',
              historicalOutcome:
                'Viele gemäßigte Abgeordnete fürchteten Unruhen — in den folgenden Kriegs- und Krisenjahren radikalisierte sich die Revolution dennoch.',
            },
            {
              id: 'rolle',
              label: 'Sich auf rechtliche Gleichheit der Männer beschränken',
              perspective: 'Zeitgenössische Mehrheitsmeinung',
              historicalOutcome:
                'Genau diese Begrenzung zeigt den tiefen Widerspruch zwischen dem Anspruch von 1789 und der gesellschaftlichen Praxis.',
            },
          ],
          historicalContext:
            'Die Französische Revolution formulierte moderne Grundrechte, blieb aber bei Frauen und versklavten Menschen in den Kolonien zunächst widersprüchlich.',
          sources: [
            {
              id: 'src-dil-j19-frrev',
              author: 'Olympe de Gouges / Französische Nationalversammlung',
              title: 'Déclaration des droits de la femme (1791) & Déclaration (1789)',
            },
          ],
        },
      },
      {
        lessonId: 'industrielle-revolution',
        teaser: 'Kohle, Dampf, Schiene und die neue soziale Frage.',
        rewardArtifactIds: ['art-stephenson-rocket'],
        everydayFact: {
          id: 'fact-j19-ind-zeit',
          title: 'Die Eisenbahn erschuf eine einheitliche Uhrzeit',
          body: 'Vor dem Eisenbahnnetz hatte fast jede Stadt ihre eigene Ortszeit nach der Sonne — erst feste Fahrpläne erzwangen landesweit abgestimmte „Eisenbahnzeiten“.',
          source: {
            id: 'src-fact-j19-ind',
            author: 'Robert C. Allen / Science Museum Group',
            title: 'Industrialisierung, Eisenbahn und Zeitmessung',
          },
        },
        dilemma: {
          id: 'dil-j19-ind-1833',
          stationLessonId: 'industrielle-revolution',
          title: 'Löhne gegen Kinderschutz',
          roleLabel: 'Du bist 1833 Abgeordneter im britischen Parlament.',
          situation:
            'Berichte dokumentieren 12-Stunden-Schichten von Kindern in Textilfabriken. Fabrikanten warnen vor Wettbewerbsverlust; arme Familien sind auf jedes Einkommen angewiesen. Wie stimmst du?',
          options: [
            {
              id: 'inspektoren',
              label: 'Den Factory Act mit klaren Altersgrenzen und bezahlten Inspektoren unterstützen',
              perspective: 'Durchsetzbarer Staatsschutz',
              historicalOutcome:
                'Der Factory Act 1833 schuf erstmals bezahlte Fabrikinspektoren — ein vorsichtiger, aber wichtiger Schritt zu moderner Arbeitspolitik.',
            },
            {
              id: 'ausnahmen',
              label: 'Nur freiwillige Empfehlungen an die Unternehmer aussprechen',
              perspective: 'Eingriff in die Wirtschaft vermeiden',
              historicalOutcome:
                'Frühere Gesetze ohne Kontrollen (z. B. 1819) waren in der Praxis weitgehend wirkungslos geblieben.',
            },
            {
              id: 'bildung',
              label: 'Mindestarbeitsalter strenger koppeln und verpflichtende Schulstunden ergänzen',
              perspective: 'Schutz durch Bildung',
              historicalOutcome:
                'Tatsächlich schrieb das Gesetz von 1833 auch zwei Stunden Schulunterricht täglich vor — anfangs jedoch schwer zu überwachen.',
            },
          ],
          historicalContext:
            'Dampfkraft und Eisenbahn steigerten Produktivität und Mobilität massiv, schufen aber zugleich harte Arbeitsbedingungen und die moderne „Soziale Frage“.',
          sources: [
            {
              id: 'src-dil-j19-ind',
              author: 'Britisches Parlament / Friedrich Engels',
              title: 'Factory Act 1833 & Lage der arbeitenden Klasse (1845)',
            },
          ],
        },
      },
      {
        lessonId: 'wiener-kongress-1848',
        teaser: 'Restauration nach 1815 und der Aufbruch zur Paulskirchenverfassung.',
        rewardArtifactIds: ['art-paulskirchenverfassung-1849'],
        everydayFact: {
          id: 'fact-j19-1848-grundrechte',
          title: 'Die Grundrechte kamen ins Grundgesetz zurück',
          body: 'Obwohl die Paulskirchenverfassung 1849 scheiterte, übernahmen sowohl die Weimarer Reichsverfassung (1919) als auch das Grundgesetz (1949) zentrale Ideen ihres Grundrechtskatalogs.',
          source: {
            id: 'src-fact-j19-1848',
            author: 'Frankfurter Nationalversammlung',
            title: 'Paulskirchenverfassung, Abschnitt VI (28. März 1849)',
          },
        },
        dilemma: {
          id: 'dil-j19-1849-krone',
          stationLessonId: 'wiener-kongress-1848',
          title: 'Einheit mit welchem Preis?',
          roleLabel: 'Du sitzt im März 1849 als Abgeordneter in der Frankfurter Paulskirche.',
          situation:
            'Ein einheitliches Reich mit Österreich scheint unmöglich, weil die Habsburger ihren Vielvölkerstaat nicht teilen wollen. Ihr müsst entscheiden, wem ihr die Kaiserkrone anbietet.',
          options: [
            {
              id: 'kleindeutsch',
              label: 'Für die „kleindeutsche“ Lösung mit Preußens König als Verfassungs-Oberhaupt stimmen',
              perspective: 'Pragmatische Einigungschance',
              historicalOutcome:
                'Die knappe Mehrheit wählte diesen Weg — doch Preußens König Friedrich Wilhelm IV. lehnte die Krone im April 1849 ab.',
            },
            {
              id: 'grossdeutsch',
              label: 'Auf einer „großdeutschen“ Lösung unter Einschluss Österreichs beharren',
              perspective: 'Historische Tradition des Alten Reiches',
              historicalOutcome:
                'Wien war nicht bereit, seine nicht-deutschen Länder zu trennen — die Frage blockierte die Debatte monatelang.',
            },
            {
              id: 'republik',
              label: 'Ganz auf einen erblichen Kaiser verzichten und eine Republik fordern',
              perspective: 'Demokratische Konsequenz',
              historicalOutcome:
                'Eine Mehrheit in der Paulskirche hielt die Monarchie für stabiler und fürchtete eine erneute Eskalation wie in Frankreich 1793.',
            },
          ],
          historicalContext:
            'Die Revolution 1848/49 scheiterte an fürstlicher Machtpolitik und inneren Zielkonflikten — ihre Grundrechtsidee blieb jedoch der wichtigste Vorläufer der deutschen Demokratie.',
          sources: [
            {
              id: 'src-dil-j19-1848',
              author: 'Frankfurter Nationalversammlung / Wiener Kongressakte',
              title: 'Verfassung des Deutschen Reiches (28. März 1849)',
            },
          ],
        },
      },
      {
        lessonId: 'kolonialismus-berliner-konferenz',
        teaser: 'Die Berliner Konferenz 1884/85 und koloniale Grenzziehung ohne Afrika.',
        rewardArtifactIds: ['art-kongoakte-1885'],
        everydayFact: {
          id: 'fact-j19-kol-teilnehmer',
          title: '14 Staaten — 0 afrikanische Stimmen',
          body: 'Neben europäischen Mächten saßen in Berlin auch die USA und das Osmanische Reich am Verhandlungstisch; Reiche und Gesellschaften Afrikas waren dagegen gar nicht eingeladen.',
          source: {
            id: 'src-fact-j19-kol',
            author: 'DHM / LeMO',
            title: 'Die Berliner Konferenz 1884/85',
          },
        },
        dilemma: {
          id: 'dil-j19-kol-1885',
          stationLessonId: 'kolonialismus-berliner-konferenz',
          title: 'Vertrag am grünen Tisch',
          roleLabel: 'Du bist ein kritischer Beobachter in Berlin, Februar 1885.',
          situation:
            'Die Diplomaten feiern die Kongoakte als Friedenswerk, weil sie Handelsfreiheit zusagt und Kriege zwischen Europäern vermeidet — doch kein afrikanischer Vertreter durfte mitsprechen. Wie ordnest du das ein?',
          options: [
            {
              id: 'kritik',
              label: 'Offen benennen, dass die „Friedensregel“ nur europäische Rivalität ordnet — nicht das Wohl Afrikas',
              perspective: 'Quellenkritische Perspektive',
              historicalOutcome:
                'Genau so urteilt die moderne Forschung: Artikel 34/35 („effektive Okkupation“) heizten den kolonialen Wettlauf bis 1914 sogar an.',
            },
            {
              id: 'handel',
              label: 'Das Abkommen als reines Handels- und Schifffahrtsregelwerk werten',
              perspective: 'Enge diplomatische Lesart',
              historicalOutcome:
                'Formell stand tatsächlich der Handel im Vordergrund — doch in der Praxis rechtfertigte die Akte koloniale Gewalt, etwa im Kongo-Freistaat.',
            },
            {
              id: 'folgen',
              label: 'Die späteren Grenzverträge bis 1914 gesondert als Hauptursache untersuchen',
              perspective: 'Differenzierte Ursachenanalyse',
              historicalOutcome:
                'Nicht alle Grenzen wurden 1885 fertig gezeichnet — aber Berlin schuf das diplomatische Signal für die Aufteilung fast des gesamten Kontinents.',
            },
          ],
          historicalContext:
            'Zwischen 1885 und 1914 brachten europäische Mächte fast ganz Afrika unter koloniale Herrschaft — die Folgen der gezogenen Grenzen prägen viele Regionen bis heute.',
          sources: [
            {
              id: 'src-dil-j19-kol',
              author: 'General-Akte der Berliner Konferenz / bpb',
              title: 'Kongoakte (26. Februar 1885) & Mythenkritik „Reißbrett“',
            },
          ],
        },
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
      'Voll ausgebauter Pfad: Vom Stellungskrieg 1914–1918 und dem Versailler Vertrag bis zu den Aufbrüchen und Krisen der Weimarer Republik.',
    bossMixQuestionCount: 6,
    stations: [
      {
        lessonId: 'erster-weltkrieg',
        teaser: 'Allianzen, Schützengräben, Heimatfront und die Neuordnung 1919.',
        rewardArtifactIds: ['art-versailler-vertrag-1919'],
        everydayFact: {
          id: 'fact-jh20-ww1-feldpost',
          title: 'Feldpost zwischen Front und Heimat',
          body: 'Millionen Briefe und Postkarten verbanden Soldaten an der Front mit ihren Familien. Gleichzeitig prüfte die militärische Zensur Sendungen auf Truppenbewegungen und Stimmung.',
          source: {
            id: 'src-fact-jh20-ww1',
            author: 'Deutsches Historisches Museum (LeMO)',
            title: 'Feldpost und Militärzensur im Ersten Weltkrieg',
            yearOrPeriod: 'aktuelle Darstellung',
          },
          uncertainty: {
            summary: 'Feldpostbriefe spiegeln wegen Zensur und Selbstzensur nicht ungefiltert jede Erfahrung wider.',
          },
        },
        dilemma: {
          id: 'dil-jh20-ww1-1914',
          stationLessonId: 'erster-weltkrieg',
          title: 'Eskalation stoppen oder Bündnis stützen?',
          roleLabel: 'Du bist Ende Juli 1914 ein diplomatischer Berater in einer europäischen Hauptstadt.',
          situation:
            'Nach dem Attentat von Sarajevo (28. Juni 1914) droht der Balkankonflikt zwischen den Bündnisblöcken außer Kontrolle zu geraten. Die Mobilmachungspläne drängen zur Eile. Welchen Kurs empfiehlst du?',
          options: [
            {
              id: 'konferenz',
              label: 'Sofort eine internationale Botschafterkonferenz anregen, um Zeit zu gewinnen',
              perspective: 'Diplomatische Deeskalation',
              historicalOutcome:
                'Ähnliche Vermittlungsvorschläge aus London scheiterten Ende Juli 1914 an mangelndem Vertrauen und dem Druck der Militärpläne.',
            },
            {
              id: 'buendnis',
              label: 'Dem Verbündeten uneingeschränkte Rückendeckung zusagen, um Abschreckung zu wahren',
              perspective: 'Bündnistreue und Risikopolitik',
              historicalOutcome:
                'Genau diese Strategie — etwa im deutschen „Blankoscheck“ an Wien — stärkte die Eskalationsbereitschaft statt sie zu dämpfen.',
            },
            {
              id: 'mobilmachung',
              label: 'Die eigene Teil-Mobilmachung verzögern, um kein Signal für einen Präventivschlag zu geben',
              perspective: 'Militärische Zurückhaltung',
              historicalOutcome:
                'Regierungen fürchteten im Sommer 1914 genau dabei einen zeitlichen Nachteil gegenüber den Nachbararmeen.',
            },
          ],
          historicalContext:
            'Innerhalb von fünf Wochen nach dem 28. Juni 1914 versagte die Krisendiplomatie — Bündniszwänge, Mobilmachungsautomatismen und Fehleinschätzungen führten in den Ersten Weltkrieg.',
          uncertainty: {
            summary: 'Die Gewichtung der Verantwortung einzelner Großmächte bleibt seit der Fischer-Kontroverse umstritten.',
            details:
              'Während Fritz Fischer (1961) eine maßgebliche deutsche Verantwortung betonte, hob Christopher Clark (2013) die verflochtenen Entscheidungen aller Großmächte hervor.',
          },
          sources: [
            {
              id: 'src-dil-jh20-ww1-fischer',
              author: 'Fritz Fischer',
              title: 'Griff nach der Weltmacht (1961)',
              passage: 'Kap. 1–2',
            },
            {
              id: 'src-dil-jh20-ww1-clark',
              author: 'Christopher Clark',
              title: 'Die Schlafwandler (2013)',
              passage: 'Einleitung und Schlusskapitel',
            },
          ],
        },
      },
      {
        lessonId: 'weimarer-republik-krise',
        teaser: 'Verfassung 1919, Hyperinflation 1923 und Weltwirtschaftskrise ab 1929.',
        rewardArtifactIds: ['art-weimar-banknote-1923'],
        everydayFact: {
          id: 'fact-jh20-weimar-lohn',
          title: 'Lohn sofort ausgeben — Herbst 1923',
          body: 'Auf dem Höhepunkt der Hyperinflation verloren Papiermark-Scheine teils binnen Stunden an Kaufkraft. Viele Betriebe zahlten Löhne täglich aus, und Haushalte tauschten direkt gegen Lebensmittel.',
          source: {
            id: 'src-fact-jh20-wei',
            author: 'Deutsches Historisches Museum (LeMO)',
            title: 'Die Hyperinflation 1923 und der Alltag',
            yearOrPeriod: 'aktuelle Darstellung',
          },
        },
        dilemma: {
          id: 'dil-jh20-weimar-1930',
          stationLessonId: 'weimarer-republik-krise',
          title: 'Koalition halten oder Notverordnung?',
          roleLabel: 'Du bist im März 1930 Abgeordneter einer Regierungspartei im Deutschen Reichstag.',
          situation:
            'Die Weltwirtschaftskrise treibt die Arbeitslosenzahlen steil nach oben. Die Große Koalition unter Hermann Müller ringt um eine knappe Beitragserhöhung bei der Arbeitslosenversicherung — platzt sie, drohen Präsidialkabinette per Artikel 48. Wie stimmst du ab?',
          options: [
            {
              id: 'kompromiss',
              label: 'Einem Kompromiss zustimmen, um das Parlament handlungsfähig zu halten',
              perspective: 'Demokratische Stabilität vor Parteipolitik',
              historicalOutcome:
                'Genau dieser Ausgleich scheiterte am 27. März 1930 — mit dem Rücktritt Müllers endete die letzte von einer stabilen Reichstagsmehrheit getragene Regierung.',
            },
            {
              id: 'ablehnen',
              label: 'Die Vorlage ablehnen, um soziale Belastungen der eigenen Wähler abzuwenden',
              perspective: 'Interessenvertretung in der Krise',
              historicalOutcome:
                'Beide Flügel der Koalition (Gewerkschafts- und Wirtschaftsflügel) fürchteten Gesichtsverlust; der Bruch öffnete den Weg in Notverordnungen.',
            },
            {
              id: 'neuwahl',
              label: 'Offen eine parlamentarische Neuwahl oder Klärung durch den Reichspräsidenten ansteuern',
              perspective: 'Klares Mandat suchen',
              historicalOutcome:
                'In der folgenden Reichstagswahl im September 1930 gewannen jedoch gerade die radikalen Gegner der Republik massiv an Stimmen.',
            },
          ],
          historicalContext:
            'Mit dem Bruch der Großen Koalition im März 1930 begann die Phase der Präsidialkabinette, in der Reichspräsident Hindenburg zunehmend über Artikel 48 am Reichstag vorbei regierte.',
          sources: [
            {
              id: 'src-dil-jh20-wei-wrv',
              author: 'Verfassunggebende Deutsche Nationalversammlung',
              title: 'Weimarer Reichsverfassung (Art. 48)',
              yearOrPeriod: '11. August 1919',
            },
            {
              id: 'src-dil-jh20-wei-bpb',
              author: 'DHM LeMO / Bundeszentrale für politische Bildung (bpb)',
              title: 'Bruch der Großen Koalition März 1930 und Ende von Weimar',
            },
          ],
        },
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
      'Voll ausgebauter Pfad: Von der Abriegelung und Öffnung der Berliner Mauer bis zum Systemwettlauf im Orbit und Apollo 11.',
    bossMixQuestionCount: 6,
    stations: [
      {
        lessonId: 'kalter-krieg-berliner-mauer',
        teaser: 'Abriegelung 1961, Grenzregime und die Friedliche Revolution 1989.',
        rewardArtifactIds: ['art-berliner-mauer-segment'],
        everydayFact: {
          id: 'fact-jh20-mauer-ubahn',
          title: '„Geisterbahnhöfe“ unter Ost-Berlin',
          body: 'Nach dem Mauerbau fuhren einzelne West-Berliner U- und S-Bahn-Linien ohne Halt unter Ost-Berlin hindurch — die Bahnsteige lagen im Dunkeln, bewacht von DDR-Grenzposten.',
          source: {
            id: 'src-fact-jh20-mauer',
            author: 'Stiftung Berliner Mauer',
            title: 'Geisterbahnhöfe und Grenzregime 1961–1989',
            yearOrPeriod: 'aktuelle Dokumentation',
          },
        },
        dilemma: {
          id: 'dil-jh20-mauer-1989',
          stationLessonId: 'kalter-krieg-berliner-mauer',
          title: 'Schlagbaum öffnen oder Befehl abwarten?',
          roleLabel: 'Du leitest am späten Abend des 9. November 1989 die Passkontrolle an der Bornholmer Straße.',
          situation:
            'Nach Schabowskis Pressekonferenz drängen Tausende Menschen vor die Schranke. Die politische Führung gibt keine klare Weisung, die Stimmung wird angespannt. Wie entscheidest du?',
          options: [
            {
              id: 'oeffnen',
              label: 'Den Übergang ohne Kontrolle öffnen, um eine Eskalation und Gewalt zu verhindern',
              perspective: 'Deeskalation und Menschenleben schützen',
              historicalOutcome:
                'So entschied Harald Jäger am späten Abend des 9. November 1989 — ohne Rückendeckung aus der SED-Führung; die Mauer fiel friedlich.',
            },
            {
              id: 'warten',
              label: 'Auf einen eindeutigen schriftlichen Befehl der vorgesetzten Stelle bestehen',
              perspective: 'Strenge Befehlskette wahren',
              historicalOutcome:
                'Telefonate mit Vorgesetzten blieben in jener Nacht jedoch ohne klare Entscheidung — die Lage vor dem Schlagbaum verschärfte sich rasch.',
            },
            {
              id: 'einzeln',
              label: 'Einzelne Menschen kontrolliert passieren lassen, um den Druck schrittweise zu mindern',
              perspective: 'Zeit gewinnen durch Teilöffnung',
              historicalOutcome:
                'Tatsächlich versuchten die Posten zunächst genau dies („Ausreisen“ mit entwertetem Ausweis) — erst als immer mehr Menschen nachrückten, hoben sie die Kontrolle ganz auf.',
            },
          ],
          historicalContext:
            'Schabowskis Satz war nur der Auslöser — entscheidend waren monatelange Montagsdemonstrationen und besonnenes Handeln vor Ort, das Blutvergießen verhinderte.',
          uncertainty: {
            summary: 'Die genaue Minute der vollständigen Öffnung variiert je nach Augenzeugenbericht.',
            details:
              'Zwischen ersten kontrollierten Durchlässen und dem völligen Wegfall der Kontrollen an der Bornholmer Straße nennen Quellen Zeiten zwischen ca. 22:45 und 23:30 Uhr.',
          },
          sources: [
            {
              id: 'src-dil-jh20-mauer-stiftung',
              author: 'Stiftung Berliner Mauer',
              title: 'Chronik der Mauer — 9. November 1989, Bornholmer Straße',
            },
            {
              id: 'src-dil-jh20-mauer-dhm',
              author: 'DHM LeMO / Bundeszentrale für politische Bildung (bpb)',
              title: 'Friedliche Revolution und Mauerfall 1989',
            },
          ],
        },
      },
      {
        lessonId: 'mondlandung-1969',
        teaser: 'Systemwettlauf, Saturn V und die Originaldokumente von Apollo 11.',
        rewardArtifactIds: ['art-apollo11-aufnahme'],
        everydayFact: {
          id: 'fact-jh20-apollo-ram',
          title: 'Weniger Speicher als ein Taschenrechner',
          body: 'Der Apollo Guidance Computer (AGC) besaß nur rund 72 KB Festwertspeicher (Core Rope Memory) und etwa 4 KB Arbeitsspeicher — Margaret Hamiltons Team priorisierte die Lande-Prozesse im Notfall automatisch.',
          source: {
            id: 'src-fact-jh20-apollo',
            author: 'NASA / MIT Instrumentation Laboratory',
            title: 'Apollo 11 Mission Report (NASA SP-238)',
            yearOrPeriod: '1971',
          },
        },
        dilemma: {
          id: 'dil-jh20-apollo-1969',
          stationLessonId: 'mondlandung-1969',
          title: 'Alarm 1202 — Abbrechen oder weiterfliegen?',
          roleLabel: 'Du sitzt am 20. Juli 1969 (UTC) in der Flugkontrolle in Houston.',
          situation:
            'Kurz vor dem Aufsetzen meldet der Bordcomputer der „Eagle“ den Überlastungsalarm 1202 (und wenig später 1201). Die Radar-Daten überfordern die CPU, der Treibstoff wird knapper. Was gibst du an Flight Director Gene Kranz weiter?',
          options: [
            {
              id: 'go',
              label: '„GO“ geben, solange das System weiter erfolgreich die wichtigen Landedaten berechnet',
              perspective: 'Vertrauen auf getestete Prioritätslogik',
              historicalOutcome:
                'Genau so entschied Guidance Officer Steve Bales: Weil die Alarme keine dauerhaften Ausfälle zeigten, landeten Armstrong und Aldrin sicher im Mare Tranquillitatis.',
            },
            {
              id: 'abort',
              label: 'Sofortigen Abbruch („ABORT“) empfehlen, um die Besatzung nicht zu gefährden',
              perspective: 'Maximale Vorsicht vor Computer-Risiko',
              historicalOutcome:
                'Ein Abbruch hätte die Crew wohl gerettet, aber die einzige Landechance von Apollo 11 beendet — ohne dass ein echter Steuerungsausfall vorlag.',
            },
            {
              id: 'daten',
              label: 'Erst weitere Telemetrie-Prüfungen abwarten, bevor die Freigabe erteilt wird',
              perspective: 'Zusätzliche Verifikation',
              historicalOutcome:
                'Im Sinkflug blieben nur Sekunden — zögerliches Abwarten hätte Treibstoff für die eigentliche Landeplatzwahl gekostet.',
            },
          ],
          historicalContext:
            'Das Prioritätssystem der Bordsoftware (mitentwickelt unter Margaret Hamilton am MIT) verwarf weniger wichtige Aufgaben und hielt die Landefähre stabil auf Kurs.',
          sources: [
            {
              id: 'src-dil-jh20-apollo-nasa',
              author: 'NASA',
              title: 'Apollo 11 Mission Report (NASA SP-238)',
              passage: 'EVA / Lunar Descent Anomalies (Alarm 1201/1202)',
              yearOrPeriod: '1971',
            },
            {
              id: 'src-dil-jh20-apollo-alsj',
              author: 'Eric M. Jones (Hrsg., NASA)',
              title: 'Apollo 11 Lunar Surface Journal',
            },
          ],
        },
      },
    ],
  },
];

export const TOPIC_PATHS: readonly TopicPath[] = RAW_TOPIC_PATHS.map((path) => {
  const tags = PATH_TAGS[path.id];
  if (!tags) {
    return path;
  }
  return {
    ...path,
    countries: path.countries ?? tags.countries,
    themes: path.themes ?? tags.themes,
  };
});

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
