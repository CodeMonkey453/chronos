import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from './App.tsx';

describe('App Shell & Routing', () => {
  beforeEach(() => {
    window.location.hash = '#/';
  });

  it('rendert alle 5 unteren Tabs mit >= 48px Touch-Zielen und Safe-Area-Padding', () => {
    render(<App />);

    const nav = screen.getByRole('navigation', { name: 'Hauptnavigation' });
    expect(nav.getAttribute('style') ?? '').toContain('env(safe-area-inset-bottom)');

    const tabLabels = ['Start', 'Timeline', 'Völker', 'Museum', 'Profil'];
    for (const label of tabLabels) {
      const link = screen.getByRole('link', { name: label });
      expect(link).toBeInTheDocument();
      expect(link.className).toContain('min-h-14');
      expect(link.className).toContain('min-w-12');
    }
  });

  it('navigiert über HashRouter zwischen den Tabs und isoliert die Lektions-Vorschau', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('link', { name: 'Timeline' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Timeline' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: 'Museum' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Museum' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: 'Start' }));
    fireEvent.click(screen.getByRole('link', { name: /Gekapseltes Lektions-Theme prüfen/i }));

    const themedContainer = document.querySelector('.lesson-theme-scope');
    expect(themedContainer).toHaveAttribute('data-theme', 'rom');
    expect(screen.queryByRole('navigation', { name: 'Hauptnavigation' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Ägypten' }));
    expect(themedContainer).toHaveAttribute('data-theme', 'aegypten');
  });
});
