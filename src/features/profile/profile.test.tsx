import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  CHRONOS_STORAGE_KEYS,
  createDefaultProfile,
  createEmptyAppState,
  exportProfileToJson,
  loadAiSettings,
  saveAiProvider,
  saveGeminiConfig,
  saveOpenRouterConfig,
} from '../../storage/index.ts';
import {
  STORAGE_SCHEMA_VERSION,
  type Epoch,
  type PersistedAppState,
  type ProfileIconId,
} from '../../types/index.ts';
import {
  ImageCreditsSection,
  OnboardingView,
  PROFILE_ICON_OPTIONS,
  ProfileView,
  createLocalProfile,
  deleteProfile,
  ensureInitialGuestProfile,
  getActiveProfile,
  getProfileIcon,
  importProfileJsonIntoState,
  switchActiveProfile,
  updateActiveProfile,
  updateProfileProgress,
} from './index.ts';

const TEST_EPOCHS: readonly Epoch[] = [
  {
    id: 'antike',
    name: 'Antike',
    shortName: 'Antike',
    periodLabel: 'ca. 800 v. Chr. – 500 n. Chr.',
    startYear: -800,
    endYear: 500,
    summary: 'Klassische Hochkulturen im Mittelmeerraum.',
    order: 2,
  },
  {
    id: 'fruehgeschichte',
    name: 'Frühgeschichte',
    shortName: 'Frühzeit',
    periodLabel: 'vor 800 v. Chr.',
    startYear: -10000,
    endYear: -801,
    summary: 'Erste Siedlungen und Schriftkulturen.',
    order: 1,
  },
  {
    id: 'mittelalter',
    name: 'Mittelalter',
    shortName: 'Mittelalter',
    periodLabel: 'ca. 500 – 1500',
    startYear: 500,
    endYear: 1500,
    summary: 'Gesellschaft, Kirche und Städte zwischen Antike und Neuzeit.',
    order: 3,
  },
];

describe('profileIcons', () => {
  it('enthält alle 8 ProfileIconIds mit deutschen Labels', () => {
    const expectedIds: ProfileIconId[] = [
      'landmark',
      'scroll',
      'compass',
      'book-open',
      'crown',
      'shield',
      'feather',
      'globe',
    ];
    expect(PROFILE_ICON_OPTIONS).toHaveLength(8);
    expect(PROFILE_ICON_OPTIONS.map((opt) => opt.id)).toEqual(expectedIds);
    for (const option of PROFILE_ICON_OPTIONS) {
      expect(option.label.trim().length).toBeGreaterThan(0);
      expect(getProfileIcon(option.id)).toBe(option.icon);
    }
  });
});

