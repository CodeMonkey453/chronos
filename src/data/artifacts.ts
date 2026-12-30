import type { Artifact } from '../types/domain.ts';

/**
 * Kuratierte Museumsartefakte der Phase 1 mit Katalogverweisen und expliziten Unsicherheiten.
 */
export const ARTIFACTS: readonly Artifact[] = [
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
];
