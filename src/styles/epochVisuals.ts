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
  /** Relativer Pfad zur dezenten Kapitel-Hintergrundtextur (ComfyUI, `public/images/textures/`). */
  texturePath: string;
  label: string;
  /** Römische Kapitelziffer I–VI für Zeitachse & Sprungleiste. */
  roman: 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI';
  /** Kurze Display-Jahreszahl für die Zeitachsen-Schiene. */
  displayYear: string;
  /** Offener, gedämpfter Kapitel-Hintergrund (außerhalb von Lektions-Themes). */
  chapterWashClass: string;
  /** Feine obere Kapitel-Trennlinie. */
  chapterRuleClass: string;
  /** Kontrastreicher dunkler Akzenttext. */
  accentTextClass: string;
  /** Zurückhaltende Display-Ziffer im Kapitelkopf. */
  numeralClass: string;
  /** Knotenpunkt-Farbe auf der vertikalen Zeitachse. */
  nodeClass: string;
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
    texturePath: 'images/textures/tex-fruehgeschichte.webp',
    label: 'Ur- und Frühgeschichte',
    roman: 'I',
    displayYear: '35.000 v. Chr.',
    chapterWashClass: 'bg-[#F3EAE0]/70',
    chapterRuleClass: 'border-[#C89F82]/60',
    accentTextClass: 'text-[#7A4324]',
    numeralClass: 'text-[#8A5233]/22',
    nodeClass: 'border-[#8A5233] bg-[#8A5233]',
  },
  antike: {
    accentHex: '#1E3F66',
    bandClass: 'from-[#7A241E] via-[#9E3A30] to-[#C8A24A]',
    gradientClass: 'from-[#5B1F1B] to-[#1C1414]',
    badgeClass: 'bg-[#E5EBF3] text-[#1E3F66]',
    motifPath: 'images/motifs/epoch-antike.webp',
    texturePath: 'images/textures/tex-antike.webp',
    label: 'Antike',
    roman: 'II',
    displayYear: '2700 v. Chr.',
    chapterWashClass: 'bg-[#EEECE6]/75',
    chapterRuleClass: 'border-[#8EA2BE]/60',
    accentTextClass: 'text-[#1E3F66]',
    numeralClass: 'text-[#234876]/20',
    nodeClass: 'border-[#1E3F66] bg-[#1E3F66]',
  },
  mittelalter: {
    accentHex: '#6E2632',
    bandClass: 'from-[#172844] via-[#284572] to-[#C8A24A]',
    gradientClass: 'from-[#1D3354] to-[#0E1525]',
    badgeClass: 'bg-[#F0E3E6] text-[#5E202A]',
    motifPath: 'images/motifs/epoch-mittelalter.webp',
    texturePath: 'images/textures/tex-mittelalter.webp',
    label: 'Mittelalter',
    roman: 'III',
    displayYear: '500 n. Chr.',
    chapterWashClass: 'bg-[#EEE9E8]/70',
    chapterRuleClass: 'border-[#B6969B]/60',
    accentTextClass: 'text-[#6E2632]',
    numeralClass: 'text-[#732A36]/20',
    nodeClass: 'border-[#6E2632] bg-[#6E2632]',
  },
  fruehe_neuzeit: {
    accentHex: '#854A1D',
    bandClass: 'from-[#163F45] via-[#23626A] to-[#C8A24A]',
    gradientClass: 'from-[#1E464D] to-[#0F1F26]',
    badgeClass: 'bg-[#F2E6D9] text-[#6B3B16]',
    motifPath: 'images/motifs/epoch-fruehe-neuzeit.webp',
    texturePath: 'images/textures/tex-fruehe-neuzeit.webp',
    label: 'Frühe Neuzeit',
    roman: 'IV',
    displayYear: '1450',
    chapterWashClass: 'bg-[#F4EDE2]/75',
    chapterRuleClass: 'border-[#C49D78]/60',
    accentTextClass: 'text-[#854A1D]',
    numeralClass: 'text-[#965322]/20',
    nodeClass: 'border-[#854A1D] bg-[#854A1D]',
  },
  jh19: {
    accentHex: '#194C52',
    bandClass: 'from-[#3C2839] via-[#66415E] to-[#C8A24A]',
    gradientClass: 'from-[#3C2F3A] to-[#141822]',
    badgeClass: 'bg-[#DFECEC] text-[#174348]',
    motifPath: 'images/motifs/epoch-jh19.webp',
    texturePath: 'images/textures/tex-jh19.webp',
    label: '19. Jahrhundert',
    roman: 'V',
    displayYear: '1760',
    chapterWashClass: 'bg-[#EBF0F0]/75',
    chapterRuleClass: 'border-[#88A5A8]/60',
    accentTextClass: 'text-[#194C52]',
    numeralClass: 'text-[#1E545B]/20',
    nodeClass: 'border-[#194C52] bg-[#194C52]',
  },
  jh20: {
    accentHex: '#1E293B',
    bandClass: 'from-[#0F172A] via-[#334155] to-[#C8A24A]',
    gradientClass: 'from-[#1E293B] to-[#0B1120]',
    badgeClass: 'bg-[#E3E7EE] text-[#1E293B]',
    motifPath: 'images/motifs/epoch-jh20.webp',
    texturePath: 'images/textures/tex-jh20.webp',
    label: '20. Jahrhundert',
    roman: 'VI',
    displayYear: '1914',
    chapterWashClass: 'bg-[#ECEEF2]/75',
    chapterRuleClass: 'border-[#94A3B8]/60',
    accentTextClass: 'text-[#1E293B]',
    numeralClass: 'text-[#1E293B]/20',
    nodeClass: 'border-[#1E293B] bg-[#1E293B]',
  },
};
