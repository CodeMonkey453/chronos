import type { Civilization } from '../types/domain.ts';

/**
 * Kuratierte Völker, Kulturen und historische Räume über alle sechs Epochen.
 */
export const CIVILIZATIONS: readonly Civilization[] = [
  {
    id: 'fruehzeit_europa',
    epochId: 'fruehgeschichte',
    themeId: 'aegypten',
    name: 'Frühe Gesellschaften Europas',
    subtitle: 'Von eiszeitlicher Höhlenkunst zur Sesshaftigkeit',
    periodLabel: 'ca. 35.000–3000 v. Chr.',
    region: 'Mittel- und Westeuropa',
    summary:
      'Jäger-und-Sammler-Gruppen schufen in der Eiszeit eindrucksvolle Bildwelten und Kleinkunst. Mit dem Übergang zu Ackerbau, Viehzucht und früher Metallnutzung im Neolithikum und in der Kupferzeit wuchsen dauerhafte Siedlungen und neue soziale Strukturen.',
    lessonIds: ['lascaux-hoehlenkunst', 'neolithische-revolution'],
  },
  {
    id: 'altes_aegypten',
    epochId: 'antike',
    themeId: 'aegypten',
    name: 'Altes Ägypten',
    subtitle: 'Königtum, Monumentalarchitektur und Schriftkultur am Nil',
    periodLabel: 'ca. 3000–30 v. Chr.',
    region: 'Niltal und Delta',
    summary:
      'Geprägt vom jährlichen Nilhochwasser bildete Ägypten über drei Jahrtausende eine hoch organisierte Verwaltung, eine vielschichtige Jenseitsvorstellung und die Hieroglyphenschrift aus. Der Zeitraum reicht von den Pyramiden des Alten Reiches bis in die ptolemäische Zeit.',
    lessonIds: ['aegypten-pyramiden'],
  },
  {
    id: 'klassisches_griechenland',
    epochId: 'antike',
    themeId: 'rom',
    name: 'Klassisches Griechenland',
    subtitle: 'Poliswelt und frühe demokratische Ordnung in Athen',
    periodLabel: 'ca. 500–323 v. Chr.',
    region: 'Ägäis und Attika',
    summary:
      'Eigenständige Stadtstaaten (Poleis) prägten Politik, Philosophie, Theater und Baukunst der Antike. In Athen entstand eine direkte Demokratie der männlichen Vollbürger, deren Institutionen zugleich Frauen, Metöken und Versklavte ausschlossen.',
    lessonIds: ['athen-demokratie'],
  },
  {
    id: 'rom_republik',
    epochId: 'antike',
    themeId: 'rom',
    name: 'Römische Republik',
    subtitle: 'Vom Stadtstaat zur Mittelmeermacht',
    periodLabel: '509–27 v. Chr.',
    region: 'Italien und Mittelmeerraum',
    summary:
      'Ständisch gegliederte Senatsherrschaft mit jährlich wechselnden Ämtern. Die militärische Expansion im 2. und 1. Jahrhundert v. Chr. verschärfte innere Machtkämpfe und führte in Bürgerkriege, an deren Ende die Alleinherrschaft stand.',
    lessonIds: ['caesar-rubikon', 'pompeji-vesuv'],
  },
  {
    id: 'frankenreich',
    epochId: 'mittelalter',
    themeId: 'mittelalter',
    name: 'Frankenreich',
    subtitle: 'Karolingische Großmacht West- und Mitteleuropas',
    periodLabel: 'ca. 481–843 n. Chr.',
    region: 'West- und Mitteleuropa',
    summary:
      'Unter den Merowingern begründetes und unter den Karolingern zu einem europäischen Großreich erweitertes Herrschaftsgebiet. Karl der Große verknüpfte militärische Expansion mit Verwaltungs-, Bildungs- und Münzreformen sowie dem römischen Kaisertitel.',
    lessonIds: ['karl-der-grosse'],
  },
  {
    id: 'wikingerzeit',
    epochId: 'mittelalter',
    themeId: 'mittelalter',
    name: 'Wikingerzeit',
    subtitle: 'Seefahrt, Handel und Raubzüge Skandinaviens',
    periodLabel: 'ca. 793–1066 n. Chr.',
    region: 'Skandinavien, Nordatlantik und Europa',
    summary:
      'Skandinavische Verbände nutzten hochseetüchtige Klinkerschiffe sowohl für Plünderungen als auch für weitreichende Handels-, Siedlungs- und Entdeckungsfahrten — von den Flüssen Osteuropas bis nach Island, Grönland und Nordamerika.',
    lessonIds: ['wikinger-seefahrt'],
  },
  {
    id: 'hochmittelalter_europa',
    epochId: 'mittelalter',
    themeId: 'mittelalter',
    name: 'Hochmittelalterliches Europa',
    subtitle: 'Städtewachstum, Bauhütten und gotische Kathedralen',
    periodLabel: 'ca. 1050–1300 n. Chr.',
    region: 'West- und Mitteleuropa',
    summary:
      'Bevölkerungswachstum, Fernhandel und aufblühende Städte prägten das hohe Mittelalter. Mit Spitzbogen, Rippengewölbe und Strebewerk entstanden monumentale Kathedralen als religiöse, politische und wirtschaftliche Mittelpunkte der Bürgergemeinden.',
    lessonIds: ['hochmittelalter-kathedralen'],
  },
  {
    id: 'renaissance_buchdruck',
    epochId: 'fruehe_neuzeit',
    themeId: 'neuzeit',
    name: 'Renaissance und Buchdruck',
    subtitle: 'Medienrevolution und neue Wissensordnung Europas',
    periodLabel: 'ca. 1450–1550',
    region: 'Italien und Mitteleuropa',
    summary:
      'Die Wiederentdeckung antiker Texte verband sich mit empirischer Naturbeobachtung in Kunst und Wissenschaft. Johannes Gutenbergs Druckverfahren mit beweglichen Metalllettern beschleunigte die Verbreitung von Ideen, Reformationsschriften und Fachwissen nachhaltig.',
    lessonIds: ['gutenberg-buchdruck', 'leonardo-renaissance'],
  },
  {
    id: 'industrialisierung_europa',
    epochId: 'jh19',
    themeId: 'neuzeit',
    name: 'Industrielles Europa',
    subtitle: 'Dampfkraft, Fabrikstädte und soziale Frage',
    periodLabel: 'ca. 1760–1870',
    region: 'Großbritannien und Kontinentaleuropa',
    summary:
      'Kohleenergie, mechanisierte Produktion und Eisenbahnen verwandelten Wirtschaft, Verkehr und Alltag von Grund auf. Neben steigender Produktivität brachte das schnelle Wachstum der Fabrikstädte harte Arbeitsbedingungen und erste staatliche Schutzgesetze hervor.',
    lessonIds: ['industrielle-revolution'],
  },
  {
    id: 'europa_1815_1848',
    epochId: 'jh19',
    themeId: 'neuzeit',
    name: 'Restauration und Vormärz',
    subtitle: 'Wiener Ordnung, Protestbewegungen und 1848',
    periodLabel: '1815–1849',
    region: 'Mitteleuropa und Deutscher Bund',
    summary:
      'Nach dem Sturz Napoleons suchte der Wiener Kongress ein stabiles Gleichgewicht konservativer Monarchien. Liberale und nationale Bewegungen stießen auf Zensur und Repression, bis sich der Druck 1848 in der Märzrevolution und der Frankfurter Paulskirche entlud.',
    lessonIds: ['wiener-kongress-1848'],
  },
  {
    id: 'weltkriege_europa',
    epochId: 'jh20',
    themeId: 'moderne',
    name: 'Europa im Zeitalter der Weltkriege',
    subtitle: 'Industrialisierter Krieg und Zerfall der Kaiserreiche',
    periodLabel: '1914–1919',
    region: 'Europa und weltweite Kriegsschauplätze',
    summary:
      'Der Erste Weltkrieg vernichtete Millionen Menschenleben, zerstörte vier kontinentale Imperien und zog erstmals ganze Gesellschaften an Heimatfront und Kolonien in den Abnutzungskrieg. Die Friedensordnung von 1919 ordnete Europa neu, hinterließ aber tiefe politische Konflikte.',
    lessonIds: ['erster-weltkrieg'],
  },
  {
    id: 'raumfahrt_kalter_krieg',
    epochId: 'jh20',
    themeId: 'moderne',
    name: 'Kalter Krieg und Raumfahrt',
    subtitle: 'Systemkonkurrenz zwischen Erde und Mond',
    periodLabel: '1957–1972',
    region: 'USA, Sowjetunion und Weltraum',
    summary:
      'In der Blockkonfrontation nach 1945 wurde die Eroberung des Weltraums zum Schaufenster technologischer und politischer Leistungsfähigkeit. Vom Sputnik-Schock bis zur Apollo-11-Mondlandung 1969 trieb der Wettlauf Forschung, Elektronik und Raketentechnik voran.',
    lessonIds: ['mondlandung-1969'],
  },
];
