import type { Epoch } from '../types/domain.ts';

/**
 * Die sechs historischen Epochen in chronologischer Ordnung.
 * Jahresangaben v. Chr. sind negative Ganzzahlen; das Jahr 0 existiert nicht.
 * Epochengrenzen sind konventionelle Orientierungsmarken der Geschichtswissenschaft.
 */
export const EPOCHS: readonly Epoch[] = [
  {
    id: 'fruehgeschichte',
    name: 'Frühgeschichte',
    shortName: 'Frühgeschichte',
    periodLabel: 'ca. 3500–800 v. Chr.',
    startYear: -3500,
    endYear: -800,
    summary:
      'Entstehung früher Schriftkulturen, urbaner Zentren und metallzeitlicher Herrschaftsverbände im Alten Orient, in Ägypten und in Europa.',
    audioSrc: 'audio/epoch-fruehgeschichte.mp3',
    order: 1,
  },
  {
    id: 'antike',
    name: 'Antike',
    shortName: 'Antike',
    periodLabel: 'ca. 800 v. Chr. – 500 n. Chr.',
    startYear: -800,
    endYear: 500,
    summary:
      'Epoche der griechischen Stadtstaaten, der hellenistischen Reiche und des Römischen Reiches mit prägenden Entwicklungen in Recht, Politik, Literatur und Baukunst.',
    audioSrc: 'audio/epoch-antike.mp3',
    order: 2,
  },
  {
    id: 'mittelalter',
    name: 'Mittelalter',
    shortName: 'Mittelalter',
    periodLabel: 'ca. 500–1500 n. Chr.',
    startYear: 500,
    endYear: 1500,
    summary:
      'Wandel von den spätantiken Nachfolgereichen zu christlichen Monarchien, Lehnswesen, wachsenden Städten und vernetzten Handelsräumen in Europa und im Mittelmeerraum.',
    audioSrc: 'audio/epoch-mittelalter.mp3',
    order: 3,
  },
  {
    id: 'fruehe_neuzeit',
    name: 'Frühe Neuzeit',
    shortName: 'Frühe Neuzeit',
    periodLabel: 'ca. 1500–1789',
    startYear: 1500,
    endYear: 1789,
    summary:
      'Zeitalter von Buchdruck, Reformation, europäischer Übersee-Expansion, Konfessionskriegen, frühmoderner Staatsbildung und Aufklärung.',
    audioSrc: 'audio/epoch-fruehe-neuzeit.mp3',
    order: 4,
  },
  {
    id: 'jh19',
    name: '19. Jahrhundert',
    shortName: '19. Jh.',
    periodLabel: '1789–1914',
    startYear: 1789,
    endYear: 1914,
    summary:
      'Das sogenannte lange 19. Jahrhundert: Industrialisierung, Verfassungsbewegungen, Nationalstaatsbildung, Arbeiterbewegung und Hochimperialismus.',
    audioSrc: 'audio/epoch-jh19.mp3',
    order: 5,
  },
  {
    id: 'jh20',
    name: '20. Jahrhundert',
    shortName: '20. Jh.',
    periodLabel: '1914–2000',
    startYear: 1914,
    endYear: 2000,
    summary:
      'Geprägt von zwei Weltkriegen, Diktaturen, dem Holocaust, dem Ost-West-Konflikt, der Dekolonisierung sowie dem Ausbau internationaler Rechts- und Friedensordnungen.',
    audioSrc: 'audio/epoch-jh20.mp3',
    order: 6,
  },
];
