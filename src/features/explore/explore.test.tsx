import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CIVILIZATIONS, EPOCHS, LESSONS } from '../../data/index.ts';
import type { Lesson, LessonCompletion } from '../../types/index.ts';
import { CivilizationsView, TimelineView } from './index.ts';

const TWO_CIVILIZATIONS = CIVILIZATIONS.filter(
  (civ) => civ.id === 'rom_republik' || civ.id === 'frankenreich',
);
const TWO_LESSONS = LESSONS.filter(
  (lesson) => lesson.id === 'caesar-rubikon' || lesson.id === 'karl-der-grosse',
);

function createCompletion(lessonId: string): LessonCompletion {
  return {
    lessonId,
    bestScoreRatio: 1,
    attempts: 1,
    firstCompletedAt: '2026-04-01T10:00:00.000Z',
    lastCompletedAt: '2026-04-01T10:00:00.000Z',
  };
}

function createFollowUpRomanLesson(): Lesson {
  return {
    id: 'augustus-prinzipat',
    civilizationId: 'rom_republik',
    epochId: 'antike',
    themeId: 'rom',
    orderInCivilization: 2,
    title: 'Augustus und der Prinzipat',
    subtitle: 'Übergang von der Republik zur Kaiserzeit',
    periodLabel: '27 v. Chr. – 14 n. Chr.',
    estimatedMinutes: 7,
    briefingCards: [],
    questions: [],
    sources: [],
  };
}