describe('profileService', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  it('ensureInitialGuestProfile erzeugt ein Gastkonto bei leerem Zustand und repariert ungültige activeProfileId', () => {
    const empty = createEmptyAppState();
    const withGuest = ensureInitialGuestProfile(empty);
    expect(withGuest.profiles).toHaveLength(1);
    expect(withGuest.profiles[0].isGuest).toBe(true);
    expect(withGuest.profiles[0].name).toBe('Gast');
    expect(withGuest.profiles[0].onboardingCompleted).toBe(false);
    expect(withGuest.activeProfileId).toBe(withGuest.profiles[0].id);
    expect(getActiveProfile(withGuest)?.id).toBe(withGuest.profiles[0].id);

    const invalidActive: PersistedAppState = {
      ...withGuest,
      activeProfileId: 'nicht-vorhanden',
    };
    const repaired = ensureInitialGuestProfile(invalidActive);
    expect(repaired.activeProfileId).toBe(withGuest.profiles[0].id);

    expect(ensureInitialGuestProfile(withGuest)).toBe(withGuest);
  });

  it('createLocalProfile funktioniert auch ohne crypto.randomUUID (LAN-HTTP)', () => {
    let callOffset = 0;
    const getRandomValues = vi.fn((bytes: Uint8Array) => {
      callOffset += 1;
      for (let i = 0; i < bytes.length; i += 1) {
        bytes[i] = (i * 13 + callOffset * 7) & 0xff;
      }
      return bytes;
    });
    vi.stubGlobal('crypto', { getRandomValues });

    const baseState = ensureInitialGuestProfile(createEmptyAppState());
    getRandomValues.mockClear();

    const { state, profile } = createLocalProfile(baseState, {
      name: '  Clara  ',
      iconId: 'scroll',
      interests: ['antike', 'mittelalter', 'antike'],
      dailyGoalXp: 80,
    });

    expect(getRandomValues).toHaveBeenCalledTimes(1);
    expect(profile.id.startsWith('prof_')).toBe(true);
    expect(profile.id).not.toBe(baseState.profiles[0].id);
    expect(profile.name).toBe('Clara');
    expect(profile.isGuest).toBe(false);
    expect(profile.iconId).toBe('scroll');
    expect(profile.interests).toEqual(['antike', 'mittelalter']);
    expect(profile.preferences.dailyGoalXp).toBe(80);
    expect(profile.progress.dailyGoalXp).toBe(80);
    expect(profile.onboardingCompleted).toBe(true);
    expect(state.activeProfileId).toBe(profile.id);
    expect(state.profiles).toHaveLength(2);

    const fallback = createLocalProfile(state, {
      name: '   ',
      iconId: 'feather',
      interests: [],
    });
    expect(fallback.profile.name).toBe('Lernprofil');
  });

  it('switchActiveProfile wechselt nur zu existierenden Profilen', () => {
    const base = ensureInitialGuestProfile(createEmptyAppState());
    const guestId = base.profiles[0].id;
    const { state, profile } = createLocalProfile(base, {
      name: 'Lukas',
      iconId: 'crown',
      interests: ['antike'],
    });

    const switched = switchActiveProfile(state, guestId);
    expect(switched.activeProfileId).toBe(guestId);

    const unchanged = switchActiveProfile(switched, 'unbekannt');
    expect(unchanged).toBe(switched);
    expect(switchActiveProfile(switched, profile.id).activeProfileId).toBe(
      profile.id,
    );
  });

  it('updateActiveProfile synchronisiert dailyGoalXp auch in progress.dailyGoalXp', () => {
    const { state } = createLocalProfile(createEmptyAppState(), {
      name: 'Hannah',
      iconId: 'book-open',
      interests: ['fruehgeschichte'],
      dailyGoalXp: 30,
    });

    const updated = updateActiveProfile(state, {
      name: '  Hannah M.  ',
      iconId: 'globe',
      interests: ['mittelalter', 'mittelalter'],
      preferences: {
        hapticsEnabled: false,
        dailyGoalXp: 80,
      },
    });

    const active = getActiveProfile(updated);
    expect(active).not.toBeNull();
    expect(active?.name).toBe('Hannah M.');
    expect(active?.iconId).toBe('globe');
    expect(active?.interests).toEqual(['mittelalter']);
    expect(active?.preferences.hapticsEnabled).toBe(false);
    expect(active?.preferences.dailyGoalXp).toBe(80);
    expect(active?.progress.dailyGoalXp).toBe(80);

    const keepName = updateActiveProfile(updated, { name: '   ' });
    expect(getActiveProfile(keepName)?.name).toBe('Hannah M.');
  });

  it('updateProfileProgress aktualisiert gezielt den Fortschritt eines Profils', () => {
    const base = ensureInitialGuestProfile(createEmptyAppState());
    const guest = base.profiles[0];
    const { state, profile } = createLocalProfile(base, {
      name: 'Marie',
      iconId: 'shield',
      interests: [],
    });

    const nextProgress = { ...guest.progress, totalXp: 120, currentStreak: 4 };
    const updated = updateProfileProgress(state, guest.id, nextProgress);

    expect(updated.profiles.find((p) => p.id === guest.id)?.progress.totalXp).toBe(120);
    expect(updated.profiles.find((p) => p.id === profile.id)?.progress.totalXp).toBe(0);
  });

  it('deleteProfile legt beim Löschen des letzten Profils automatisch ein neues Gastkonto an', () => {
    const base = ensureInitialGuestProfile(createEmptyAppState());
    const guestId = base.profiles[0].id;
    const { state, profile } = createLocalProfile(base, {
      name: 'Jonas',
      iconId: 'landmark',
      interests: [],
    });

    const afterFirstDelete = deleteProfile(state, profile.id);
    expect(afterFirstDelete.profiles).toHaveLength(1);
    expect(afterFirstDelete.activeProfileId).toBe(guestId);

    const afterLastDelete = deleteProfile(afterFirstDelete, guestId);
    expect(afterLastDelete.profiles).toHaveLength(1);
    expect(afterLastDelete.profiles[0].isGuest).toBe(true);
    expect(afterLastDelete.profiles[0].name).toBe('Gast');
    expect(afterLastDelete.activeProfileId).toBe(afterLastDelete.profiles[0].id);
  });

  it('importProfileJsonIntoState behandelt valide Exporte, doppelte IDs, defektes JSON, falsche schemaVersion und schützt API-Keys', () => {
    saveAiProvider('openrouter');
    saveOpenRouterConfig({
      apiKey: 'sk-or-secret-test-key-123',
      modelId: 'google/gemini-2.5-flash',
    });
    saveGeminiConfig({
      apiKey: 'AIza-secret-gemini-key-456',
      modelId: 'gemini-2.5-flash',
    });

    const original = createDefaultProfile({
      id: 'prof_original',
      name: 'Elena',
      isGuest: false,
      iconId: 'compass',
      interests: ['antike'],
      onboardingCompleted: true,
      dailyGoalXp: 50,
    });
    original.progress.totalXp = 210;

    const exportedJson = exportProfileToJson(original);
    expect(exportedJson).not.toContain('sk-or-secret-test-key-123');
    expect(exportedJson).not.toContain('AIza-secret-gemini-key-456');

    const initialState: PersistedAppState = {
      schemaVersion: STORAGE_SCHEMA_VERSION,
      activeProfileId: null,
      profiles: [],
    };

    const firstImport = importProfileJsonIntoState(initialState, exportedJson);
    expect(firstImport.ok).toBe(true);
    if (!firstImport.ok) {
      return;
    }
    expect(firstImport.importedProfile.id).toBe('prof_original');
    expect(firstImport.importedProfile.progress.totalXp).toBe(210);
    expect(firstImport.state.activeProfileId).toBe('prof_original');

    // Doppelte ID darf bestehendes Profil nicht überschreiben
    const duplicateImport = importProfileJsonIntoState(
      firstImport.state,
      exportedJson,
    );
    expect(duplicateImport.ok).toBe(true);
    if (!duplicateImport.ok) {
      return;
    }
    expect(duplicateImport.state.profiles).toHaveLength(2);
    expect(duplicateImport.importedProfile.id).not.toBe('prof_original');
    expect(duplicateImport.importedProfile.id.startsWith('prof_')).toBe(true);
    expect(duplicateImport.state.activeProfileId).toBe(
      duplicateImport.importedProfile.id,
    );

    const brokenJson = importProfileJsonIntoState(firstImport.state, '{kaputt');
    expect(brokenJson.ok).toBe(false);

    const wrongVersion = importProfileJsonIntoState(
      firstImport.state,
      JSON.stringify({
        schemaVersion: 99,
        exportedAt: new Date().toISOString(),
        profile: original,
      }),
    );
    expect(wrongVersion.ok).toBe(false);
    if (!wrongVersion.ok) {
      expect(wrongVersion.error).toContain('99');
    }

    const aiAfter = loadAiSettings();
    expect(aiAfter.openrouter.apiKey).toBe('sk-or-secret-test-key-123');
    expect(aiAfter.gemini.apiKey).toBe('AIza-secret-gemini-key-456');
    expect(localStorage.getItem(CHRONOS_STORAGE_KEYS.OPENROUTER)).toContain(
      'sk-or-secret-test-key-123',
    );
    expect(localStorage.getItem(CHRONOS_STORAGE_KEYS.GEMINI)).toContain(
      'AIza-secret-gemini-key-456',
    );
  });
});

