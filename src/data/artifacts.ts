import type { Artifact } from '../types/domain.ts';

/**
 * Kuratierte Museumsartefakte über alle sechs Epochen mit Bildnachweisen,
 * überprüfbaren Quellen und expliziten Unsicherheiten.
 */
export const ARTIFACTS: readonly Artifact[] = [
  {
    id: 'art-goebekli-pfeiler',
    title: 'T-Pfeiler 27 mit Raubtier-Relief (Göbekli Tepe)',
    subtitle: 'Frühneolithische Kalksteinsäule in Anlage C',
    epochId: 'fruehgeschichte',
    civilizationId: 'frueher_vorderer_orient',
    lessonId: 'goebekli-tepe',
    dateLabel: 'ca. 9600–8500 v. Chr. (PPNA)',
    year: -9000,
    material: 'Monolithischer Kalkstein',
    origin: 'Göbekli Tepe, Anlage C (nahe Şanlıurfa, Südosttürkei)',
    imageSrc: 'images/goebekli-tepe-relief.webp',
    imageAlt:
      'T-förmiger Kalksteinpfeiler in einer kreisförmigen Steinmauer von Göbekli Tepe mit plastisch herausgearbeitetem Raubtier-Relief auf der Vorderkante',
    imageAttribution: {
      credit: 'Kerimove',
      license: 'CC0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:G%C3%B6bekli_Tepe_Enclosure_C_Pillar_27_relief.jpg',
    },
    description:
      'Der monolithische T-Pfeiler steht in der inneren Rundmauer von Anlage C. Aus seiner schmalen Frontseite wurde ein herabsteigendes Raubtier als kräftiges Hochrelief herausgemeißelt — ohne Metallwerkzeuge, ausschließlich mit Steingeräten.',
    historicalSignificance:
      'Gemeinsam mit Dutzenden weiteren Pfeilern belegt das Werk hoch organisierte Zusammenarbeit, spezialisierte Steinbearbeitung und komplexe Bildsprache lange vor Schrift, Keramik und Metall.',
    uncertainty: {
      summary: 'Die symbolische Bedeutung des Raubtiers und der exakte Bauzeitpunkt sind offen.',
      details:
        'Mangels Schriftquellen lässt sich nicht klären, welche mythische, soziale oder schützende Funktion das dargestellte Tier erfüllte. Auch die Datierung einzelner Umbauphasen innerhalb von Anlage C spannt mehrere Jahrhunderte im 10./9. Jahrtausend v. Chr.',
      sourceIds: ['src-art-gt-schmidt', 'src-art-gt-clare'],
    },
    sources: [
      {
        id: 'src-art-gt-schmidt',
        author: 'Klaus Schmidt',
        title: 'Sie bauten die ersten Tempel. Das rätselhafte Heiligtum der Steinzeitjäger',
        passage: 'Beschreibung der Anlage C und des Pfeilers 27',
        yearOrPeriod: '2006',
        note: 'Erste Gesamtdarstellung durch den DAI-Grabungsleiter.',
      },
      {
        id: 'src-art-gt-clare',
        author: 'Lee Clare (DAI)',
        title: 'Göbekli Tepe, Turkey. A brief summary of research (2015–2019)',
        passage: 'e-Forschungsberichte des DAI 2020, Fasz. 2',
        yearOrPeriod: '2020',
        note: 'Neuere Einordnung zu Umbauten, Siedlungsresten und Datierung.',
      },
    ],
  },
  {
    id: 'art-venus-willendorf',
    audioSrc: 'audio/artifact-venus-willendorf.mp3',
    title: 'Venus von Willendorf',
    subtitle: 'Paläolithische Frauenfigur aus oolithischem Kalkstein',
    epochId: 'fruehgeschichte',
    civilizationId: 'fruehzeit_europa',
    lessonId: 'lascaux-hoehlenkunst',
    dateLabel: 'ca. 29.500 Jahre vor heute (Gravettien)',
    year: -27500,
    material: 'Oolithischer Kalkstein (mit Rötelspuren)',
    origin: 'Willendorf in der Wachau, Niederösterreich (entdeckt 1908)',
    imageSrc: 'images/venus-willendorf.webp',
    imageAlt:
      'Kleine gelblich-rötliche Kalksteinfigur einer Frau mit betonten Körperproportionen und fein gemusterter Kopfbedeckung oder Frisur ohne ausgearbeitetes Gesicht',
    imageAttribution: {
      credit: 'MatthiasKabel',
      license: 'CC BY 2.5',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Venus_von_Willendorf_01.jpg',
    },
    description:
      'Die rund 11 Zentimeter hohe Statuette zeigt eine nackte Frau mit stark betonten Brüsten, Bauch und Hüften, schmalen Armen über der Brust und einer gleichmäßig gegliederten Haartracht oder Kappe, die das Gesicht vollständig verdeckt. Spuren roter Farberde (Ocker/Rötel) deuten auf eine ursprüngliche Bemalung hin.',
    historicalSignificance:
      'Als eines der bekanntesten Zeugnisse eiszeitlicher Kleinkunst belegt die Figur überregionale Mobilität und komplexe Symbolwelten im europäischen Jungpaläolithikum. Mikro-CT-Analysen weisen auf eine Herkunft des Gesteins außerhalb des Fundorts hin, mutmaßlich aus Norditalien oder Osteuropa.',
    uncertainty: {
      summary: 'Funktion, Bedeutung und ursprüngliche Benennung sind nicht belegt.',
      details:
        'Mangels Schriftquellen lässt sich nicht klären, ob die Statuette als Fruchtbarkeitssymbol, Ritualobjekt, Talisman oder Porträt diente; der Name „Venus“ ist eine moderne Forschungsbezeichnung. Auch die zeitliche Einordnung der Fundschicht umfasst eine archäologische Spanne von mehreren Jahrtausenden.',
      sourceIds: ['src-art-venus-antl', 'src-art-venus-weber'],
    },
    sources: [
      {
        id: 'src-art-venus-antl',
        author: 'Walpurga Antl-Weiser',
        title: 'Die Frau von W. — Die Venus von Willendorf, ihre Zeit und die Geschichte(n) um ihre Auffindung',
        passage: 'Fundgeschichte und Datierung',
        yearOrPeriod: '2008',
        note: 'Veröffentlichung des Naturhistorischen Museums Wien.',
      },
      {
        id: 'src-art-venus-weber',
        author: 'Gerhard W. Weber et al.',
        title: 'The microstructure and the origin of the Venus from Willendorf',
        passage: 'Scientific Reports 12, Artikel 2926',
        yearOrPeriod: '2022',
        note: 'Mikro-Computertomografie zur Herkunft des oolithischen Kalksteins.',
      },
    ],
  },
  {
    id: 'art-oetzi-rekonstruktion',
    audioSrc: 'audio/artifact-oetzi-rekonstruktion.mp3',
    title: 'Rekonstruktion des Mannes aus dem Eis („Ötzi“)',
    subtitle: 'Museale Nachbildung einer kupferzeitlichen Gletschermumie in Quinson',
    epochId: 'fruehgeschichte',
    civilizationId: 'fruehzeit_europa',
    lessonId: 'neolithische-revolution',
    dateLabel: 'Original: ca. 3350–3100 v. Chr.',
    year: -3250,
    material: 'Museums-Rekonstruktion (Original: natürlich mumifizierter Körper)',
    origin:
      'Nachbildung im Musée de Préhistoire des Gorges du Verdon, Quinson (Originalfund 1991: Tisenjoch, Südtirol)',
    imageSrc: 'images/oetzi-kupferbeil.webp',
    imageAlt:
      'Museale Rekonstruktion des Mannes aus dem Eis (Ötzi) auf dunkler Ausstellungsfläche im Musée de Préhistoire in Quinson',
    imageAttribution: {
      credit: '120 (Wikimedia Commons)',
      license: 'CC BY-SA 3.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Otzi-Quinson.jpg',
    },
    description:
      'Das Foto zeigt eine museale Nachbildung der 1991 in den Ötztaler Alpen entdeckten Gletschermumie in Ausstellungsbeleuchtung. Die Haltung mit dem zur Seite geführten linken Arm entspricht dem Fundzustand des Originals, das zusammen mit Kleidung, Bogen, Dolch und einem Beil mit Kupferklinge geborgen wurde.',
    historicalSignificance:
      'Der Fund vom Tisenjoch liefert außergewöhnlich direkte Einblicke in Alltag, Kleidung, Ernährung, Gesundheit und frühe Kupfermetallurgie des späten Neolithikums bzw. der Kupferzeit im Alpenraum.',
    uncertainty: {
      summary:
        'Abgebildet ist eine Museums-Rekonstruktion in Quinson — nicht die Originalmumie in Bozen.',
      details:
        'Das echte Original wird unter strengen Kühlbedingungen im Südtiroler Archäologiemuseum in Bozen aufbewahrt; hier ist ausdrücklich eine Rekonstruktion im Musée de Préhistoire in Quinson zu sehen. Auch beim Original selbst sind einzelne Umstände — etwa der genaue Konflikt vor dem tödlichen Pfeilschuss und die soziale Stellung des Mannes — Gegenstand fortlaufender Forschung, und die Radiokarbondatierung spannt etwa 250 Jahre.',
      sourceIds: ['src-art-oetzi-spindler', 'src-art-oetzi-fleckinger'],
    },
    sources: [
      {
        id: 'src-art-oetzi-spindler',
        author: 'Konrad Spindler',
        title: 'Der Mann im Eis. Neue sensationelle Erkenntnisse über die Mumie aus den Ötztaler Alpen',
        passage: 'Bergung, Datierung und Beifunde',
        yearOrPeriod: '1993',
        note: 'Frühe Gesamtdarstellung durch den Leiter der wissenschaftlichen Erstuntersuchung.',
      },
      {
        id: 'src-art-oetzi-fleckinger',
        author: 'Angelika Fleckinger',
        title: 'Ötzi, der Mann aus dem Eis',
        passage: 'Aktuelle Befunde zu Kupferzeit, Todesursache und Konservierung',
        yearOrPeriod: 'Südtiroler Archäologiemuseum Bozen',
        note: 'Aktualisierte Museumsmonografie auf Grundlage moderner medizinischer und archäologischer Analysen.',
      },
    ],
  },
  {
    id: 'art-stein-von-rosette',
    title: 'Stein von Rosette',
    subtitle: 'Dreisprachige Granodiorit-Stele aus ptolemäischer Zeit',
    epochId: 'antike',
    civilizationId: 'altes_aegypten',
    lessonId: 'aegypten-pyramiden',
    dateLabel: '196 v. Chr.',
    year: -196,
    material: 'Granodiorit',
    catalogRef: 'British Museum, EA 24',
    origin: 'Memphis (gefunden 1799 bei Raschid/Rosette, Ägypten); heute British Museum, London',
    imageSrc: 'images/rosetta-stone.webp',
    imageAlt:
      'Bruchstück einer dunklen Granodiorit-Stele mit drei übereinander angeordneten Textblöcken in Hieroglyphen, Demotisch und Altgriechisch',
    imageAttribution: {
      credit: 'Hans Hillewaert',
      license: 'CC BY-SA 4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Rosetta_Stone.JPG',
    },
    audioSrc: 'audio/artifact-stein-von-rosette.mp3',
    description:
      'Die gebrochene dunkle Stele überliefert ein und dasselbe Priesterdekret zu Ehren König Ptolemaios’ V. in drei Schriftsystemen: oben in ägyptischen Hieroglyphen, in der Mitte in demotischer Alltagsschrift und unten in Altgriechisch.',
    historicalSignificance:
      'Da das Altgriechische bekannt war, wurde der Stein zum entscheidenden Schlüssel für die Entzifferung der ägyptischen Hieroglyphen durch Jean-François Champollion (1822) — ein Durchbruch, der die moderne Ägyptologie ermöglichte.',
    uncertainty: {
      summary: 'Die Stele ist unvollständig erhalten und deutlich jünger als die Pyramidenzeit.',
      details:
        'Vom oberen Hieroglyphen-Register fehlen große Teile, weil die Stele nur ein Fragment eines ursprünglich höheren Denkmals ist. Zudem entstand sie mehr als zwei Jahrtausende nach den großen Pyramiden von Gizeh — sie erschloss die Sprache, stammt aber aus der griechisch geprägten Ptolemäerzeit.',
      sourceIds: ['src-art-rosetta-dekret', 'src-art-rosetta-champollion'],
    },
    sources: [
      {
        id: 'src-art-rosetta-dekret',
        author: 'Priestersynode von Memphis',
        title: 'Dekret von Memphis (Ptolemaios V. Epiphanes)',
        passage: 'Dreisprachige Inschrift (Hieroglyphen, Demotisch, Altgriechisch)',
        yearOrPeriod: '196 v. Chr.',
        note: 'Verwaltungs- und Ehrenbeschluss auf der Granodiorit-Stele (British Museum EA 24).',
      },
      {
        id: 'src-art-rosetta-champollion',
        author: 'Jean-François Champollion',
        title: "Lettre à M. Dacier relative à l'alphabet des hiéroglyphes phonétiques",
        passage: 'Grundlegung der phonetischen Hieroglyphenlesung',
        yearOrPeriod: '1822',
        note: 'Schlüsselpublikation zur Entzifferung der altägyptischen Schrift.',
      },
    ],
  },
  {
    id: 'art-ostrakon-themistokles',
    audioSrc: 'audio/artifact-ostrakon-themistokles.mp3',
    title: 'Ostrakon des Themistokles',
    subtitle: 'Keramikscherbe vom athenischen Scherbengericht (Ostrakismos)',
    epochId: 'antike',
    civilizationId: 'klassisches_griechenland',
    lessonId: 'athen-demokratie',
    dateLabel: 'ca. 480er Jahre oder 471 v. Chr.',
    year: -471,
    material: 'Schwarz gefirnisste Tonkeramik (Gefäßfuß)',
    origin: 'Athen; heute Agora-Museum, Athen',
    imageSrc: 'images/ostrakon-athen.webp',
    imageAlt:
      'Runder, schwarz gefirnisster Gefäßfuß aus Ton mit eingeritzter griechischer Inschrift „Themistokles, Sohn des Neokles“',
    imageAttribution: {
      credit: 'Marsyas',
      license: 'CC BY-SA 2.5',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:AGMA_Ostrakon_Th%C3%A9mistocle_2.jpg',
    },
    description:
      'Auf dem kreisrunden Fuß eines zerbrochenen Tongefäßes ist in griechischer Schrift der Name des Politikers und Strategen „Themistokles, Sohn des Neokles“ eingeritzt. Das Stück ist gebrochen und auf einer Halterung zusammengesetzt.',
    historicalSignificance:
      'Solche Scherben (Ostraka) dienten in der klassischen athenischen Demokratie als Stimmzettel beim Scherbengericht (Ostrakismos): Bürger konnten einen Politiker, dessen Macht ihnen zu groß erschien, für zehn Jahre aus der Stadt verbannen.',
    uncertainty: {
      summary: 'Die genaue Zuordnung zu einer einzelnen Abstimmung ist nicht eindeutig möglich.',
      details:
        'Themistokles war bei mehreren Ostrakismos-Abstimmungen der 480er Jahre sowie bei seiner tatsächlichen Verbannung um 471 v. Chr. auf Scherben genannt. Zudem fand die Archäologie auf dem Nordhang der Akropolis Bündel vorab von denselben Händen beschrifteter Themistokles-Ostraka — ein Hinweis auf organisierte Einflussnahme bei demokratischen Verfahren.',
      sourceIds: ['src-art-ostrakon-arist', 'src-art-ostrakon-thuk'],
    },
    sources: [
      {
        id: 'src-art-ostrakon-arist',
        author: 'Aristoteles (bzw. Schule des Aristoteles)',
        title: 'Athenaion Politeia (Der Staat der Athener)',
        passage: 'Kap. 22 und 43,5',
        yearOrPeriod: 'ca. 330 v. Chr.',
        note: 'Antike Hauptquelle zum Verfahren und Ziel des athenischen Ostrakismos.',
      },
      {
        id: 'src-art-ostrakon-thuk',
        author: 'Thukydides',
        title: 'Der Peloponnesische Krieg',
        passage: 'Buch 1,135',
        yearOrPeriod: 'spätes 5. Jh. v. Chr.',
        note: 'Berichtet über die Verbannung des Themistokles aus Athen.',
      },
    ],
  },
  {
    id: 'art-elefanten-denar',
    title: 'Elefanten-Denar Caesars',
    subtitle: 'Silberne Feldzugsmünze vom Beginn des römischen Bürgerkriegs',
    epochId: 'antike',
    civilizationId: 'rom_republik',
    lessonId: 'caesar-rubikon',
    dateLabel: '49/48 v. Chr.',
    year: -49,
    material: 'Silber',
    catalogRef: 'RRC 443/1',
    origin: 'Mobile Feldmünzstätte Caesars (Oberitalien oder Gallien)',
    imageSrc: 'images/caesar-elefanten-denar.webp',
    imageAlt:
      'Vorder- und Rückseite eines römischen Silberdenars: links ein Elefant über dem Schriftzug CAESAR, rechts vier Kultgeräte des Oberpriesteramts',
    imageAttribution: {
      credit: 'The Other 95%',
      license: 'CC BY-SA 4.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Caesar_Agustus_Silver_Elephant_Denarius_Reverse_and_Inverse.jpg',
    },
    audioSrc: 'audio/artifact-elefanten-denar.mp3',
    description:
      'Auf der Vorderseite schreitet ein Elefant nach rechts und zertritt ein langgestrecktes, gekrümmtes Objekt; darunter steht die Legende „CAESAR“. Die Rückseite zeigt vier Kultgeräte des Pontifex maximus (simpulum, aspergillum, securis und apex), des römischen Oberpriesteramts.',
    historicalSignificance:
      'Die Münze wurde in sehr hoher Auflage geprägt, um Caesars Legionen beim Ausbruch des Bürgerkriegs zu besolden. Ohne sein Porträt abzubilden, verknüpft sie seinen Familiennamen mit militärischer Durchsetzungskraft und religiöser Autorität.',
    uncertainty: {
      summary: 'Die Symbolik des zertretenen Objekts unter dem Elefanten ist nicht eindeutig geklärt.',
      details:
        'In der Numismatik wird das Objekt meist entweder als gehörnte Schlange bzw. Drache (Sinnbild überwundener Feinde oder des Chaos) oder als keltische Kriegstrompete (Carnyx) mit Tierkopf gedeutet, was auf Caesars Siege in Gallien verweisen würde. Auch der exakte Prägeort der mobilen Feldmünzstätte lässt sich nicht auf eine einzige Stadt festlegen.',
      sourceIds: ['src-art-crawford'],
    },
    sources: [
      {
        id: 'src-art-crawford',
        author: 'Michael H. Crawford',
        title: 'Roman Republican Coinage',
        passage: 'Nr. 443/1',
        yearOrPeriod: '1974',
        note: 'Standardkatalog der republikanischen Münzprägung Roms.',
      },
      {
        id: 'src-art-caesar-bc',
        author: 'Gaius Iulius Caesar',
        title: 'Bellum Civile (Der Bürgerkrieg)',
        passage: '1,7–8',
        yearOrPeriod: 'ca. 49–45 v. Chr.',
        note: 'Historischer Kontext des Bürgerkriegsbeginns 49 v. Chr., in dem die Feldprägung entstand.',
      },
    ],
  },
  {
    id: 'art-alexandermosaik',
    audioSrc: 'audio/artifact-alexandermosaik.mp3',
    title: 'Alexandermosaik aus Pompeji',
    subtitle: 'Bodenmosaik aus der Casa del Fauno mit Schlachtszene',
    epochId: 'antike',
    civilizationId: 'rom_republik',
    lessonId: 'pompeji-vesuv',
    dateLabel: 'ca. 100 v. Chr. (nach älterem Gemälde)',
    year: -100,
    material: 'Stein- und Glastesserae (Opus vermiculatum)',
    origin: 'Casa del Fauno, Pompeji (entdeckt 1831); heute Archäologisches Nationalmuseum Neapel',
    imageSrc: 'images/pompeji-mosaik.webp',
    imageAlt:
      'Großformatiges antikes Bodenmosaik mit Schlachtszene zwischen Reitern und Streitwagen vor erhobenen Lanzen, links große Fehlstelle',
    imageAttribution: {
      credit: 'Unbekannter antiker Künstler (Archäologisches Nationalmuseum Neapel)',
      license: 'Public domain',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Battle_of_Issus_mosaic_-_Museo_Archeologico_Nazionale_-_Naples_2013-05-16_16-25-06_BW.jpg',
    },
    description:
      'Das rund 5,8 × 3,1 Meter große Mosaik besteht aus winzigen farbigen Steinchen und zeigt den Zusammenprall zwischen Alexander dem Großen (links) und dem Perserkönig Dareios III. (rechts im Streitwagen) unter einem Wald aus makedonischen Lanzen. Eine große Fläche auf der linken Seite ist verloren.',
    historicalSignificance:
      'Durch die Verschüttung Pompejis beim Vesuvausbruch 79 n. Chr. blieb eine der aufwendigsten Bildkompositionen der Antike erhalten. Sie dokumentiert sowohl römischen Repräsentationsanspruch als auch die Nachwirkung hellenistischer Monumentalmalerei.',
    uncertainty: {
      summary: 'Vorlage und genaue Schlacht sind archäologisch nicht zweifelsfrei gesichert.',
      details:
        'Die Forschung diskutiert, ob das Mosaik auf ein Gemälde des Philoxenos von Eretria oder eines anderen hellenistischen Meisters zurückgeht und ob es die Schlacht bei Issos (333 v. Chr.) oder jene bei Gaugamela (331 v. Chr.) abbildet. Zudem fehlen links wesentliche Partien um Alexander und sein Gefolge.',
      sourceIds: ['src-art-mosaik-plinius', 'src-art-mosaik-andreae'],
    },
    sources: [
      {
        id: 'src-art-mosaik-plinius',
        author: 'Plinius der Ältere',
        title: 'Naturalis historia',
        passage: 'Buch 35,110',
        yearOrPeriod: 'ca. 77 n. Chr.',
        note: 'Nennt ein berühmtes Schlachtgemälde Alexanders gegen Dareios von Philoxenos von Eretria.',
      },
      {
        id: 'src-art-mosaik-andreae',
        author: 'Bernard Andreae',
        title: 'Das Alexandermosaik aus Pompeji',
        passage: 'Stilanalyse, Befundlage und Deutungsgeschichte',
        yearOrPeriod: '1977',
        note: 'Grundlegende archäologische Untersuchung des Mosaiks aus der Casa del Fauno.',
      },
    ],
  },
  {
    id: 'art-silberdenar-karl',
    title: 'Silberdenar Karls des Großen',
    subtitle: 'Monogramm-Denar der karolingischen Münzreform (Klasse 3)',
    epochId: 'mittelalter',
    civilizationId: 'frankenreich',
    lessonId: 'karl-der-grosse',
    dateLabel: 'ab 793/794 n. Chr.',
    year: 794,
    material: 'Silber',
    catalogRef: 'MEC 1 / Morrison–Grunthal (Klasse 3)',
    origin: 'Königliche Münzstätten des Frankenreichs (u. a. Melle, Mainz, Tours, Mailand)',
    imageSrc: 'images/karl-silberdenar.webp',
    imageAlt:
      'Vorder- und Rückseite eines mittelalterlichen Silberdenars Karls des Großen mit gleichschenkligem Kreuz und Karolus-Monogramm',
    imageAttribution: {
      credit: 'CNG',
      license: 'CC BY-SA 2.5',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Charlemagne_denier_78001907.jpg',
    },
    audioSrc: 'audio/artifact-silberdenar-karl.mp3',
    description:
      'Auf der Vorderseite trägt der reformierte Silberdenar ein gleichschenkliges Kreuz und den lateinischen Königstitel („CARLVS REX FR“). Die Rückseite zeigt das kreuzförmig angeordnete „KAROLVS“-Monogramm zusammen mit der Nennung der jeweiligen Münzstätte.',
    historicalSignificance:
      'Der Typ verkörpert Karls Währungsreform von 793/794: Das Capitulare Francofurtense (794) schrieb die Annahme der neuen Silberdenare (novi denarii) reichsweit unter Strafandrohung vor. Rechnerisch wurden 240 Denare auf ein Pfund Silber geschlagen — eine Rechnungseinheit, die in Europa über Jahrhunderte nachwirkte.',
    uncertainty: {
      summary: 'Das genaue Gewicht des sogenannten Karlspfunds ist ein Forschungs-Näherungswert.',
      details:
        'Ein physisch erhaltenes Urmaß des „pondus Caroli“ existiert nicht. Die verbreitete Angabe von rund 408 g (entsprechend ca. 1,70 g Sollgewicht pro Denar) wird aus den Gewichten erhaltener Reformmünzen zurückgerechnet und bleibt eine Näherung. Zudem streuen die tatsächlichen Stückgewichte je nach Münzstätte und Abnutzung.',
      sourceIds: ['src-art-frankfurt', 'src-art-mec1', 'src-art-mg'],
    },
    sources: [
      {
        id: 'src-art-frankfurt',
        author: 'Karl der Große (Hofkanzlei)',
        title: 'Capitulare Francofurtense',
        passage: 'Kap. 5 (zu den novi denarii)',
        yearOrPeriod: 'Juni 794 n. Chr.',
        note: 'Schreibt Akzeptanz und Gültigkeit der neuen Silberdenare im gesamten Frankenreich fest.',
      },
      {
        id: 'src-art-mec1',
        author: 'Philip Grierson & Mark Blackburn',
        title: 'Medieval European Coinage, Vol. 1: The Early Middle Ages (5th–10th Centuries)',
        passage: 'Karolingische Reformprägung ab 793/794',
        yearOrPeriod: '1986',
        note: 'Standardwerk zur frühmittelalterlichen Münzgeschichte und Metrologie.',
      },
      {
        id: 'src-art-mg',
        author: 'Karl F. Morrison & Henry Grunthal',
        title: 'Carolingian Coinage (ANS Numismatic Notes and Monographs 158)',
        passage: 'Monogramm-Denare Karls des Großen (Klasse 3, ab 793/794)',
        yearOrPeriod: '1967',
        note: 'Umfassender Typenkatalog der karolingischen Münzstätten.',
      },
    ],
  },
  {
    id: 'art-oseberg-schiff',
    audioSrc: 'audio/artifact-oseberg-schiff.mp3',
    title: 'Oseberg-Schiff',
    subtitle: 'Beschnitztes wikingerzeitliches Klinkerschiff aus einem Frauen-Schiffsgrab',
    epochId: 'mittelalter',
    civilizationId: 'wikingerzeit',
    lessonId: 'wikinger-seefahrt',
    dateLabel: 'gebaut ca. 820; Grablegung 834 n. Chr.',
    year: 820,
    material: 'Eichenholz (Klinkerbauweise)',
    origin: 'Oseberg bei Tønsberg, Norwegen (ausgegraben 1904); Wikingerschiffsmuseum Oslo',
    imageSrc: 'images/oseberg-wikingerschiff.webp',
    imageAlt:
      'Dunkles, langgestrecktes Wikingerschiff aus Eichenholz mit spiralförmig geschnitztem Bug in einer hellen Museumshalle in Oslo',
    imageAttribution: {
      credit: 'Larry Lamsa',
      license: 'CC BY 2.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Oseberg_Ship_-_Viking_Ship_Museum_(Oslo).jpg',
    },
    description:
      'Das rund 21,5 Meter lange Klinkerschiff aus Eichenplanken trägt am Steven fein gearbeitete Tierschnitzereien und eine markante Spiralendung. Es wurde 1904 zusammen mit Schlitten, Wagen und Alltagsgegenständen in einem Grabhügel geborgen.',
    historicalSignificance:
      'Das Oseberg-Schiff belegt die handwerkliche und künstlerische Höhe skandinavischer Schiffsbauer des frühen 9. Jahrhunderts sowie die herausragende Stellung hochgestellter Frauen in der wikingerzeitlichen Gesellschaft.',
    uncertainty: {
      summary: 'Die Identität der beiden bestatteten Frauen bleibt ungeklärt.',
      details:
        'Zwar wurden die Toten oft mit sagenhaften oder königlichen Personen wie Königin Åsa in Verbindung gebracht, ein historischer Nachweis fehlt jedoch. Zudem spricht der niedrige Freibord dafür, dass dieses Schiff eher repräsentativen Fahrten in Küstengewässern als langen Überquerungen des offenen Atlantiks diente.',
      sourceIds: ['src-art-oseberg-pub', 'src-art-oseberg-dendro'],
    },
    sources: [
      {
        id: 'src-art-oseberg-pub',
        author: 'Anton Wilhelm Brøgger & Haakon Shetelig (Hrsg.)',
        title: 'Osebergfundet',
        passage: 'Grabungsdokumentation und Fundkatalog',
        yearOrPeriod: '1917–1928',
        note: 'Amtliche norwegische Erstpublikation des Oseberg-Grabhügels.',
      },
      {
        id: 'src-art-oseberg-dendro',
        author: 'Niels Bonde & Arne Emil Christensen',
        title: 'Dendrochronological dating of the Viking Age ship burials at Oseberg, Gokstad and Tune, Norway',
        passage: 'Antiquity 67 (1993), S. 575–583',
        yearOrPeriod: '1993',
        note: 'Jahrringanalyse zur präzisen Datierung von Schiffbau (ca. 820) und Grabkammer (834).',
      },
    ],
  },
  {
    id: 'art-pest-chronik-tournai',
    title: 'Pest-Miniatur aus Tournai (Gilles li Muisis)',
    subtitle: 'Zeitgenössische Buchmalerei der Bestattungen von 1349',
    epochId: 'mittelalter',
    civilizationId: 'spaetmittelalter_europa',
    lessonId: 'pest-spaetmittelalter',
    dateLabel: 'ca. 1353 n. Chr.',
    year: 1353,
    material: 'Deckfarben und Blattgold auf Pergament',
    catalogRef: 'KBR Brüssel, MS 13076–13077, fol. 24v',
    origin: 'Abtei St. Martin in Tournai (heute Belgien)',
    imageSrc: 'images/pest-tournai-1353.webp',
    imageAlt:
      'Goldgrund-Miniatur von Pierart dou Tielt (1353): Einwohner von Tournai tragen Holzsärge und heben Gräber für Pestopfer aus',
    imageAttribution: {
      credit: 'Pierart dou Tielt (1353, KBR MS 13076–13077)',
      license: 'Public domain',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Doutielt3.jpg',
    },
    description:
      'Die von Pierart dou Tielt gemalte Chronikszene zeigt Bürger in Tournai, die dicht gedrängt einfache Holzsärge herbeitragen und in ausgehobene Gräber absenken. Sie entstand nur wenige Jahre nach der ersten großen Welle.',
    historicalSignificance:
      'Als eines der wenigen erhaltenen zeitgenössischen Bilder aus den 1350er Jahren belegt die Miniatur unmittelbar das Ausmaß des Massensterbens — ganz ohne die erst 300 Jahre später auftauchende Schnabelmaske.',
    uncertainty: {
      summary: 'Die Zahl der dargestellten Särge ist symbolisch, nicht statistisch.',
      details:
        'Wie mittelalterliche Chroniken generell verdichtet auch die Bildkomposition die Katastrophe visuell; exakte Todeszahlen einzelner Städte wie Tournai lassen sich aus der Miniatur allein nicht ableiten.',
      sourceIds: ['src-art-pest-bocc', 'src-art-pest-vasold'],
    },
    sources: [
      {
        id: 'src-art-pest-bocc',
        author: 'Giovanni Boccaccio',
        title: 'Il Decamerone (Einleitung)',
        passage: 'Vergleichsbericht zur Pest in Florenz 1348',
        yearOrPeriod: 'ca. 1349–1353',
        note: 'Zeitgenössischer literarischer Bericht zur Überlastung der Bestattungspraxis.',
      },
      {
        id: 'src-art-pest-vasold',
        author: 'Manfred Vasold / bpb',
        title: 'Die Pest — Ausbreitung, Opferzahlen und Folgen',
        passage: 'Quellenkritik zum „Schwarzen Tod“',
        yearOrPeriod: 'aktuelle Darstellung',
        note: 'Einordnung zeitgenössischer Chronikbilder gegenüber späteren Motiven.',
      },
    ],
  },
  {
    id: 'art-gutenberg-bibel',
    audioSrc: 'audio/artifact-gutenberg-bibel.mp3',
    title: 'Gutenberg-Bibel (42-zeilig)',
    subtitle: 'Frühes Hauptwerk des Buchdrucks mit beweglichen Metalllettern',
    epochId: 'fruehe_neuzeit',
    civilizationId: 'renaissance_buchdruck',
    lessonId: 'gutenberg-buchdruck',
    dateLabel: 'ca. 1452–1454 n. Chr.',
    year: 1454,
    material: 'Papier und Pergament, Druckerfarbe (nachträglich rubriziert)',
    catalogRef: '42-zeilige Bibel (Lenox-Exemplar, NYPL)',
    origin: 'Mainz (Werkstatt Johannes Gutenberg); abgebildetes Exemplar: New York Public Library',
    imageSrc: 'images/gutenberg-bibel.webp',
    imageAlt:
      'Aufgeschlagener Band der zweispaltigen 42-zeiligen Gutenberg-Bibel mit gotischen Lettern und farbig ausgemalten Initialen auf einem Ständer',
    imageAttribution: {
      credit: 'NYC Wanderer (Kevin Eng)',
      license: 'CC BY-SA 2.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Gutenberg_Bible,_Lenox_Copy,_New_York_Public_Library,_2009._Pic_01.jpg',
    },
    description:
      'Die aufgeschlagene Lenox-Ausgabe zeigt den zweispaltigen lateinischen Vulgata-Text in gleichmäßiger Textura-Schrift. Farbige Überschriften und Initialen wurden nach dem Druck in Handarbeit (Rubrikation) eingefügt.',
    historicalSignificance:
      'Mit dem Handgießinstrument, einer haltbaren Legierung und fetthaltiger Druckerschwärze machte Johannes Gutenbergs Werkstatt die massenhafte, gleichbleibend präzise Vervielfältigung von Büchern wirtschaftlich — ein Motor für Humanismus, Wissenschaft und Reformation.',
    uncertainty: {
      summary: 'Exaktes Druckdatum und genaue Gesamtauflage sind nicht direkt überliefert.',
      details:
        'Das Werk enthält kein Impressum. Die Datierung stützt sich vor allem auf nachträgliche handschriftliche Rubrikations- und Bindevermerke (etwa im Pariser Exemplar auf August 1456). Auch die Gesamtauflage — häufig auf rund 180 Stück (ca. 150 Papier, ca. 30 Pergament) geschätzt — beruht auf Indizien.',
      sourceIds: ['src-art-gutenberg-bibel', 'src-art-gutenberg-fuessel'],
    },
    sources: [
      {
        id: 'src-art-gutenberg-bibel',
        author: 'Johannes Gutenberg (Werkstatt)',
        title: 'Biblia Latina (42-zeilige Bibel)',
        passage: 'Lenox Copy, New York Public Library',
        yearOrPeriod: 'ca. 1452–1454',
        note: 'Erhaltenes Papierexemplar der Mainzer Erstausgabe.',
      },
      {
        id: 'src-art-gutenberg-fuessel',
        author: 'Stephan Füssel',
        title: 'Johannes Gutenberg',
        passage: 'Kapitel zur 42-zeiligen Bibel und Auflagenberechnung',
        yearOrPeriod: '1999',
        note: 'Standardbiografie und Einführung in die Mainzer Quellenlage.',
      },
    ],
  },
  {
    id: 'art-vitruvianischer-mensch',
    audioSrc: 'audio/artifact-vitruvianischer-mensch.mp3',
    title: 'Vitruvianischer Mensch',
    subtitle: 'Proportionsstudie Leonardo da Vincis nach Vitruv',
    epochId: 'fruehe_neuzeit',
    civilizationId: 'renaissance_buchdruck',
    lessonId: 'leonardo-renaissance',
    dateLabel: 'um 1490 n. Chr.',
    year: 1490,
    material: 'Feder und Tinte über Metallstift auf Papier',
    catalogRef: 'Gallerie dell’Accademia, Venedig',
    origin: 'Mailand (Norditalien); heute Gallerie dell’Accademia, Venedig',
    imageSrc: 'images/leonardo-vitruv.webp',
    imageAlt:
      'Federzeichnung Leonardo da Vincis eines Mannes mit ausgestreckten Armen und Beinen in Kreis und Quadrat, begleitet von Notizen in Spiegelschrift',
    imageAttribution: {
      credit: 'Leonardo da Vinci',
      license: 'Public domain',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Da_Vinci_Vitruve_Luc_Viatour.jpg',
    },
    description:
      'Die rund 34 × 24 Zentimeter große Blattzeichnung überlagert zwei Haltungen eines männlichen Körpers innerhalb eines Quadrats und eines Kreises. Oben und unten erläutert Leonardo in seiner charakteristischen Spiegelschrift Proportionsmaße nach dem römischen Architekten Vitruv.',
    historicalSignificance:
      'Das Blatt verdichtet das Renaissance-Ideal der Verbindung von antiker Autorität, Geometrie und eigener Naturbeobachtung: Kunst erscheint zugleich als mathematische und empirische Wissenschaft.',
    uncertainty: {
      summary: 'Das genaue Entstehungsjahr ist nicht vermerkt.',
      details:
        'Da Leonardo die Studie nicht datierte, ordnet die Kunstgeschichte sie meist um 1490 (teils im Zeitraum 1487–1492) ein. Bemerkenswert ist zudem, dass Leonardo Vitruvs Angaben nicht blind übernahm, sondern durch eigene anatomische Messungen anpasste und für Kreis und Quadrat bewusst verschiedene Mittelpunkte wählte.',
      sourceIds: ['src-art-vitruv-text', 'src-art-vitruv-leo'],
    },
    sources: [
      {
        id: 'src-art-vitruv-text',
        author: 'Vitruv (Marcus Vitruvius Pollio)',
        title: 'De architectura (Zehn Bücher über Architektur)',
        passage: 'Buch 3,1,2–3',
        yearOrPeriod: 'um 30–20 v. Chr.',
        note: 'Antike Proportionslehre des menschlichen Körpers in Kreis und Quadrat.',
      },
      {
        id: 'src-art-vitruv-leo',
        author: 'Leonardo da Vinci',
        title: 'Proportionalstudie (Uomo vitruviano)',
        passage: 'Blatt mit Beischriften in Spiegelschrift',
        yearOrPeriod: 'um 1490',
        note: 'Originalzeichnung in den Gallerie dell’Accademia, Venedig.',
      },
    ],
  },
  {
    id: 'art-luther-thesen-1517',
    title: 'Wittenberger Druck der 95 Thesen (1522)',
    subtitle: 'Spätere lateinische Ausgabe der Disputationsthesen Martin Luthers',
    epochId: 'fruehe_neuzeit',
    civilizationId: 'reformation_europa',
    lessonId: 'reformation-1517',
    dateLabel: '1522 (Text verfasst 1517)',
    year: 1522,
    material: 'Buchdruck auf Papier (schwarze Druckerfarbe)',
    catalogRef: 'Druck: Melchior Lotter d. J., Wittenberg',
    origin: 'Wittenberg (Werkstatt Melchior Lotter d. J.)',
    imageSrc: 'images/luther-95-thesen-1517.webp',
    imageAlt:
      'Aufgeschlagene Doppelseite eines lateinischen Wittenberger Drucks der 95 Thesen Martin Luthers aus dem Jahr 1522 mit Holzschnitt-Initiale',
    imageAttribution: {
      credit: 'Melchior Lotter d. J. (Wittenberg 1522)',
      license: 'Public domain',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:95Thesen.jpg',
    },
    description:
      'Die Doppelseite eröffnet den lateinischen Text mit „AMORE ET STUDIO ELUCIDANDAE ueritatis“ und zeigt die nummerierten Thesen zur kirchlichen Buß- und Ablasspraxis mit einer verzierten Initiale.',
    historicalSignificance:
      'Der Wittenberger Druck belegt, wie Luthers ursprünglich 1517 als Briefbeilage versandte Disputationsthesen durch laufende Nachdrucke über Jahre hinweg im öffentlichen Streit präsent blieben.',
    uncertainty: {
      summary: 'Es handelt sich nicht um einen Erstdruck von 1517.',
      details:
        'Abgebildet ist die Wittenberger Ausgabe von Melchior Lotter d. J. aus dem Jahr 1522. Ob Luther bereits Ende Oktober 1517 selbst Plakatdrucke an die Tür der Schlosskirche schlug, ist quellenkritisch weiter umstritten; erste schriftliche Hinweise auf einen Anschlag stammen erst von 1546.',
      sourceIds: ['src-art-ref-brief', 'src-art-ref-melanchthon'],
    },
    sources: [
      {
        id: 'src-art-ref-brief',
        author: 'Martin Luther',
        title: 'Brief an Erzbischof Albrecht von Brandenburg (mit Beilage der 95 Thesen)',
        passage: 'WA Briefwechsel 1, Nr. 48 (31. Oktober 1517)',
        yearOrPeriod: '1517',
        note: 'Primärer Beleg für die Abfassung und Versendung der Thesen.',
      },
      {
        id: 'src-art-ref-melanchthon',
        author: 'Philipp Melanchthon',
        title: 'Vorrede zum zweiten Band der lateinischen Werke Luthers',
        passage: 'Erste Erwähnung eines Thesenanschlags',
        yearOrPeriod: '1546',
        note: 'Spätere Quelle zur Entstehungslegende des Anschlags.',
      },
    ],
  },
  {
    id: 'art-waldseemueller-1507',
    title: 'Waldseemüller-Weltkarte („Universalis Cosmographia“)',
    subtitle: 'Zwölfblättriger Holzschnitt mit der ersten Nennung von „America“',
    epochId: 'fruehe_neuzeit',
    civilizationId: 'europaeische_expansion',
    lessonId: 'kolumbus-amerikas-1492',
    dateLabel: '1507 n. Chr.',
    year: 1507,
    material: 'Holzschnitt auf 12 Papierblättern (ca. 1,3 × 2,4 m)',
    catalogRef: 'Library of Congress, Washington D. C.',
    origin: 'Saint-Dié (Lothringen), Werkstatt Waldseemüller & Ringmann',
    imageSrc: 'images/kolumbus-waldseemueller-1507.webp',
    imageAlt:
      'Zwölfblättrige Holzschnitt-Weltkarte von 1507 mit den Porträts von Ptolemäus und Amerigo Vespucci oben sowie den Kontinenten Europa, Afrika, Asien und Amerika',
    imageAttribution: {
      credit: 'Martin Waldseemüller (1507)',
      license: 'Public domain',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Waldseemuller_map,_complete.jpg',
    },
    description:
      'Die monumentale Karte aus zwölf einzelnen Blättern verbindet antike Ptolemäus-Geografie mit neuen Seefahrerberichten und zeigt Amerika bereits getrennt von Asien durch einen großen Ozean.',
    historicalSignificance:
      'In diesem einzigen erhaltenen Exemplar erscheint der Name „America“ erstmals auf einer gedruckten Weltkarte — als Hommage an den Seefahrer Amerigo Vespucci.',
    uncertainty: {
      summary: 'Woher Waldseemüller bereits 1507 einen Westozean (Pazifik) kannte, ist offen.',
      details:
        'Sechs Jahre bevor Vasco Núñez de Balboa 1513 von Panama aus den Pazifik erblickte, zeichnete die Karte bereits ein großes Meer westlich Amerikas — ob aus erschlossenen Reiseberichten, Zufall oder Vermutung, diskutiert die Forschung weiter.',
      sourceIds: ['src-art-wald-1507', 'src-art-wald-bpb'],
    },
    sources: [
      {
        id: 'src-art-wald-1507',
        author: 'Martin Waldseemüller & Matthias Ringmann',
        title: 'Universalis Cosmographia & Cosmographiae Introductio',
        passage: 'Saint-Dié, Druck von 1507',
        yearOrPeriod: '1507',
        note: 'Einzig erhaltenes Original heute in der Library of Congress.',
      },
      {
        id: 'src-art-wald-bpb',
        author: 'Bundeszentrale für politische Bildung (bpb)',
        title: '1492 und die Entstehung des Namens „America“',
        passage: 'Kritische Einordnung von Kolumbus und Vespucci',
        yearOrPeriod: 'aktuelle Darstellung',
        note: 'Erläutert den europäischen Druck- und Wissenshintergrund der Karte.',
      },
    ],
  },
  {
    id: 'art-stephenson-rocket',
    audioSrc: 'audio/artifact-stephenson-rocket.mp3',
    title: 'Stephensons „Rocket“',
    subtitle: 'Frühe Dampflokomotive für das Rennen von Rainhill (1829)',
    epochId: 'jh19',
    civilizationId: 'industrialisierung_europa',
    lessonId: 'industrielle-revolution',
    dateLabel: '1829',
    year: 1829,
    material: 'Schmiede- und Gusseisen, Kupfer (Heizrohre), Holz (Radspeichen)',
    origin: 'Robert Stephenson & Co., Newcastle upon Tyne; heute Science Museum, London',
    imageSrc: 'images/stephenson-rocket.webp',
    imageAlt:
      'Schwarze historische Dampflokomotive mit hohem Schornstein, schräg angebrachtem Zylinder und großen hölzernen Speichen-Antriebsrädern auf einem Museumspodest',
    imageAttribution: {
      credit: 'William M. Connolley',
      license: 'CC BY-SA 3.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Stephenson%27s_Rocket.jpg',
    },
    description:
      'Die kompakte Lokomotive kombinierte einen vielröhrigen Kupfer-Heizkessel mit einem Blasrohr im hohen Schornstein zur besseren Feuerung. Auf den großen vorderen Antriebsrädern mit Holzspeichen wirkten zwei seitlich angebrachte Zylinder direkt auf die Achse.',
    historicalSignificance:
      'Mit dem Gewinn der Rainhill-Versuche im Oktober 1829 bewies die „Rocket“ die Praxistauglichkeit von Dampflokomotiven für die Liverpool and Manchester Railway (eröffnet 1830) und prägte den technischen Grundaufbau des Eisenbahnzeitalters.',
    uncertainty: {
      summary: 'Die ausgestellte Maschine entspricht nicht mehr dem exakten Bauzustand von Oktober 1829.',
      details:
        'Bereits ab 1830 wurde die Lokomotive mehrfach umgebaut — unter anderem verlegte man die Zylinder in eine flachere Position. Zudem fehlt im heutigen Londoner Science Museum der ursprüngliche Tender.',
      sourceIds: ['src-art-rocket-booth', 'src-art-rocket-rolt'],
    },
    sources: [
      {
        id: 'src-art-rocket-booth',
        author: 'Henry Booth',
        title: 'An Account of the Liverpool and Manchester Railway',
        passage: 'Bericht über die Rainhill-Versuche vom Oktober 1829',
        yearOrPeriod: '1830',
        note: 'Zeitgenössische Darstellung des Sekretärs der Bahngesellschaft.',
      },
      {
        id: 'src-art-rocket-rolt',
        author: 'L. T. C. Rolt',
        title: 'George and Robert Stephenson: The Railway Revolution',
        passage: 'Rainhill-Konstruktion und spätere Umbauten der „Rocket“',
        yearOrPeriod: '1960',
        note: 'Standardwerk zur frühen Eisenbahntechnikgeschichte.',
      },
    ],
  },
  {
    id: 'art-menschenrechte-1789',
    title: 'Gemäldetafel der Menschen- und Bürgerrechte',
    subtitle: 'Allegorische Darstellung der Déclaration vom 26. August 1789',
    epochId: 'jh19',
    civilizationId: 'revolution_aufklaerung',
    lessonId: 'aufklaerung-franzoesische-revolution',
    dateLabel: '1789',
    year: 1789,
    material: 'Öl auf Holz',
    catalogRef: 'Musée Carnavalet, Paris (Inv. P 206)',
    origin: 'Paris, Frankreich',
    imageSrc: 'images/menschenrechte-1789.webp',
    imageAlt:
      'Gemälde zweier dunkler Gesetzestafeln mit goldener Schrift der Erklärung der Menschen- und Bürgerrechte (1789), gerahmt von zwei Frauengestalten und dem Auge der Vorsehung',
    imageAttribution: {
      credit: 'Zugeschr. Jean-Jacques-François Le Barbier (1789)',
      license: 'Public domain',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Declaration_of_the_Rights_of_Man_and_of_the_Citizen_in_1789.jpg',
    },
    description:
      'Die gemalte Tafel ordnet die 17 Artikel und die Präambel der französischen Menschen- und Bürgerrechtserklärung in zwei Spalten wie antike Gesetzestafeln an; links zerbricht eine Frauengestalt die Fesseln.',
    historicalSignificance:
      'Das Bild machte ein politisches Grundsatzdokument zur ikonenhaften Sehhilfe für Freiheit, Rechtsgleichheit und Gewaltenteilung weit über Frankreich hinaus.',
    uncertainty: {
      summary: 'Die Urheberschaft ist nicht restlos gesichert, und Frauen blieben 1789 ausgeschlossen.',
      details:
        'Das Werk im Musée Carnavalet wird traditionell Jean-Jacques-François Le Barbier zugeschrieben, trägt aber keine unzweifelhafte Signatur. Inhaltlich schloss die Erklärung trotz universaler Rhetorik Frauen und versklavte Menschen von politischen Rechten aus.',
      sourceIds: ['src-art-mr-ddhc', 'src-art-mr-gouges'],
    },
    sources: [
      {
        id: 'src-art-mr-ddhc',
        author: 'Französische Nationalversammlung',
        title: "Déclaration des droits de l'homme et du citoyen",
        passage: 'Präambel und Artikel 1–17',
        yearOrPeriod: '26. August 1789',
        note: 'Verfassungspolitische Grundlage der Revolution.',
      },
      {
        id: 'src-art-mr-gouges',
        author: 'Olympe de Gouges',
        title: 'Déclaration des droits de la femme et de la citoyenne',
        passage: 'Kritische Gegenschrift',
        yearOrPeriod: '1791',
        note: 'Fordert die Ausweitung der Rechte auf Frauen.',
      },
    ],
  },
  {
    id: 'art-weimar-banknote-1923',
    title: 'Reichsbanknote über 50 Millionen Mark',
    subtitle: 'Originalschein aus dem Hochsommer der Hyperinflation 1923',
    epochId: 'jh20',
    civilizationId: 'weimarer_republik',
    lessonId: 'weimarer-republik-krise',
    dateLabel: '25. Juli 1923',
    year: 1923,
    material: 'Bedrucktes Baumwoll-/Hadernpapier',
    catalogRef: 'Reichsbankhauptkasse Berlin, 25. Juli 1923',
    origin: 'Berlin, Deutsches Reich',
    imageSrc: 'images/weimar-banknote-1923.webp',
    imageAlt:
      'Reichsbanknote über Fünfzig Millionen Mark, ausgestellt in Berlin am 25. Juli 1923, mit zwei Reichsadler-Stempeln und roter Seriennummer',
    imageAttribution: {
      credit: 'KEBman',
      license: 'CC0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:F%C3%BCnfzig_Millionen_Mark_1923.jpg',
    },
    description:
      'Der einseitig bedruckte Schein trägt das Ausgabedatum „Berlin, den 25. Juli 1923“ und eine rote Seriennummer. Bereits wenige Wochen später war dieser Nennwert im Alltag weitgehend entwertet.',
    historicalSignificance:
      'Als alltägliches Zahlungsmittel macht die Banknote anschaulich, wie rasant die Finanzierung des „passiven Widerstands“ an der Ruhr über die Notenpresse die Papiermark vernichtete — bis die Rentenmark Ende 1923 die Währung stabilisierte.',
    uncertainty: {
      summary: 'Die reale Kaufkraft eines solchen Scheins schwankte fast täglich.',
      details:
        'Je nach Ausgabe-, Lohn- oder Auszahlungsdatum — ob im Juli, August oder September 1923 — unterschied sich der Gegenwert drastisch; pauschale Umrechnungskurse in heutige Euro sind daher nur grobe Veranschaulichungen.',
      sourceIds: ['src-art-wei-dhm', 'src-art-wei-note'],
    },
    sources: [
      {
        id: 'src-art-wei-note',
        author: 'Reichsbankdirektorium Berlin',
        title: 'Reichsbanknote über 50 Millionen Mark',
        passage: 'Serie 14M-814766, Ausgabedatum 25. Juli 1923',
        yearOrPeriod: '1923',
        note: 'Zeitgenössisches Zahlungsmittel aus der Hochphase der Hyperinflation.',
      },
      {
        id: 'src-art-wei-dhm',
        author: 'Deutsches Historisches Museum (LeMO)',
        title: 'Die Hyperinflation 1923',
        passage: 'Ruhrbesetzung, Geldentwertung und Einführung der Rentenmark',
        yearOrPeriod: 'aktuelle Darstellung',
        note: 'Einordnung von Notenpresse, Wechselkursen und sozialen Folgen.',
      },
    ],
  },
  {
    id: 'art-apollo11-aufnahme',
    audioSrc: 'audio/artifact-apollo11-aufnahme.mp3',
    title: 'Apollo-11-Fotografie AS11-40-5903',
    subtitle: 'Originalaufnahme von Buzz Aldrin im Meer der Ruhe',
    epochId: 'jh20',
    civilizationId: 'raumfahrt_kalter_krieg',
    lessonId: 'mondlandung-1969',
    dateLabel: '20. Juli 1969 (UTC)',
    year: 1969,
    material: '70-mm-Umkehrfilm (Hasselblad-Kamera)',
    catalogRef: 'NASA AS11-40-5903',
    origin: 'Mare Tranquillitatis, Mond (aufgenommen von Neil Armstrong)',
    imageSrc: 'images/apollo11-aldrin.webp',
    imageAlt:
      'Astronaut Buzz Aldrin steht im weißen Raumanzug auf der Mondoberfläche, im goldverspiegelten Visier spiegeln sich Mondlandefähre Eagle und Neil Armstrong',
    imageAttribution: {
      credit: 'Neil Armstrong',
      license: 'Public domain',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Aldrin_Apollo_11_original.jpg',
    },
    description:
      'Die mit einer Brustkamera aufgenommene Fotografie zeigt Buzz Aldrin mit langem Schlagschatten auf dem grauen Mondregolith. Im goldbedampften Visier spiegeln sich deutlich die Mondlandefähre „Eagle“ sowie der Fotograf Neil Armstrong. Feine schwarze Kreuze auf dem Bild stammen von der eingebauten Glasplatte der Kamera.',
    historicalSignificance:
      'Das Bild gilt als eines der bekanntesten historischen Fotos des 20. Jahrhunderts. Es dokumentiert zugleich das wissenschaftliche Vermessungssystem der Mission: Die schwarzen Réseau-Marken dienten der nachträglichen photogrammetrischen Auswertung.',
    uncertainty: {
      summary: 'Verbreitete Druckfassungen weichen oft vom unbeschnittenen Originalbild ab.',
      details:
        'In zahlreichen Zeitschriften und Büchern wurde der obere schwarze Himmelsstreifen künstlich vergrößert oder das Bild leicht gedreht, um die Komposition ruhiger wirken zu lassen. Die hier gezeigte unbeschnittene Originalfassung rückt Aldrins Rucksack dicht an den oberen Bildrand.',
      sourceIds: ['src-art-apollo-report', 'src-art-apollo-journal'],
    },
    sources: [
      {
        id: 'src-art-apollo-report',
        author: 'NASA (National Aeronautics and Space Administration)',
        title: 'Apollo 11 Mission Report (NASA SP-238)',
        passage: 'Abschnitt zur Mondoberflächen-Aktivität (EVA)',
        yearOrPeriod: '1971',
        note: 'Technischer Gesamtbericht der NASA zu Apollo 11.',
      },
      {
        id: 'src-art-apollo-journal',
        author: 'Eric M. Jones (Hrsg., NASA)',
        title: 'Apollo 11 Lunar Surface Journal',
        passage: 'Foto-Dokumentation AS11-40-5903',
        yearOrPeriod: 'NASA History Division',
        note: 'Kommentiertes Bild- und Funkarchiv der Außenbordaktivität.',
      },
    ],
  },
  {
    id: 'art-augustus-prima-porta',
    title: 'Augustus von Prima Porta',
    subtitle: 'Marmorne Panzerstatue als politisches Programm des Principats',
    epochId: 'antike',
    civilizationId: 'rom_kaiserzeit',
    lessonId: 'rom-augustus-kaiserzeit',
    dateLabel: 'um/nach 14 n. Chr. (nach älterem Original ca. 20 v. Chr.)',
    year: 14,
    material: 'Marmor (ursprünglich farbig gefasst)',
    catalogRef: 'Vatikanische Museen, Braccio Nuovo, Inv. 2290',
    origin: 'Villa der Livia bei Prima Porta (nördlich von Rom), gefunden 1863',
    imageSrc: 'images/rom-augustus-prima-porta.webp',
    imageAlt:
      'Ganzfigurige Marmorstatue des römischen Kaisers Augustus im Muskelpanzer mit erhobenem rechtem Arm, barfuß, neben einem kleinen Eros auf einem Delphin',
    imageAttribution: {
      credit: 'Justin Benttinen',
      license: 'CC BY-SA 4.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Augustus_of_Prima_Porta.jpg',
    },
    description:
      'Die gut zwei Meter hohe Statue zeigt den ersten römischen Kaiser im Feldherrnpanzer mit dem Gestus der Rede. Das Brustrelief stellt die diplomatische Rückgabe verlorener römischer Feldzeichen durch die Parther (20 v. Chr.) in kosmischem Rahmen dar. Farbspuren belegen, dass der weiße Marmor einst kräftig bemalt war.',
    historicalSignificance:
      'Die Statue bündelt die politische Bildsprache des Principats: Augustus tritt als jugendlicher Friedensstifter, Feldherr und Nachfahre mythischer Ahnen (Venus/Aeneas) auf, ohne sich offen als König zu bezeichnen.',
    uncertainty: {
      summary: 'Datierung der Marmorkopie und ursprüngliche Farbigkeit sind Gegenstand der Forschung.',
      details:
        'Viele Archäologen datieren die erhaltene Marmorstatue in die Zeit nach dem Tod des Augustus (14 n. Chr.), als Kopie einer verlorenen Bronzestatue von ca. 20 v. Chr. Auch die genaue Rekonstruktion der einstigen Bemalung (Polychromie) beruht auf mikroskopischen Pigmentresten und bleibt teilweise hypothetisch.',
      sourceIds: ['src-art-aug-vatican', 'src-art-aug-resgestae'],
    },
    sources: [
      {
        id: 'src-art-aug-vatican',
        author: 'Vatikanische Museen (Braccio Nuovo)',
        title: 'Sammlungskatalog: Augustus von Prima Porta (Inv. 2290)',
        passage: 'Archäologische Beschreibung & Befundbericht zur Polychromie',
        yearOrPeriod: 'aktuelle Katalogdokumentation',
        note: 'Dokumentiert Fundort (Villa der Livia, 1863), Reliefprogramm und nachgewiesene Farbpigmente.',
      },
      {
        id: 'src-art-aug-resgestae',
        author: 'Augustus',
        title: 'Res Gestae Divi Augusti (Tatenbericht)',
        passage: 'Kap. 29 und 34',
        yearOrPeriod: '14 n. Chr.',
        note: 'Eigendarstellung des ersten Princeps, u. a. zur Rückgabe der parthischen Feldzeichen und zum Prinzip der auctoritas.',
      },
    ],
  },
  {
    id: 'art-limes-wachturm',
    title: 'Wachturm am Obergermanisch-Raetischen Limes',
    subtitle: 'Rekonstruierter Grenzposten der römischen Provinzen',
    epochId: 'antike',
    civilizationId: 'rom_kaiserzeit',
    lessonId: 'rom-limes-ende-westreich',
    dateLabel: 'ca. 2. Jh. n. Chr. (Rekonstruktion neuzeitlich)',
    year: 160,
    material: 'Kalkstein-Mauerwerk, Holzumgang und Schindeldach (Befund/Rekonstruktion)',
    catalogRef: 'UNESCO-Welterbe Grenzen des Römischen Reichs (Wp 9/83, Großerlach-Grab)',
    origin: 'Obergermanisch-Raetischer Limes, heutiges Baden-Württemberg',
    imageSrc: 'images/rom-limes-wachturm.webp',
    imageAlt:
      'Rekonstruierter steinerner römischer Wachturm mit hölzernem Umlaufbalkon und pyramidenförmigem Dach vor grünem Wald am Limes',
    imageAttribution: {
      credit: '19scorpio',
      license: 'CC BY-SA 3.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Wachturm_am_Limes_bei_Gro%C3%9Ferlach-Grab.jpg',
    },
    description:
      'Entlang des rund 550 Kilometer langen Obergermanisch-Raetischen Limes standen Hunderte solcher Wachtürme in Sichtweite zueinander. Sie kontrollierten Grenzübergänge, überwachten Handelswege und gaben im Bedarfsfall Signale an nahegelegene Kastelle weiter.',
    historicalSignificance:
      'Der Limes war keine undurchdringliche Festungsmauer wie eine moderne Grenze, sondern eine überwachte Zoll-, Kontroll- und Begegnungszone zwischen dem Römischen Reich und germanischen Gesellschaften.',
    uncertainty: {
      summary: 'Obergeschosse und Dachformen der Türme sind nicht vollständig im Original erhalten.',
      details:
        'Archäologisch gesichert sind meist nur Steinfundamente oder Pfostenlöcher. Details wie Fensteröffnungen, hölzerne Umläufe und Dachneigungen moderner Rekonstruktionen stützen sich auf vergleichende Indizien, etwa Darstellungen auf der Trajanssäule und der Mark-Aurel-Säule in Rom.',
      sourceIds: ['src-art-limes-dlk', 'src-art-limes-unesco'],
    },
    sources: [
      {
        id: 'src-art-limes-dlk',
        author: 'Deutsche Limeskommission',
        title: 'Der Obergermanisch-Raetische Limes',
        passage: 'Überblick zu Funktion, Kastellen und Wachturmrekonstruktionen',
        yearOrPeriod: 'aktuelle Fachdokumentation',
        note: 'Ordnet den Limes als kontrollierte Grenze, Zoll- und Kommunikationslinie ein.',
      },
      {
        id: 'src-art-limes-unesco',
        author: 'UNESCO World Heritage Centre',
        title: 'Frontiers of the Roman Empire',
        passage: 'Welterbe-Dokumentation (Nr. 430)',
        yearOrPeriod: 'eingeschrieben seit 2005 (ORL)',
        note: 'Verzeichnet den Obergermanisch-Raetischen Limes als Teil der transnationalen römischen Grenzanlagen.',
      },
    ],
  },
  {
    id: 'art-kodex-hammurapi',
    title: 'Gesetzesstele des Hammurapi',
    subtitle: 'Altbabylonische Basaltstele mit Keilschrift-Rechtssammlung',
    epochId: 'antike',
    civilizationId: 'mesopotamien',
    lessonId: 'mesopotamien-keilschrift',
    dateLabel: 'ca. 1750 v. Chr.',
    year: -1750,
    material: 'Diorit / Basalt (ca. 2,25 m hoch)',
    catalogRef: 'Musée du Louvre, Sb 8',
    origin: 'Altbabylonisches Reich (gefunden 1901 in Susa, Iran)',
    imageSrc: 'images/meso-hammurapi-stele.webp',
    imageAlt:
      'Hohe schwarze Basaltstele mit Relief des Königs Hammurapi vor dem thronenden Sonnengott Schamasch oben und eng gesetzten Keilschriftspalten darunter',
    imageAttribution: {
      credit: 'Rama',
      license: 'CC BY-SA 3.0 fr',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Code_of_Hammurabi-Sb_8-IMG_7753-gradient.jpg',
    },
    description:
      'Die gut zwei Meter hohe Stele trägt rund 282 in akkadischer Keilschrift eingemeißelte Rechtssätze über Eigentum, Handel, Familie und Körperverletzung. Das Relief oben zeigt König Hammurapi vor dem thronenden Sonnengott Schamasch.',
    historicalSignificance:
      'Als eine der frühesten umfangreichen schriftlichen Rechtssammlungen macht die Stele sichtbar, wie Herrschaft, Wirtschaft und soziale Hierarchien in Babylon geordnet wurden.',
    uncertainty: {
      summary: 'Die Stele ist kein allumfassendes modernes Gesetzbuch.',
      details:
        'Die Altorientalistik deutet den Kodex heute vor allem als Sammlung exemplarischer Rechtsfälle und königlicher Propaganda zur Darstellung gerechter Herrschaft. Auch das Talionsprinzip („Auge um Auge“) galt keineswegs für alle gleich, sondern stark nach Stand abgestuft.',
      sourceIds: ['src-art-ham-louvre', 'src-art-ham-bpb'],
    },
    sources: [
      {
        id: 'src-art-ham-louvre',
        author: 'Musée du Louvre (Département des Antiquités orientales)',
        title: 'Sammlungskatalog: Stèle du Code de Hammurabi (Sb 8)',
        passage: 'Objektdokumentation (Fundort Susa 1901, Datierung ca. 1750 v. Chr.)',
        yearOrPeriod: 'aktuelle Katalogdokumentation',
      },
      {
        id: 'src-art-ham-bpb',
        author: 'Bundeszentrale für politische Bildung (bpb)',
        title: 'Frühe Hochkulturen und Schrift in Mesopotamien',
        passage: 'Einordnung von Keilschrift und Kodex Hammurapi',
        yearOrPeriod: 'aktuelle Darstellung',
      },
    ],
  },
  {
    id: 'art-alexander-azara',
    title: 'Azara-Herme Alexanders des Großen',
    subtitle: 'Römische Marmorkopie nach einem Bronzeporträt des Lysipp',
    epochId: 'antike',
    civilizationId: 'hellenismus',
    lessonId: 'alexander-hellenismus',
    dateLabel: 'Kopie 1.–2. Jh. n. Chr. (Vorbild ca. 330 v. Chr.)',
    year: -330,
    material: 'Marmor (Pfeilerbüste / Herme)',
    catalogRef: 'Musée du Louvre, Ma 436',
    origin: 'Gefunden 1779 in Tivoli bei Rom (ehem. Sammlung José Nicolás de Azara)',
    imageSrc: 'images/alex-azara-herme.webp',
    imageAlt:
      'Antike Marmorbüste Alexanders des Großen mit gelocktem Haar, leicht gedrehtem Kopf und ernstem Blick im Pariser Louvre',
    imageAttribution: {
      credit: 'World Imaging / Wikimedia Commons',
      license: 'Public domain',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:AlexandreLouvre.jpg',
    },
    description:
      'Die nach ihrem einstigen Besitzer benannte Herme ist die einzige erhaltene antike Marmorbüste, deren Sockelinschrift den Dargestellten ausdrücklich als Alexander, Sohn Philipps von Makedonien, nennt.',
    historicalSignificance:
      'Sie vermittelt einen wichtigen Eindruck davon, wie das offizielle Bildnis Alexanders in den hellenistischen Reichen und noch in der römischen Kaiserzeit tradiert wurde.',
    uncertainty: {
      summary: 'Kein zu Lebzeiten entstandenes Originalbildnis Alexanders ist erhalten.',
      details:
        'Die Azara-Herme ist eine Jahrhunderte jüngere römische Kopie nach einer verlorenen Bronze des Hofbildhauers Lysipp. Gesichtszüge und Oberfläche wurden teils stark idealisiert und restauratorisch überarbeitet; auch die Inschrift war neuzeitlichen Ergänzungen ausgesetzt.',
      sourceIds: ['src-art-alex-louvre', 'src-art-alex-plutarch'],
    },
    sources: [
      {
        id: 'src-art-alex-louvre',
        author: 'Musée du Louvre',
        title: 'Sammlungskatalog: Hermès d’Alexandre le Grand (Ma 436)',
        passage: 'Azara-Herme, Fundort Tivoli 1779',
        yearOrPeriod: 'aktuelle Katalogdokumentation',
      },
      {
        id: 'src-art-alex-plutarch',
        author: 'Plutarch',
        title: 'Parallelbiografien: Alexander',
        passage: 'Kap. 4 (Lysipp als Hofbildhauer)',
        yearOrPeriod: 'um 100–120 n. Chr.',
      },
    ],
  },
  {
    id: 'art-florenz-brunelleschi-kuppel',
    title: 'Kuppel von Santa Maria del Fiore',
    subtitle: 'Brunelleschis selbsttragende Doppelschale in Florenz',
    epochId: 'mittelalter',
    civilizationId: 'italien_renaissance_barock',
    lessonId: 'italien-florenz-renaissance',
    dateLabel: '1420–1436 (Laterne bis ca. 1461)',
    year: 1436,
    material: 'Backstein (Fischgrätverband), Sandstein, Marmorrippen, Terrakottaziegel',
    catalogRef: 'Opera di Santa Maria del Fiore, Florenz',
    origin: 'Florenz, Toskana',
    imageSrc: 'images/florenz-duomo-kuppel.webp',
    imageAlt:
      'Die achteckige ziegelrote Kuppel von Santa Maria del Fiore in Florenz neben dem weißen Glockenturm Giottos',
    imageAttribution: {
      credit: 'Wikimedia Commons',
      license: 'Public domain',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Santa_Maria_del_Fiore.jpg',
    },
    description:
      'Über dem über 40 Meter breiten Tambour errichtete Filippo Brunelleschi zwei ineinandergreifende Mauerschalen ohne durchgehendes Holzgerüst vom Boden. Die innere Schale trägt die Last, die äußere schützt vor Witterung.',
    historicalSignificance:
      'Das Bauwerk gilt als technisches und gestalterisches Schlüsselwerk der Frührenaissance und prägt die Silhouette von Florenz bis heute.',
    countries: ['italien'],
    themes: ['geschichte', 'kunstgeschichte', 'kirchen_religion', 'sehenswuerdigkeiten'],
    uncertainty: {
      summary: 'Mehrere Werkdetails und Hebemaschinen sind nicht als Originalzeichnungen erhalten.',
      details:
        'Brunelleschi hielt Pläne bewusst zurück; die Forschung rekonstruiert Details aus Bauakten und Giorgio Vasari.',
      sourceIds: ['src-art-florenz-opera'],
    },
    sources: [
      {
        id: 'src-art-florenz-opera',
        author: 'Opera di Santa Maria del Fiore',
        title: 'Baugeschichte der Kuppel von Brunelleschi (1420–1436)',
        yearOrPeriod: 'aktuelle Museumsdokumentation',
      },
      {
        id: 'src-art-florenz-vasari',
        author: 'Giorgio Vasari',
        title: 'Vite: Filippo Brunelleschi',
        yearOrPeriod: '1550 / 1568',
      },
    ],
  },
  {
    id: 'art-rom-pantheon-kuppel',
    title: 'Pantheon in Rom',
    subtitle: 'Hadrianischer Rundbau mit der größten unverstärkten Betonkuppel',
    epochId: 'antike',
    civilizationId: 'italien_renaissance_barock',
    lessonId: 'italien-rom-petersdom-barock',
    dateLabel: 'ca. 118–128 n. Chr. (609 Kirche)',
    year: 125,
    material: 'Römischer Gussbeton (opus caementicium), Ziegel, Granitsäulen, Marmor',
    catalogRef: 'Piazza della Rotonda, Rom',
    origin: 'Rom, Italien',
    imageSrc: 'images/rom-pantheon.webp',
    imageAlt:
      'Vorhalle mit korinthischen Säulen und Rotunde des Pantheon in Rom mit der Widmungsinschrift von Marcus Agrippa',
    imageAttribution: {
      credit: 'Roberta Dragan / Wikimedia Commons',
      license: 'CC BY-SA 2.5',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Rome_Pantheon_front.jpg',
    },
    description:
      'Hinter der sechzehnsäuligen Vorhalle öffnet sich ein kugelgleich proportionierter Innenraum von 43,3 Metern Höhe und Durchmesser. Das offene Dachauge (Opaion) ist die einzige Lichtquelle.',
    historicalSignificance:
      'Die Umwidmung zur Kirche im Jahr 609 sicherte den außergewöhnlich guten Erhalt dieses antiken Großbaus und machte ihn zum Vorbild für Renaissance- und Klassizismus-Kuppeln.',
    countries: ['italien'],
    themes: ['geschichte', 'kunstgeschichte', 'kirchen_religion', 'sehenswuerdigkeiten'],
    uncertainty: {
      summary: 'Der Architekt des hadrianischen Neubaus ist nicht urkundlich überliefert.',
      sourceIds: ['src-art-pantheon-mic'],
    },
    sources: [
      {
        id: 'src-art-pantheon-mic',
        author: 'Ministero della Cultura (Italien)',
        title: 'Pantheon Roma — Baugeschichte und Konservierung',
        yearOrPeriod: 'aktuelle Museumsdokumentation',
      },
      {
        id: 'src-art-pantheon-dio',
        author: 'Cassius Dio',
        title: 'Römische Geschichte',
        passage: 'Buch 53,27 (Agrippa-Bau und Inschrift)',
        yearOrPeriod: 'ca. 3. Jh. n. Chr.',
      },
    ],
  },
  {
    id: 'art-venedig-markusdom-pferde',
    title: 'Quadriga von San Marco',
    subtitle: 'Vier vergoldete antike Bronzepferde (Beute von 1204)',
    epochId: 'mittelalter',
    civilizationId: 'republik_venedig',
    lessonId: 'italien-venedig-markusdom',
    dateLabel: 'Antike (2.–4. Jh. n. Chr.?) · Überführung 1204',
    year: 1204,
    material: 'Feuervergoldete Bronze (hoher Kupferanteil)',
    catalogRef: 'Museo di San Marco, Venedig',
    origin: 'Aus Konstantinopel nach Venedig verschifft (1204)',
    imageSrc: 'images/venedig-markusdom-pferde.webp',
    imageAlt:
      'Die vier antiken vergoldeten Bronzepferde von San Marco im abgedunkelten Ausstellungsraum des Museums in Venedig',
    imageAttribution: {
      credit: 'Tteske / Morn / Wikimedia Commons',
      license: 'Public domain',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Horses_of_Basilica_San_Marco_bright.jpg',
    },
    description:
      'Die fast lebensgroßen Pferdeskulpturen bestehen überwiegend aus Kupfer mit Feuervergoldung und zierten jahrhundertelang die Fassade des Markusdoms über dem Haupteingang.',
    historicalSignificance:
      'Sie dokumentieren die Machtpolitik der Seerepublik Venedig und die Verflechtung zwischen oströmischer Antike und westlichem Mittelalter. Die Originale stehen heute geschützt im Innenraum.',
    countries: ['italien'],
    themes: ['geschichte', 'kunstgeschichte', 'kirchen_religion', 'sehenswuerdigkeiten'],
    uncertainty: {
      summary: 'Exakte Datierung (zwischen 2. und 4. Jh. n. Chr.) und antiker Gussort sind strittig.',
      sourceIds: ['src-art-quadriga-sm'],
    },
    sources: [
      {
        id: 'src-art-quadriga-sm',
        author: 'Procuratoria di San Marco',
        title: 'Museo di San Marco: I Cavalli di San Marco',
        yearOrPeriod: 'aktuelle Domdokumentation',
      },
      {
        id: 'src-art-quadriga-madden',
        author: 'Thomas F. Madden',
        title: 'Venice: A New History',
        yearOrPeriod: '2012',
      },
    ],
  },
  {
    id: 'art-bremer-kogge',
    title: 'Bremer Kogge von 1380',
    subtitle: 'Besterhaltenes mittelalterliches Handelsschiff Nordeuropas',
    epochId: 'mittelalter',
    civilizationId: 'hanse_kaufleute',
    lessonId: 'mittelalter-hanse',
    dateLabel: 'um 1380 n. Chr.',
    year: 1380,
    material: 'Eichenholz (Klinker- und Kraweelbauweise gemischt), Eisennägel',
    catalogRef: 'Deutsches Schifffahrtsmuseum Bremerhaven',
    origin: 'Gefunden 1962 in der Weser bei Bremen',
    imageSrc: 'images/hanse-bremer-kogge.webp',
    imageAlt:
      'Das geborgene Eichenholz-Wrack der Bremer Kogge von 1380 auf einem Stützgestell im Deutschen Schifffahrtsmuseum Bremerhaven',
    imageAttribution: {
      credit: 'Uwe H. Friese / Wikimedia Commons',
      license: 'CC BY-SA 3.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hansekogge_Bremerhaven_uf.jpg',
    },
    description:
      'Das rund 23 Meter lange Handelsschiff wurde 1962 bei Hafenarbeiten entdeckt und jahrzehntelang in Polyethylenglykol (PEG) konserviert. Es belegt eindrucksvoll den Schiffbau der Hansezeit.',
    historicalSignificance:
      'Dank ihres großen Laderaums, Heckruders und Rahsegels konnten Kaufleute Massengüter wie Salz, Bier, Getreide und Holz kostengünstig über Nord- und Ostsee befördern.',
    countries: ['deutschland_oesterreich', 'nordeuropa'],
    themes: ['geschichte', 'alltag', 'sehenswuerdigkeiten'],
    uncertainty: {
      summary: 'Die genaue Ursache, weshalb die unfertige Kogge sank, bleibt ungesichert.',
      details:
        'Dendrochronologische Analysen datieren die verwendeten Eichen auf ca. 1378–1380; wahrscheinlich riss ein Hochwasser das noch im Bau befindliche Schiff fort.',
      sourceIds: ['src-art-kogge-dsm'],
    },
    sources: [
      {
        id: 'src-art-kogge-dsm',
        author: 'Deutsches Schifffahrtsmuseum Bremerhaven',
        title: 'Die Bremer Kogge von 1380 — Fund und Konservierung',
        yearOrPeriod: 'aktuelle Museumsdokumentation',
      },
      {
        id: 'src-art-kogge-dollinger',
        author: 'Philippe Dollinger',
        title: 'Die Hanse',
        yearOrPeriod: 'dt. Ausgabe (zuletzt 2012)',
      },
    ],
  },
  {
    id: 'art-chartres-fensterrose',
    title: 'Nordrose von Chartres',
    subtitle: 'Monumentales gotisches Glasfenster („Rose de France“)',
    epochId: 'mittelalter',
    civilizationId: 'hochmittelalter_europa',
    lessonId: 'hochmittelalter-kathedralen',
    dateLabel: 'ca. 1230–1235 n. Chr.',
    year: 1230,
    material: 'Durchgefärbtes Bleiglas, Steinmaßwerk',
    catalogRef: 'Cathédrale Notre-Dame de Chartres, Nordquerhaus',
    origin: 'Chartres, Frankreich',
    imageSrc: 'images/chartres-fensterrose.webp',
    imageAlt:
      'Leuchtende blaue, rote und goldene Bleiglas-Nordrose der Kathedrale von Chartres über fünf hohen Lanzettfenstern mit biblischen Figuren',
    imageAttribution: {
      credit: 'Andreas F. Borchert / Wikimedia Commons',
      license: 'CC BY-SA 4.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Chartres_Cathedral_North_Transept_North_Rose_Window_2007_08_31.jpg',
    },
    description:
      'Über fünf hohen Lanzettfenstern öffnet sich die rund 10,5 Meter breite Nordrose mit Lilien und Burgen als Anspielung auf die französische Königsfamilie. Die fast original erhaltenen Farben tauchen das Querhaus in kühles blau-rotes Licht.',
    historicalSignificance:
      'Die Fensterrose verdeutlicht das hochmittelalterliche Ideal einer „Lichtarchitektur“, das erst durch Spitzbogen, Rippengewölbe und außenliegendes Strebewerk statisch möglich wurde.',
    countries: ['frankreich'],
    themes: ['geschichte', 'kunstgeschichte', 'kirchen_religion', 'sehenswuerdigkeiten'],
    uncertainty: {
      summary: 'Die einzelnen Glasermeister sind namentlich nicht überliefert.',
      details:
        'Zwar verweisen Lilien- und Kastilien-Wappen auf eine Stiftung im Umfeld von Königin Blanka von Kastilien, genaue Bauabrechnungen sind jedoch nur fragmentarisch erhalten.',
      sourceIds: ['src-art-chartres-unesco'],
    },
    sources: [
      {
        id: 'src-art-chartres-unesco',
        author: 'UNESCO World Heritage Centre',
        title: 'Chartres Cathedral (World Heritage List, Ref. 81)',
        yearOrPeriod: '1979',
      },
      {
        id: 'src-art-chartres-villard',
        author: 'Villard de Honnecourt',
        title: 'Bauhüttenbuch (MS Fr 19093)',
        passage: 'Skizzen zu gotischen Fensterrosen und Maßwerk',
        yearOrPeriod: 'ca. 1220–1240 n. Chr.',
      },
    ],
  },
  {
    id: 'art-paulskirchenverfassung-1849',
    title: 'Karikatur zur Frankfurter „Reichsschneiderei“ (1848/49)',
    subtitle: 'Zeitgenössischer Druck zum Ringen um Einheit und Paulskirchenverfassung',
    epochId: 'jh19',
    civilizationId: 'europa_1815_1848',
    lessonId: 'wiener-kongress-1848',
    dateLabel: '1848/1849',
    year: 1849,
    material: 'Lithografie auf Papier',
    catalogRef: 'Landesarchiv Baden-Württemberg, Generallandesarchiv Karlsruhe, J-S Karikaturen Nr. 92',
    origin: 'Frankfurt am Main (Verlag C. A. Wild)',
    imageSrc: 'images/paulskirche-verfassung-1849.webp',
    imageAlt:
      'Zeitgenössische Lithografie von 1848/49 mit vier Männern, die wie Schneider eine Landkarte des Deutschen Bundes mit Preußen, Österreich und Kleinstaaten zusammennähen',
    imageAttribution: {
      credit: 'Verlag: C. A. Wild, Frankfurt a. M. / Wikimedia Commons',
      license: 'CC BY 4.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Deutschlands_Einheit_in_Arbeit_der_Reichsschneiderei_zu_Frankfurt_a-m._-_LABW_-_Generallandesarchiv_Karlsruhe_J-S_Karikaturen_Nr._92.jpg',
    },
    description:
      'Die zeitgenössische Spottgrafik zeigt, wie mühsam Abgeordnete und Fürstenstaaten die deutsche Karte in Frankfurt „zusammennähten“ — zwischen großdeutscher und kleindeutscher Lösung.',
    historicalSignificance:
      'Die Paulskirchenverfassung vom 28. März 1849 trat politisch nicht in Kraft, prägte aber mit ihrem Grundrechtskatalog spätere deutsche Verfassungen nachhaltig.',
    countries: ['deutschland_oesterreich'],
    themes: ['geschichte', 'alltag'],
    uncertainty: {
      summary: 'Zeichner und exakter Ausgabemonat des Drucks sind nicht eindeutig überliefert.',
      details:
        'Als Verlag nennt das Blatt C. A. Wild in Frankfurt am Main; die satirische Zuspitzung spiegelt vor allem skeptische Publizistik während der Verfassungsberatungen wider.',
      sourceIds: ['src-art-1849-gla'],
    },
    sources: [
      {
        id: 'src-art-1849-gla',
        author: 'Landesarchiv Baden-Württemberg (Generallandesarchiv Karlsruhe)',
        title: 'Bestand J-S Karikaturen Nr. 92: Deutschlands Einheit in Arbeit der Reichsschneiderei',
        yearOrPeriod: '1848/1849',
      },
      {
        id: 'src-art-1849-verf',
        author: 'Frankfurter Nationalversammlung',
        title: 'Verfassung des Deutschen Reiches (Paulskirchenverfassung)',
        passage: '28. März 1849, Abschnitt VI (Grundrechte)',
        yearOrPeriod: '1849',
      },
    ],
  },
  {
    id: 'art-kongoakte-1885',
    title: 'General-Akte der Berliner Konferenz (Kongoakte)',
    subtitle: 'Original-Unterschriften und rote Wachssiegel vom 26. Februar 1885',
    epochId: 'jh19',
    civilizationId: 'imperialismus_kolonialzeit',
    lessonId: 'kolonialismus-berliner-konferenz',
    dateLabel: '26. Februar 1885',
    year: 1885,
    material: 'Handschrift / Druck auf Papier mit roten Wachssiegeln und Seidenschnur',
    catalogRef: 'Belgische Ausfertigung der Generalakte (1885)',
    origin: 'Berlin (Wilhelmstraße)',
    imageSrc: 'images/kongoakte-1885.webp',
    imageAlt:
      'Aufgeschlagene Schlussseite der General-Akte der Berliner Konferenz vom 26. Februar 1885 mit zwei Reihen roter Wachssiegel und handschriftlichen Unterschriften der europäischen Bevollmächtigten',
    imageAttribution: {
      credit: 'Karmakolle / Wikimedia Commons',
      license: 'CC BY-SA 4.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Seals_and_signatures_on_the_Belgian_copy_of_the_General_Act_of_the_Berlin_Conference,_1885.jpg',
    },
    description:
      'Die aufgeschlagene Schlussseite der Kongoakte trägt Siegel und Unterschriften der Bevollmächtigten von 14 Staaten — ohne einen einzigen Vertreter eines afrikanischen Gemeinwesens.',
    historicalSignificance:
      'Das Abkommen legte Handels- und Küstenbesitznahmeregeln („effektive Okkupation“) fest und beschleunigte den europäischen Wettlauf um Kolonien in Afrika bis 1914.',
    countries: ['deutschland_oesterreich', 'global'],
    themes: ['geschichte'],
    uncertainty: {
      summary: 'Die genaue Wirkung einzelner Artikel wird von der Forschung differenziert bewertet.',
      details:
        'Die Akte zog nicht sämtliche afrikanischen Binnengrenzen direkt „am Reißbrett“; viele Grenzen entstanden erst in bilateralen Verträgen der folgenden Jahre — dennoch schuf Berlin den diplomatischen Rahmen.',
      sourceIds: ['src-art-kongo-bpb'],
    },
    sources: [
      {
        id: 'src-art-kongo-akte',
        author: '14 Teilnehmerstaaten der Berliner Konferenz',
        title: 'General-Akte der Berliner Konferenz (26. Februar 1885)',
        passage: 'Kap. I und Kap. VI (Art. 34–35)',
        yearOrPeriod: '1885',
      },
      {
        id: 'src-art-kongo-bpb',
        author: 'Bundeszentrale für politische Bildung (bpb) / DHM LeMO',
        title: 'Berliner Afrika-Konferenz 1884/85',
        yearOrPeriod: 'aktuelle Fachdarstellung',
      },
    ],
  },
  {
    id: 'art-versailler-vertrag-1919',
    title: 'Friedensvertrag von Versailles (Ausgabe 1919)',
    subtitle: 'Gedruckte britische Vertragsausgabe vom 28. Juni 1919',
    epochId: 'jh20',
    civilizationId: 'weltkriege_europa',
    lessonId: 'erster-weltkrieg',
    dateLabel: '28. Juni 1919',
    year: 1919,
    material: 'Gedruckte Broschur / amtliche englische Ausgabe (HMSO, London)',
    catalogRef: 'Treaty of Peace, London 1919 (Price 21s. Net.)',
    origin: 'Unterzeichnet in Versailles; abgebildete Ausgabe gedruckt in London',
    imageSrc: 'images/versailler-vertrag-1919.webp',
    imageAlt:
      'Titeldeckel der gedruckten englischen Ausgabe des Friedensvertrags von Versailles vom 28. Juni 1919 aus His Majesty’s Stationery Office, London',
    imageAttribution: {
      credit: 'H.M. Stationery Office (London, 1919) / Wikimedia Commons',
      license: 'Public domain',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Treaty_of_Versailles,_English_version.jpg',
    },
    description:
      'Die amtliche Londoner Ausgabe fasst den am 28. Juni 1919 im Spiegelsaal von Versailles unterzeichneten Friedensvertrag samt Zusatzprotokollen und dem Begleitabkommen zwischen Frankreich und Großbritannien zusammen.',
    historicalSignificance:
      'Der Vertrag beendete den Kriegszustand zwischen den alliierten Mächten und dem Deutschen Reich, begründete den Völkerbund und regelte Gebietsabtretungen, Rüstungsbeschränkungen sowie Reparationen auf Basis von Artikel 231.',
    countries: ['deutschland_oesterreich', 'frankreich', 'grossbritannien', 'global'],
    themes: ['geschichte'],
    uncertainty: {
      summary: 'Abgebildet ist die gedruckte britische Vertragsausgabe — nicht das Pariser Original.',
      details:
        'Die gezeigte Broschur erschien 1919 für den öffentlichen Verkauf in London. Zudem klafften juristischer Zweck von Artikel 231 (Haftungsgrundlage für Reparationen) und politische Deutung als moralische Alleinschuld („Kriegsschuldlüge“) weit auseinander.',
      sourceIds: ['src-art-vv-text', 'src-art-vv-hmso'],
    },
    sources: [
      {
        id: 'src-art-vv-text',
        author: 'Alliierte und Assoziierte Mächte / Deutsches Reich',
        title: 'Friedensvertrag von Versailles',
        passage: 'Unterzeichnet 28. Juni 1919, Artikel 231',
        yearOrPeriod: '1919',
      },
      {
        id: 'src-art-vv-hmso',
        author: 'His Majesty’s Stationery Office (HMSO)',
        title: 'The Treaty of Peace between the Allied and Associated Powers and Germany',
        passage: 'London, amtliche englische Druckausgabe',
        yearOrPeriod: '1919',
      },
    ],
  },
  {
    id: 'art-berliner-mauer-segment',
    title: 'Segment der Berliner Mauer (Bernauer Straße)',
    subtitle: 'Erhaltene Grenzmauer-Anlage der späteren Ausbaustufe',
    epochId: 'jh20',
    civilizationId: 'deutschland_kalter_krieg',
    lessonId: 'kalter-krieg-berliner-mauer',
    dateLabel: 'Ausbaustufe ab 1975 (erhaltenes Denkmal)',
    year: 1975,
    material: 'Stahlbeton-Fertigteile (Grenzmauer 75) mit aufgesetztem Rohr',
    catalogRef: 'Gedenkstätte Berliner Mauer, Bernauer Straße, Berlin-Mitte',
    origin: 'Berlin (ehemalige Sektorengrenze)',
    imageSrc: 'images/berliner-mauer-segment.webp',
    imageAlt:
      'Erhaltenes Betonsegment der Berliner Mauer in der Bernauer Straße mit abgerundeter Betonkrone und freigelegten Stahlarmierungen',
    imageAttribution: {
      credit: 'Ansgar Koreng / Wikimedia Commons',
      license: 'CC BY 3.0 de',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Berliner_Mauer,_Bernauer_Stra%C3%9Fe,_Berlin-Mitte,_160326,_ako.jpg',
    },
    description:
      'Die erhaltenen Stahlbetonplatten in der Bernauer Straße dokumentieren den massiven Ausbau des DDR-Grenzsystems mit abgerundeter Übersteigschutzkante. Die freigelegte Bewehrung stammt von Eingriffen nach dem Mauerfall 1989.',
    historicalSignificance:
      'Die Gedenkstätte macht unmittelbar greifbar, wie aus einer provisorischen Absperrung ein 28 Jahre langes, militarisiertes System zur Verhinderung von Flucht wurde — mit mindestens 140 nachgewiesenen Todesopfern.',
    countries: ['deutschland_oesterreich'],
    themes: ['geschichte', 'sehenswuerdigkeiten'],
    uncertainty: {
      summary: 'Abgebildet ist die spätere „Grenzmauer 75“, nicht der erste Bauzustand von 1961.',
      details:
        'Am 13. August 1961 begann die Abriegelung mit Stacheldraht, Straßenaufbrüchen und provisorischen Ziegelmauern; die hier gezeigten L-förmigen Betonsegmente ersetzten frühere Barrieren erst ab Mitte der 1970er Jahre. Auch die Forschung zu weiteren Verdachts-Todesfällen an der Mauer ist nicht abgeschlossen.',
      sourceIds: ['src-art-bms-stiftung', 'src-art-bms-dhm'],
    },
    sources: [
      {
        id: 'src-art-bms-stiftung',
        author: 'Stiftung Berliner Mauer',
        title: 'Gedenkstätte Berliner Mauer — Bernauer Straße & Todesopfer 1961–1989',
        yearOrPeriod: 'laufende Dokumentation',
      },
      {
        id: 'src-art-bms-dhm',
        author: 'Deutsches Historisches Museum (LeMO)',
        title: 'Bau, Ausbau („Grenzmauer 75“) und Fall der Berliner Mauer',
        yearOrPeriod: 'aktuelle Fachdarstellung',
      },
    ],
  },
];