describe('TimelineView', () => {
  it('rendert alle 6 Epochen chronologisch sortiert und markiert leere Epochen als „Bald verfügbar“', () => {
    const shuffledEpochs = [
      EPOCHS[5],
      EPOCHS[2],
      EPOCHS[0],
      EPOCHS[4],
      EPOCHS[1],
      EPOCHS[3],
    ].filter((epoch) => epoch !== undefined);

    render(
      <TimelineView
        epochs={shuffledEpochs}
        civilizations={TWO_CIVILIZATIONS}
        lessons={TWO_LESSONS}
        completedLessons={{}}
        onOpenLesson={vi.fn()}
      />,
    );

    const orderedEpochIds = screen
      .getAllByRole('listitem')
      .filter((item) => item.hasAttribute('data-epoch-id'))
      .map((item) => item.getAttribute('data-epoch-id'));

    expect(orderedEpochIds).toEqual([
      'fruehgeschichte',
      'antike',
      'mittelalter',
      'fruehe_neuzeit',
      'jh19',
      'jh20',
    ]);

    for (const emptyId of ['fruehgeschichte', 'fruehe_neuzeit', 'jh19', 'jh20']) {
      const epochItem = document.querySelector(`[data-epoch-id="${emptyId}"]`);
      expect(epochItem).not.toBeNull();
      expect(within(epochItem as HTMLElement).getByText('Bald verfügbar')).toBeInTheDocument();
    }

    for (const filledId of ['antike', 'mittelalter']) {
      const epochItem = document.querySelector(`[data-epoch-id="${filledId}"]`);
      expect(epochItem).not.toBeNull();
      expect(
        within(epochItem as HTMLElement).queryByText('Bald verfügbar'),
      ).not.toBeInTheDocument();
    }
  });

  it('zeigt Caesar und Karl inkl. Status und ruft onOpenLesson beim Klick auf', () => {
    const onOpenLesson = vi.fn();

    render(
      <TimelineView
        epochs={EPOCHS}
        civilizations={CIVILIZATIONS}
        lessons={LESSONS}
        completedLessons={{
          'caesar-rubikon': createCompletion('caesar-rubikon'),
        }}
        onOpenLesson={onOpenLesson}
      />,
    );

    const caesarButton = screen
      .getAllByRole('button', { name: /Caesar und der Rubikon/i })
      .find((btn) => btn.querySelector('h3')?.textContent === 'Caesar und der Rubikon');
    if (!caesarButton) {
      throw new Error('Caesar-Button fehlt auf der Zeitachse.');
    }
    const karlButton = screen.getByRole('button', {
      name: /Karl der Große/i,
    });

    expect(within(caesarButton).getByText('Erledigt')).toBeInTheDocument();
    expect(within(karlButton).getByText('Offen')).toBeInTheDocument();
    expect(caesarButton).toBeEnabled();
    expect(karlButton).toBeEnabled();

    fireEvent.click(caesarButton);
    fireEvent.click(karlButton);

    expect(onOpenLesson).toHaveBeenCalledTimes(2);
    expect(onOpenLesson).toHaveBeenNthCalledWith(1, 'caesar-rubikon');
    expect(onOpenLesson).toHaveBeenNthCalledWith(2, 'karl-der-grosse');
  });

  it('hält Folge-Lektionen auf der Zeitachse frei antippbar mit sanftem Reihenfolge-Hinweis', () => {
    const onOpenLesson = vi.fn();
    const extendedLessons: readonly Lesson[] = [
      ...LESSONS,
      createFollowUpRomanLesson(),
    ];

    render(
      <TimelineView
        epochs={EPOCHS}
        civilizations={CIVILIZATIONS}
        lessons={extendedLessons}
        completedLessons={{}}
        onOpenLesson={onOpenLesson}
      />,
    );

    const caesarButton = screen
      .getAllByRole('button', { name: /Caesar und der Rubikon/i })
      .find((btn) => btn.querySelector('h3')?.textContent === 'Caesar und der Rubikon');
    if (!caesarButton) {
      throw new Error('Caesar-Button fehlt auf der Zeitachse.');
    }
    const augustusButton = screen
      .getAllByRole('button', { name: /Augustus und der Prinzipat/i })
      .find((btn) => btn.querySelector('h3')?.textContent === 'Augustus und der Prinzipat');
    if (!augustusButton) {
      throw new Error('Augustus-Button fehlt auf der Zeitachse.');
    }
    const karlButton = screen.getByRole('button', {
      name: /Karl der Große/i,
    });

    expect(caesarButton).toBeEnabled();
    expect(augustusButton).toBeEnabled();
    expect(augustusButton).toHaveTextContent(
      'Empfohlen nach „Caesar und der Rubikon“',
    );
    expect(karlButton).toBeEnabled();

    fireEvent.click(augustusButton);
    expect(onOpenLesson).toHaveBeenCalledWith('augustus-prinzipat');
  });

  it('rendert eine HashRouter-sichere Epochen-Sprungleiste mit Buttons statt Hash-Ankern', () => {
    render(
      <TimelineView
        epochs={EPOCHS}
        civilizations={CIVILIZATIONS}
        lessons={LESSONS}
        completedLessons={{}}
        onOpenLesson={vi.fn()}
      />,
    );

    const nav = screen.getByRole('navigation', { name: 'Epochen-Navigation' });
    expect(within(nav).queryAllByRole('link')).toHaveLength(0);
    const buttons = within(nav).getAllByRole('button');
    expect(buttons).toHaveLength(6);

    const scrollMock = vi.fn();
    const target = document.getElementById('epoch-section-fruehe_neuzeit');
    expect(target).not.toBeNull();
    Object.defineProperty(target!, 'scrollIntoView', {
      configurable: true,
      value: scrollMock,
    });

    fireEvent.click(within(nav).getByRole('button', { name: /Frühe Neuzeit/i }));
    expect(scrollMock).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'start',
    });
  });
});