describe('OnboardingView', () => {
  it('erlaubt direkten Start als Gast', () => {
    const onContinueAsGuest = vi.fn();
    const onCompletePersonal = vi.fn();

    render(
      <OnboardingView
        epochs={TEST_EPOCHS}
        onCompletePersonal={onCompletePersonal}
        onContinueAsGuest={onContinueAsGuest}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Als Gast starten' }));
    expect(onContinueAsGuest).toHaveBeenCalledTimes(1);
    expect(onCompletePersonal).not.toHaveBeenCalled();
  });

  it('validiert Pflichtnamen und übermittelt persönliches Profil vollständig', () => {
    const onContinueAsGuest = vi.fn();
    const onCompletePersonal = vi.fn();

    render(
      <OnboardingView
        epochs={TEST_EPOCHS}
        onCompletePersonal={onCompletePersonal}
        onContinueAsGuest={onContinueAsGuest}
      />,
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'Persönliches Profil anlegen' }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Profil erstellen & starten/i }),
    );

    expect(screen.getByRole('alert')).toHaveTextContent(/Namen/i);
    expect(onCompletePersonal).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText(/Name \*/i), {
      target: { value: '  Sophía  ' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Schriftrolle' }));
    fireEvent.click(screen.getByRole('button', { name: /Antike/i }));
    fireEvent.click(screen.getByRole('button', { name: /80 XP/i }));
    fireEvent.click(
      screen.getByRole('button', { name: /Profil erstellen & starten/i }),
    );

    expect(onCompletePersonal).toHaveBeenCalledWith({
      name: 'Sophía',
      iconId: 'scroll',
      interests: ['antike'],
      dailyGoalXp: 80,
    });
  });
});

