import {
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from 'react';
import {
  Check,
  Download,
  Film,
  Flame,
  Plus,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { ChronosIntroVideoModal } from '../../components/ChronosIntroVideoModal.tsx';
import { exportProfileToJson } from '../../storage/index.ts';
import type {
  Epoch,
  EpochId,
  PersistedAppState,
  ProfileIconId,
  UserProfile,
} from '../../types/index.ts';
import { getTodayLocalDate } from '../../utils/localDate.ts';
import { getProfileIcon, PROFILE_ICON_OPTIONS } from './profileIcons.ts';
import {
  DAILY_GOAL_XP_OPTIONS,
  DEFAULT_DAILY_GOAL_XP,
  type UpdateProfilePatch,
} from './profileService.ts';

export interface ProfileViewProps {
  state: PersistedAppState;
  activeProfile: UserProfile;
  epochs: readonly Epoch[];
  onSwitchProfile: (profileId: string) => void;
  onCreateProfile: (input: {
    name: string;
    iconId: ProfileIconId;
    interests: EpochId[];
    dailyGoalXp: number;
  }) => void;
  onUpdateProfile: (patch: UpdateProfilePatch) => void;
  onDeleteProfile: (profileId: string) => void;
  onImportProfileJson: (
    rawJson: string,
  ) => { ok: true; profileName: string } | { ok: false; error: string };
  extraSections?: ReactNode;
}

function buildExportFilename(profileName: string): string {
  const slug = profileName
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const safeSlug = slug.length > 0 ? slug : 'profil';
  return `chronos-profil-${safeSlug}-${getTodayLocalDate()}.json`;
}

function readFileText(file: File): Promise<string> {
  if (typeof file.text === 'function') {
    return file.text();
  }
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve(typeof reader.result === 'string' ? reader.result : '');
    };
    reader.onerror = () => {
      reject(reader.error ?? new Error('Datei konnte nicht gelesen werden.'));
    };
    reader.readAsText(file, 'utf-8');
  });
}

interface ProfileNameEditorProps {
  initialName: string;
  onSaveName: (name: string) => void;
}

function ProfileNameEditor({ initialName, onSaveName }: ProfileNameEditorProps) {
  const [draftName, setDraftName] = useState(initialName);
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = draftName.trim();
    if (trimmed.length === 0) {
      setError('Der Name darf nicht leer sein.');
      setSavedNotice(false);
      return;
    }
    setError(null);
    setSavedNotice(true);
    onSaveName(trimmed);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2" noValidate>
      <label
        htmlFor="profile-edit-name"
        className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted"
      >
        Profilname
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="profile-edit-name"
          type="text"
          value={draftName}
          onChange={(event) => {
            setDraftName(event.target.value);
            if (error) {
              setError(null);
            }
            if (savedNotice) {
              setSavedNotice(false);
            }
          }}
          className="min-h-12 min-w-0 flex-1 rounded-xl border border-hairline bg-paper px-4 py-2.5 text-base text-ink focus:border-bronze focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-bronze"
        />
        <button
          type="submit"
          className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-xl border border-hairline bg-stone-subtle px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-hairline/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
        >
          Speichern
        </button>
      </div>
      {error ? (
        <p role="alert" className="text-sm text-[#8c2d23]">
          {error}
        </p>
      ) : null}
      {savedNotice ? (
        <p role="status" className="text-sm text-bronze">
          Name gespeichert.
        </p>
      ) : null}
    </form>
  );
}

type BackupFeedback = { kind: 'success' | 'error'; message: string };

