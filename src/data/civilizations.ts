import type { Civilization } from '../types/domain.ts';

/**
 * Kuratierte Völker und Herrschaftsverbände der Phase 1.
 */
export const CIVILIZATIONS: readonly Civilization[] = [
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
    lessonIds: ['caesar-rubikon'],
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
];
