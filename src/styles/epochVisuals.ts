import type { EpochId } from '../types/index.ts';

export interface EpochVisual {
  accentHex: string;
  /** Tailwind-Klasse für die farbige Akzent-Banderole oben auf Karten. */
  bandClass: string;
  /** Dezenter Epochen-Verlauf für Kachel-Hintergründe. */
  gradientClass: string;
  /** Kontrastreiche Pill-Optik für Epochen-Badges. */
  badgeClass: string;
  /** Relativer Pfad zur offline-fähigen Motiv-Grafik unter `public/`. */
  motifPath: string;
  label: string;
}

/**
 * Redaktionelles Farb- & Motiv-System pro Epoche (strikt getrennt von `ThemeId`).
 */
export const EPOCH_VISUALS: Record<EpochId, EpochVisual> = {
  fruehgeschichte: {
    accentHex: '#8A5233',
    bandClass: 'from-[#6B3F28] via-[#8A5233] to-[#C8A24A]',
    gradientClass: 'from-[#3E2A1E] to-[#1E140E]',
    badgeClass: 'bg-[#F3E6DC] text-[#5C341E]',
    motifPath: 'images/motifs/epoch-fruehgeschichte.webp',
    label: 'Frühgeschichte',
  },
  antike: {
    accentHex: '#8C2D25',
    bandClass: 'from-[#7A241E] via-[#9E3A30] to-[#C8A24A]',
    gradientClass: 'from-[#5B1F1B] to-[#1C1414]',
    badgeClass: 'bg-[#F5E4E1] text-[#6E221C]',
    motifPath: 'images/motifs/epoch-antike.webp',
    label: 'Antike',
  },
  mittelalter: {
    accentHex: '#23395D',
    bandClass: 'from-[#172844] via-[#284572] to-[#C8A24A]',
    gradientClass: 'from-[#1D3354] to-[#0E1525]',
    badgeClass: 'bg-[#E2E9F4] text-[#1C3152]',
    motifPath: 'images/motifs/epoch-mittelalter.webp',
    label: 'Mittelalter',
  },
  fruehe_neuzeit: {
    accentHex: '#1E545B',
    bandClass: 'from-[#163F45] via-[#23626A] to-[#C8A24A]',
    gradientClass: 'from-[#1E464D] to-[#0F1F26]',
    badgeClass: 'bg-[#DFEEF0] text-[#174147]',
    motifPath: 'images/motifs/epoch-fruehe-neuzeit.webp',
    label: 'Frühe Neuzeit',
  },
  jh19: {
    accentHex: '#5C3B55',
    bandClass: 'from-[#3C2839] via-[#66415E] to-[#C8A24A]',
    gradientClass: 'from-[#3C2F3A] to-[#141822]',
    badgeClass: 'bg-[#EEE4EC] text-[#4C2F46]',
    motifPath: 'images/motifs/epoch-jh19.webp',
    label: '19. Jahrhundert',
  },
  jh20: {
    accentHex: '#1E293B',
    bandClass: 'from-[#0F172A] via-[#334155] to-[#C8A24A]',
    gradientClass: 'from-[#1E293B] to-[#0B1120]',
    badgeClass: 'bg-[#E3E7EE] text-[#1E293B]',
    motifPath: 'images/motifs/epoch-jh20.webp',
    label: '20. Jahrhundert',
  },
};