export function ProfileView({
  state,
  activeProfile,
  epochs,
  onSwitchProfile,
  onCreateProfile,
  onUpdateProfile,
  onDeleteProfile,
  onImportProfileJson,
  extraSections,
}: ProfileViewProps) {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newNameError, setNewNameError] = useState<string | null>(null);
  const [newIconId, setNewIconId] = useState<ProfileIconId>('landmark');
  const [newInterests, setNewInterests] = useState<EpochId[]>([]);
  const [newDailyGoalXp, setNewDailyGoalXp] = useState<number>(
    DEFAULT_DAILY_GOAL_XP,
  );
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [backupFeedback, setBackupFeedback] = useState<BackupFeedback | null>(
    null,
  );
  const [introVideoOpen, setIntroVideoOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const sortedEpochs = [...epochs].sort((a, b) => a.order - b.order);
  const ActiveIcon = getProfileIcon(activeProfile.iconId);

  const toggleNewInterest = (epochId: EpochId) => {
    setNewInterests((prev) =>
      prev.includes(epochId)
        ? prev.filter((id) => id !== epochId)
        : [...prev, epochId],
    );
  };

  const toggleActiveInterest = (epochId: EpochId) => {
    const nextInterests = activeProfile.interests.includes(epochId)
      ? activeProfile.interests.filter((id) => id !== epochId)
      : [...activeProfile.interests, epochId];
    onUpdateProfile({ interests: nextInterests });
  };

  const handleCreateSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = newName.trim();
    if (trimmed.length === 0) {
      setNewNameError('Bitte gib einen Namen ein.');
      return;
    }
    setNewNameError(null);
    onCreateProfile({
      name: trimmed,
      iconId: newIconId,
      interests: newInterests,
      dailyGoalXp: newDailyGoalXp,
    });
    setNewName('');
    setNewIconId('landmark');
    setNewInterests([]);
    setNewDailyGoalXp(DEFAULT_DAILY_GOAL_XP);
    setIsCreateOpen(false);
  };

  const handleExport = () => {
    const json = exportProfileToJson(activeProfile);
    const filename = buildExportFilename(activeProfile.name);

    if (
      typeof URL === 'undefined' ||
      typeof URL.createObjectURL !== 'function'
    ) {
      setBackupFeedback({
        kind: 'error',
        message: 'Der Datei-Export wird in diesem Browser nicht unterstützt.',
      });
      return;
    }

    try {
      const blob = new Blob([json], {
        type: 'application/json;charset=utf-8',
      });
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = objectUrl;
      anchor.download = filename;
      anchor.style.display = 'none';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      window.setTimeout(() => {
        URL.revokeObjectURL(objectUrl);
      }, 0);
      setBackupFeedback({
        kind: 'success',
        message: `Profil „${activeProfile.name}“ wurde als ${filename} exportiert.`,
      });
    } catch {
      setBackupFeedback({
        kind: 'error',
        message: 'Beim Erstellen der Export-Datei ist ein Fehler aufgetreten.',
      });
    }
  };

  const handleImportFileChange = async (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) {
      return;
    }

    try {
      const rawText = await readFileText(file);
      const result = onImportProfileJson(rawText);
      if (result.ok) {
        setBackupFeedback({
          kind: 'success',
          message: `Profil „${result.profileName}“ wurde importiert und aktiviert.`,
        });
      } else {
        setBackupFeedback({
          kind: 'error',
          message: result.error,
        });
      }
    } catch {
      setBackupFeedback({
        kind: 'error',
        message: 'Die ausgewählte Datei konnte nicht gelesen werden.',
      });
    } finally {
      input.value = '';
    }
  };

  const streakLabel =
    activeProfile.progress.currentStreak === 1 ? 'Tag Serie' : 'Tage Serie';

  return (
    <div className="space-y-6">
      {/* 1. Aktives Profil (Nachtblau-Gold) */}
      <section
        aria-label="Aktives Profil"
        className="overflow-hidden rounded-3xl border border-gold/25 bg-gradient-to-br from-navy-deep via-navy to-navy-soft p-6 text-paper shadow-[0_14px_34px_rgba(14,21,37,0.2)]"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-gold/40 bg-gold/15 text-gold-bright shadow-sm">
            <ActiveIcon
              className="h-6 w-6"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-bright">
              {activeProfile.isGuest ? 'Gastkonto' : 'Lokales Profil'}
            </p>
            <h1 className="mt-1 break-words font-serif text-3xl font-semibold leading-tight tracking-tight text-paper">
              {activeProfile.name}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-paper/80">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles
                  className="h-4 w-4 text-gold-bright"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                <span className="font-semibold text-gold-bright">
                  {activeProfile.progress.totalXp} XP
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Flame
                  className="h-4 w-4 text-gold-bright"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                <span>
                  <span className="font-semibold text-paper">
                    {activeProfile.progress.currentStreak}
                  </span>{' '}
                  {streakLabel}
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
      <div className="space-y-6">
      {/* 2. Profile wechseln, anlegen, entfernen */}
      <section
        aria-labelledby="profiles-section-heading"
        className="space-y-4 border-t border-hairline pt-6"
      >
        <div className="flex items-baseline justify-between gap-3">
          <h2
            id="profiles-section-heading"
            className="font-serif text-xl font-semibold tracking-tight text-ink"
          >
            Profile
          </h2>
          <span className="text-xs text-ink-muted">
            {state.profiles.length}{' '}
            {state.profiles.length === 1 ? 'Profil' : 'Profile'}
          </span>
        </div>

        <ul className="space-y-2.5">
          {state.profiles.map((profile) => {
            const Icon = getProfileIcon(profile.iconId);
            const isActive = profile.id === activeProfile.id;
            const isConfirmingDelete = confirmDeleteId === profile.id;

            return (
              <li
                key={profile.id}
                className="rounded-xl border border-hairline bg-paper p-2"
              >
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onSwitchProfile(profile.id)}
                    className={[
                      'flex min-h-12 min-w-0 flex-1 items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors',
                      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze',
                      isActive ? 'bg-stone-subtle' : 'hover:bg-stone-subtle/60',
                    ].join(' ')}
                  >
                    <span
                      className={[
                        'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border',
                        isActive
                          ? 'border-bronze/40 bg-surface text-bronze'
                          : 'border-hairline bg-surface text-ink-muted',
                      ].join(' ')}
                    >
                      <Icon
                        className="h-4 w-4"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-ink">
                        {profile.name}
                      </span>
                      <span className="block text-xs text-ink-muted">
                        {profile.isGuest ? 'Gastkonto' : 'Lokales Profil'} ·{' '}
                        {profile.progress.totalXp} XP
                      </span>
                    </span>
                    {isActive ? (
                      <span className="shrink-0 rounded-full border border-bronze/30 bg-surface px-2.5 py-0.5 text-[11px] font-medium text-bronze">
                        Aktiv
                      </span>
                    ) : null}
                  </button>

                  <button
                    type="button"
                    aria-label={`Profil ${profile.name} entfernen`}
                    onClick={() =>
                      setConfirmDeleteId(isConfirmingDelete ? null : profile.id)
                    }
                    className="flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-stone-subtle hover:text-[#8c2d23] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {isConfirmingDelete ? (
                  <div className="mt-2 space-y-2.5 rounded-lg border border-hairline bg-surface p-3">
                    <p className="text-sm text-ink">
                      {state.profiles.length === 1
                        ? 'Letztes Profil entfernen? Danach wird automatisch ein neues Gastkonto angelegt.'
                        : `Profil „${profile.name}“ wirklich entfernen?`}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setConfirmDeleteId(null);
                          onDeleteProfile(profile.id);
                        }}
                        className="inline-flex min-h-12 flex-1 items-center justify-center rounded-lg border border-[#8c2d23]/30 bg-[#fdf3f2] px-4 py-2 text-sm font-medium text-[#8c2d23] transition-colors hover:bg-[#fae4e1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                      >
                        Entfernen
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="inline-flex min-h-12 flex-1 items-center justify-center rounded-lg border border-hairline bg-paper px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-stone-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                      >
                        Abbrechen
                      </button>
                    </div>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          aria-expanded={isCreateOpen}
          onClick={() => {
            setIsCreateOpen((prev) => !prev);
            setNewNameError(null);
          }}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-hairline bg-paper px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-stone-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
        >
          <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
          Neues Profil anlegen
        </button>

        {isCreateOpen ? (
          <form
            onSubmit={handleCreateSubmit}
            className="space-y-5 rounded-xl border border-hairline bg-paper p-4"
            noValidate
          >
            <div className="space-y-1.5">
              <label
                htmlFor="new-profile-name"
                className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted"
              >
                Name *
              </label>
              <input
                id="new-profile-name"
                type="text"
                required
                value={newName}
                onChange={(event) => {
                  setNewName(event.target.value);
                  if (newNameError) {
                    setNewNameError(null);
                  }
                }}
                placeholder="z. B. Lukas"
                autoComplete="off"
                className="min-h-12 w-full rounded-xl border border-hairline bg-surface px-4 py-2.5 text-base text-ink placeholder:text-ink-muted/70 focus:border-bronze focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-bronze"
              />
              {newNameError ? (
                <p role="alert" className="text-sm text-[#8c2d23]">
                  {newNameError}
                </p>
              ) : null}
            </div>

            <fieldset className="space-y-2">
              <legend className="text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                Symbol
              </legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {PROFILE_ICON_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const isSelected = newIconId === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setNewIconId(option.id)}
                      className={[
                        'flex min-h-12 items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs font-medium transition-colors sm:flex-col sm:justify-center sm:gap-1 sm:text-center',
                        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze',
                        isSelected
                          ? 'border-bronze bg-stone-subtle text-ink'
                          : 'border-hairline bg-surface text-ink-muted hover:text-ink',
                      ].join(' ')}
                    >
                      <Icon
                        className={[
                          'h-4 w-4 shrink-0',
                          isSelected ? 'text-bronze' : 'text-ink-muted',
                        ].join(' ')}
                        aria-hidden="true"
                      />
                      <span className="min-w-0 truncate">{option.label}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {sortedEpochs.length > 0 ? (
              <fieldset className="space-y-2">
                <legend className="text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                  Interessen (optional)
                </legend>
                <div className="flex flex-wrap gap-2">
                  {sortedEpochs.map((epoch) => {
                    const isSelected = newInterests.includes(epoch.id);
                    return (
                      <button
                        key={epoch.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => toggleNewInterest(epoch.id)}
                        className={[
                          'inline-flex min-h-12 items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors',
                          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze',
                          isSelected
                            ? 'border-bronze bg-stone-subtle text-ink'
                            : 'border-hairline bg-surface text-ink-muted hover:text-ink',
                        ].join(' ')}
                      >
                        {isSelected ? (
                          <Check
                            className="h-3.5 w-3.5 shrink-0 text-bronze"
                            aria-hidden="true"
                          />
                        ) : null}
                        <span>{epoch.shortName}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ) : null}

            <fieldset className="space-y-2">
              <legend className="text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                Tagesziel
              </legend>
              <div className="grid grid-cols-3 gap-2">
                {DAILY_GOAL_XP_OPTIONS.map((goal) => {
                  const isSelected = newDailyGoalXp === goal.value;
                  return (
                    <button
                      key={goal.value}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setNewDailyGoalXp(goal.value)}
                      className={[
                        'flex min-h-12 flex-col items-center justify-center rounded-lg border px-2 py-2 text-center transition-colors',
                        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze',
                        isSelected
                          ? 'border-bronze bg-stone-subtle text-ink'
                          : 'border-hairline bg-surface text-ink-muted hover:text-ink',
                      ].join(' ')}
                    >
                      <span className="text-sm font-semibold text-ink">
                        {goal.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="submit"
                className="inline-flex min-h-12 flex-1 items-center justify-center rounded-xl bg-ink px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
              >
                Profil anlegen
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsCreateOpen(false);
                  setNewNameError(null);
                }}
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-hairline bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-stone-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
              >
                Abbrechen
              </button>
            </div>
          </form>
        ) : null}
      </section>

      {/* 3. Einstellungen */}
      <section
        aria-labelledby="settings-section-heading"
        className="space-y-6 border-t border-hairline pt-6"
      >
        <h2
          id="settings-section-heading"
          className="font-serif text-xl font-semibold tracking-tight text-ink"
        >
          Einstellungen
        </h2>

        <ProfileNameEditor
          key={`${activeProfile.id}:${activeProfile.name}`}
          initialName={activeProfile.name}
          onSaveName={(name) => onUpdateProfile({ name })}
        />

        <fieldset className="space-y-2.5">
          <legend className="text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
            Symbol
          </legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {PROFILE_ICON_OPTIONS.map((option) => {
              const Icon = option.icon;
              const isSelected = activeProfile.iconId === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onUpdateProfile({ iconId: option.id })}
                  className={[
                    'flex min-h-12 items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors sm:flex-col sm:justify-center sm:gap-1 sm:text-center',
                    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze',
                    isSelected
                      ? 'border-bronze bg-stone-subtle text-ink'
                      : 'border-hairline bg-paper text-ink-muted hover:text-ink',
                  ].join(' ')}
                >
                  <Icon
                    className={[
                      'h-4 w-4 shrink-0',
                      isSelected ? 'text-bronze' : 'text-ink-muted',
                    ].join(' ')}
                    aria-hidden="true"
                  />
                  <span className="min-w-0 truncate">{option.label}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {sortedEpochs.length > 0 ? (
          <fieldset className="space-y-2.5">
            <legend className="text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
              Interessen nach Epoche
            </legend>
            <div className="flex flex-wrap gap-2">
              {sortedEpochs.map((epoch) => {
                const isSelected = activeProfile.interests.includes(epoch.id);
                return (
                  <button
                    key={epoch.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleActiveInterest(epoch.id)}
                    className={[
                      'inline-flex min-h-12 items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors',
                      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze',
                      isSelected
                        ? 'border-bronze bg-stone-subtle text-ink'
                        : 'border-hairline bg-paper text-ink-muted hover:text-ink',
                    ].join(' ')}
                  >
                    {isSelected ? (
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-bronze"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span>{epoch.name}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        ) : null}

        <fieldset className="space-y-2.5">
          <legend className="text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
            Tagesziel
          </legend>
          <div className="grid grid-cols-3 gap-2.5">
            {DAILY_GOAL_XP_OPTIONS.map((goal) => {
              const isSelected =
                activeProfile.preferences.dailyGoalXp === goal.value;
              return (
                <button
                  key={goal.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() =>
                    onUpdateProfile({
                      preferences: { dailyGoalXp: goal.value },
                    })
                  }
                  className={[
                    'flex min-h-14 flex-col items-center justify-center rounded-xl border px-2 py-2.5 text-center transition-colors',
                    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze',
                    isSelected
                      ? 'border-bronze bg-stone-subtle text-ink'
                      : 'border-hairline bg-paper text-ink-muted hover:text-ink',
                  ].join(' ')}
                >
                  <span className="text-sm font-semibold text-ink">
                    {goal.label}
                  </span>
                  <span className="text-[11px] text-ink-muted">
                    {goal.description}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="border-t border-hairline pt-4">
          <button
            type="button"
            role="switch"
            aria-checked={activeProfile.preferences.hapticsEnabled}
            onClick={() =>
              onUpdateProfile({
                preferences: {
                  hapticsEnabled: !activeProfile.preferences.hapticsEnabled,
                },
              })
            }
            className="flex min-h-12 w-full items-center justify-between gap-4 rounded-xl px-1 py-1 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
          >
            <span className="min-w-0">
              <span className="block text-sm font-medium text-ink">Haptik</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-ink-muted">
                Dezente Vibration und feine Hinweistöne bei Antworten auf unterstützten Geräten.
              </span>
            </span>
            <span
              aria-hidden="true"
              className={[
                'relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors',
                activeProfile.preferences.hapticsEnabled
                  ? 'border-bronze bg-bronze'
                  : 'border-hairline bg-stone-subtle',
              ].join(' ')}
            >
              <span
                className={[
                  'inline-block h-5 w-5 rounded-full bg-surface shadow-xs transition-transform',
                  activeProfile.preferences.hapticsEnabled
                    ? 'translate-x-6'
                    : 'translate-x-1',
                ].join(' ')}
              />
            </span>
          </button>
        </div>
      </section>

      {/* 4. Datensicherung */}
      </div>
      <div className="space-y-6">
      <section
        aria-labelledby="backup-section-heading"
        className="space-y-4 border-t border-hairline pt-6"
      >
        <h2
          id="backup-section-heading"
          className="font-serif text-xl font-semibold tracking-tight text-ink"
        >
          Datensicherung
        </h2>

        <div className="flex items-start gap-3 rounded-xl border border-hairline bg-paper p-3.5">
          <ShieldCheck
            className="mt-0.5 h-5 w-5 shrink-0 text-bronze"
            strokeWidth={1.7}
            aria-hidden="true"
          />
          <p className="text-xs leading-relaxed text-ink-muted">
            OpenRouter- und Gemini-API-Keys werden{' '}
            <span className="font-medium text-ink">niemals exportiert</span>{' '}
            und bleiben beim Import unverändert auf diesem Gerät gespeichert.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-hairline bg-stone-subtle px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-hairline/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            Als JSON exportieren
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-hairline bg-paper px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-stone-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
          >
            <Upload className="h-4 w-4 shrink-0" aria-hidden="true" />
            JSON importieren
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            aria-label="Profil-JSON importieren"
            onChange={(event) => {
              void handleImportFileChange(event);
            }}
            className="sr-only"
          />
        </div>

        {backupFeedback ? (
          <p
            role={backupFeedback.kind === 'error' ? 'alert' : 'status'}
            className={[
              'rounded-xl border px-3.5 py-2.5 text-sm',
              backupFeedback.kind === 'error'
                ? 'border-[#8c2d23]/25 bg-[#fdf3f2] text-[#8c2d23]'
                : 'border-bronze/25 bg-stone-subtle text-ink',
            ].join(' ')}
          >
            {backupFeedback.message}
          </p>
        ) : null}
      </section>

      {/* 5. Erweiterungs-Slot (Phase 2: KI-Einstellungen) */}
      {extraSections}

      {/* 6. Über Chronos & Medienhinweise */}
      <section
        aria-labelledby="about-chronos-heading"
        className="space-y-3 border-t border-hairline pt-6"
      >
        <h2
          id="about-chronos-heading"
          className="font-serif text-xl font-semibold tracking-tight text-ink"
        >
          Über Chronos
        </h2>
        <p className="text-xs leading-relaxed text-ink-muted">
          Historische Fotos stammen aus gemeinfreien oder lizenzpflichtigen
          Archiven (siehe Bildnachweise). Dekorative Kapitel-Texturen und
          dunkle Stimmungsbilder sind als{' '}
          <span className="font-medium text-ink">KI-Illustration</span>{' '}
          gekennzeichnet.
        </p>
        <button
          type="button"
          onClick={() => setIntroVideoOpen(true)}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-hairline bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-gold/60 hover:bg-stone-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <Film className="h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
          <span>Chronos kennenlernen (ca. 85 Sek.)</span>
        </button>
      </section>
      </div>
      </div>
      <ChronosIntroVideoModal
        open={introVideoOpen}
        onClose={() => setIntroVideoOpen(false)}
      />
    </div>
  );
}
