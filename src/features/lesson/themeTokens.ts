/**
 * CSS-Variablen mit neutralen redaktionellen Fallbacks.
 * Innerhalb von .lesson-theme-scope[data-theme="..."] greifen die jeweiligen
 * Themenwerte aus src/styles/themes.css; außerhalb (z. B. ReviewSession) gilt
 * die ruhige Chronos-Papier-/Bronze-Palette.
 */
export const LESSON_VARS = {
  bg: 'var(--lesson-bg, #fbf9f5)',
  surface: 'var(--lesson-surface, #ffffff)',
  surfaceMuted: 'var(--lesson-surface-muted, #f2eee6)',
  ink: 'var(--lesson-ink, #181715)',
  inkMuted: 'var(--lesson-ink-muted, #5c574f)',
  accent: 'var(--lesson-accent, #8a5a32)',
  accentInk: 'var(--lesson-accent-ink, #ffffff)',
  accentSoft: 'var(--lesson-accent-soft, #f4ece3)',
  border: 'var(--lesson-border, #e5dfd5)',
  badgeBg: 'var(--lesson-badge-bg, #efe6dc)',
  badgeInk: 'var(--lesson-badge-ink, #6b4423)',
} as const;

export const FEEDBACK_COLORS = {
  correct: {
    bg: '#e5f0ea',
    border: '#79a890',
    ink: '#1e523a',
  },
  partial: {
    bg: '#f8efe0',
    border: '#c9a25e',
    ink: '#7c5210',
  },
  wrong: {
    bg: '#f7e6e4',
    border: '#c47a73',
    ink: '#8c2d25',
  },
} as const;