describe('CivilizationsView', () => {
  it('filtert über Suchfeld nach Name, Untertitel, Region, Zeitraum, Epoche und Lektionstitel und stellt per Löschen alles wieder her', () => {
    render(
      <CivilizationsView
        epochs={EPOCHS}
        civilizations={CIVILIZATIONS}
        lessons={LESSONS}
        completedLessons={{}}
        onOpenLesson={vi.fn()}
      />,
    );

    const searchInput = screen.getByRole('searchbox');
    expect(searchInput).toHaveAttribute('type', 'search');
    expect(screen.getByRole('heading', { name: 'Römische Republik' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Frankenreich' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Suche löschen' })).not.toBeInTheDocument();

    // Region (getrimmt, case-insensitive)
    fireEvent.change(searchInput, { target: { value: '  mittelmeerraum  ' } });
    expect(screen.getByRole('heading', { name: 'Römische Republik' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Frankenreich' })).not.toBeInTheDocument();

    // Lektionstitel
    fireEvent.change(searchInput, { target: { value: '  KARL DER GROßE ' } });
    expect(screen.queryByRole('heading', { name: 'Römische Republik' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Frankenreich' })).toBeInTheDocument();

    // Untertitel
    fireEvent.change(searchInput, { target: { value: 'stadtstaat' } });
    expect(screen.getByRole('heading', { name: 'Römische Republik' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Frankenreich' })).not.toBeInTheDocument();

    // Zeitraum
    fireEvent.change(searchInput, { target: { value: '481–843' } });
    expect(screen.queryByRole('heading', { name: 'Römische Republik' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Frankenreich' })).toBeInTheDocument();

    // Epochenname
    fireEvent.change(searchInput, { target: { value: 'antike' } });
    expect(screen.getByRole('heading', { name: 'Römische Republik' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Frankenreich' })).not.toBeInTheDocument();

    // Löschen-Button stellt alles wieder her
    fireEvent.click(screen.getByRole('button', { name: 'Suche löschen' }));
    expect(searchInput).toHaveValue('');
    expect(screen.getByRole('heading', { name: 'Römische Republik' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Frankenreich' })).toBeInTheDocument();
  });

  it('zeigt bei leerem Suchtreffer einen Hinweis und setzt über Zurücksetzen wieder alles zurück', () => {
    render(
      <CivilizationsView
        epochs={EPOCHS}
        civilizations={CIVILIZATIONS}
        lessons={LESSONS}
        completedLessons={{}}
        onOpenLesson={vi.fn()}
      />,
    );

    const searchInput = screen.getByRole('searchbox');
    fireEvent.change(searchInput, { target: { value: 'Atlantis-Gibt-Es-Nicht' } });

    expect(screen.getByText('Keine passenden Einträge gefunden')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Zurücksetzen' }));
    expect(searchInput).toHaveValue('');
    expect(screen.getByRole('heading', { name: 'Römische Republik' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Frankenreich' })).toBeInTheDocument();
  });

  it('zeigt bei leerem Epochenfilter „Bald verfügbar“ samt Epochen-Beschreibung', () => {
    render(
      <CivilizationsView
        epochs={EPOCHS}
        civilizations={TWO_CIVILIZATIONS}
        lessons={TWO_LESSONS}
        completedLessons={{}}
        onOpenLesson={vi.fn()}
      />,
    );

    const filterGroup = screen.getByRole('group', { name: 'Nach Epoche filtern' });
    const earlyModernChip = within(filterGroup).getByRole('button', {
      name: 'Frühe Neuzeit',
    });

    fireEvent.click(earlyModernChip);
    expect(earlyModernChip).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Bald verfügbar')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Frühe Neuzeit' })).toBeInTheDocument();
    expect(screen.getByText(/Buchdruck, Reformation/i)).toBeInTheDocument();

    fireEvent.click(within(filterGroup).getByRole('button', { name: 'Alle' }));
    expect(screen.getByRole('heading', { name: 'Römische Republik' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Frankenreich' })).toBeInTheDocument();
  });

  it('deaktiviert gesperrte Lektionen im selben Volk und öffnet entsperrte per Klick', () => {
    const onOpenLesson = vi.fn();
    const extendedLessons: readonly Lesson[] = [
      ...LESSONS,
      createFollowUpRomanLesson(),
    ];

    const { rerender } = render(
      <CivilizationsView
        epochs={EPOCHS}
        civilizations={CIVILIZATIONS}
        lessons={extendedLessons}
        completedLessons={{}}
        onOpenLesson={onOpenLesson}
      />,
    );

    const lockedButton = screen.getByRole('button', {
      name: /Augustus und der Prinzipat/i,
    });
    expect(lockedButton).toBeDisabled();
    expect(within(lockedButton).getByText('Gesperrt')).toBeInTheDocument();

    fireEvent.click(lockedButton);
    expect(onOpenLesson).not.toHaveBeenCalled();

    rerender(
      <CivilizationsView
        epochs={EPOCHS}
        civilizations={CIVILIZATIONS}
        lessons={extendedLessons}
        completedLessons={{
          'caesar-rubikon': createCompletion('caesar-rubikon'),
        }}
        onOpenLesson={onOpenLesson}
      />,
    );

    const unlockedButton = screen.getByRole('button', {
      name: /Augustus und der Prinzipat/i,
    });
    expect(unlockedButton).toBeEnabled();
    expect(within(unlockedButton).getByText('Offen')).toBeInTheDocument();

    fireEvent.click(unlockedButton);
    expect(onOpenLesson).toHaveBeenCalledWith('augustus-prinzipat');
  });
});