describe('ProfileView', () => {
  it('unterstützt Profilwechsel, Haptik-Toggle, Inline-Löschen, JSON-Import-Feedback und API-Key-Hinweis', async () => {
    const base = ensureInitialGuestProfile(createEmptyAppState());
    const guest = base.profiles[0];
    const { state, profile: second } = createLocalProfile(base, {
      name: 'Jakob',
      iconId: 'landmark',
      interests: ['antike'],
      dailyGoalXp: 50,
    });
    second.progress.totalXp = 90;
    second.progress.currentStreak = 3;

    const onSwitchProfile = vi.fn();
    const onCreateProfile = vi.fn();
    const onUpdateProfile = vi.fn();
    const onDeleteProfile = vi.fn();
    const onImportProfileJson = vi
      .fn()
      .mockReturnValueOnce({ ok: true, profileName: 'Nora' })
      .mockReturnValueOnce({
        ok: false,
        error: 'Die Datei enthält kein gültiges JSON.',
      });

    render(
      <ProfileView
        state={state}
        activeProfile={second}
        epochs={TEST_EPOCHS}
        onSwitchProfile={onSwitchProfile}
        onCreateProfile={onCreateProfile}
        onUpdateProfile={onUpdateProfile}
        onDeleteProfile={onDeleteProfile}
        onImportProfileJson={onImportProfileJson}
        extraSections={<section aria-label="KI-Zusatz">KI-Bereich</section>}
      />,
    );

    // Sicherheitshinweis zu API-Keys vorhanden
    expect(screen.getByText(/OpenRouter- und Gemini-API-Keys/i)).toBeInTheDocument();
    expect(screen.getByText(/niemals exportiert/i)).toBeInTheDocument();

    // Erweiterungs-Slot gerendert
    expect(screen.getByLabelText('KI-Zusatz')).toBeInTheDocument();

    // Profilwechsel
    fireEvent.click(screen.getByRole('button', { name: /Gastkonto/i }));
    expect(onSwitchProfile).toHaveBeenCalledWith(guest.id);

    // Haptik-Toggle
    const hapticsSwitch = screen.getByRole('switch', { name: /Haptik/i });
    expect(hapticsSwitch).toHaveAttribute('aria-checked', 'true');
    fireEvent.click(hapticsSwitch);
    expect(onUpdateProfile).toHaveBeenCalledWith({
      preferences: { hapticsEnabled: false },
    });

    // Inline-Bestätigung beim Entfernen (kein window.confirm)
    fireEvent.click(
      screen.getByRole('button', { name: 'Profil Jakob entfernen' }),
    );
    expect(
      screen.getByText(/Profil „Jakob“ wirklich entfernen\?/i),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Entfernen' }));
    expect(onDeleteProfile).toHaveBeenCalledWith(second.id);

    // JSON-Import Erfolg + Fehler
    const fileInput = screen.getByLabelText('Profil-JSON importieren');
    const validFile = new File(['{}'], 'profil.json', {
      type: 'application/json',
    });
    fireEvent.change(fileInput, { target: { files: [validFile] } });

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(
        /Profil „Nora“ wurde importiert/i,
      );
    });

    const badFile = new File(['invalid'], 'kaputt.json', {
      type: 'application/json',
    });
    fireEvent.change(fileInput, { target: { files: [badFile] } });

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        /kein gültiges JSON/i,
      );
    });
  });
});

describe('ImageCreditsSection', () => {
  it('ist standardmäßig eingeklappt und zeigt beim Öffnen Bildautor, Lizenz und Quellenlink', () => {
    render(
      <ImageCreditsSection
        credits={[
          {
            imageSrc: 'images/rosetta-stone.webp',
            title: 'Stein von Rosette',
            credit: 'Hans Hillewaert',
            license: 'CC BY-SA 4.0',
            sourceUrl: 'https://commons.wikimedia.org/wiki/File:Rosetta_Stone.JPG',
          },
        ]}
      />,
    );

    const toggle = screen.getByRole('button', {
      name: /Bildnachweise anzeigen \(1 Bild\)/i,
    });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('Stein von Rosette')).not.toBeInTheDocument();

    fireEvent.click(toggle);
    expect(screen.getByText('Stein von Rosette')).toBeInTheDocument();
    expect(screen.getByText('CC BY-SA 4.0')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Quelle ansehen/i })).toHaveAttribute(
      'href',
      'https://commons.wikimedia.org/wiki/File:Rosetta_Stone.JPG',
    );
  });
});
