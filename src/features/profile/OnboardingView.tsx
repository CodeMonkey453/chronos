import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Film } from 'lucide-react';
import { ChronosIntroVideoModal } from '../../components/ChronosIntroVideoModal.tsx';
import type { Epoch, EpochId, ProfileIconId } from '../../types/index.ts';
import { resolveAssetUrl } from '../../utils/assetUrl.ts';
import { PROFILE_ICON_OPTIONS } from './profileIcons.ts';
import {
  DAILY_GOAL_XP_OPTIONS,
  DEFAULT_DAILY_GOAL_XP,
} from './profileService.ts';

export interface OnboardingViewProps {
  epochs: readonly Epoch[];
  onCompletePersonal: (input: {
    name: string;
    iconId: ProfileIconId;
    interests: EpochId[];
    dailyGoalXp: number;
  }) => void;
  onContinueAsGuest: () => void;
}

type OnboardingStep = 'welcome' | 'personal';

export function OnboardingView({
  epochs,
  onCompletePersonal,
  onContinueAsGuest,
}: OnboardingViewProps) {
  const [step, setStep] = useState<OnboardingStep>('welcome');
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState<string | null>(null);
  const [iconId, setIconId] = useState<ProfileIconId>('compass');
  const [interests, setInterests] = useState<EpochId[]>([]);
  const [dailyGoalXp, setDailyGoalXp] = useState<number>(DEFAULT_DAILY_GOAL_XP);
  const [introVideoOpen, setIntroVideoOpen] = useState(false);

  const sortedEpochs = [...epochs].sort((a, b) => a.order - b.order);
  const iconUrl = resolveAssetUrl('icons/icon-192.png');

  const toggleInterest = (epochId: EpochId) => {
    setInterests((prev) =>
      prev.includes(epochId)
        ? prev.filter((id) => id !== epochId)
        : [...prev, epochId],
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length === 0) {
      setNameError('Bitte gib einen Namen für dein Profil ein.');
      return;
    }
    setNameError(null);
    onCompletePersonal({
      name: trimmed,
      iconId,
      interests,
      dailyGoalXp,
    });
  };

  return (
    <div className="min-h-dvh w-full overflow-x-clip bg-paper text-ink">
      <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-5 py-5 sm:py-8">
        <header className="flex items-center justify-between border-b border-hairline pb-4">
          <div className="flex items-center gap-3">
            <img
              src={iconUrl}
              alt="Chronos Icon"
              className="h-9 w-9 shrink-0 rounded-xl border border-gold/40 shadow-sm"
            />
            <span className="font-serif text-xl font-semibold tracking-tight text-ink">
              Chronos
            </span>
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
            Einführung
          </span>
        </header>

        {step === 'welcome' ? (
          <motion.main
            key="welcome"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="flex flex-1 flex-col justify-between py-5 sm:py-8"
          >
            <div className="space-y-6">
              <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-navy-deep p-6 text-paper shadow-[0_16px_38px_rgba(14,21,37,0.22)] md:p-8">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                  <img
                    src={resolveAssetUrl('images/scenes/scene-onboarding.webp')}
                    alt=""
                    className="h-full w-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-navy-deep/90 via-navy/75 to-navy-soft/80" />
                </div>
                <div className="relative z-10">
                <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                  <img
                    src={iconUrl}
                    alt=""
                    aria-hidden="true"
                    className="h-20 w-20 shrink-0 rounded-2xl border border-gold/45 shadow-[0_8px_22px_rgba(0,0,0,0.4)]"
                  />
                  <div className="space-y-2.5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-bright">
                      Lokal &amp; ohne Konto
                    </p>
                    <h1 className="font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-paper md:text-4xl">
                      Geschichte verstehen, Schritt für Schritt.
                    </h1>
                  </div>
                </div>
                <p className="mt-5 max-w-prose text-sm leading-relaxed text-paper/85 md:text-base">
                  Chronos begleitet dich in ruhigen Lektionen von der Ur- und
                  Frühgeschichte bis ins 20. Jahrhundert. Dein Fortschritt
                  bleibt vollständig auf diesem Gerät.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setIntroVideoOpen(true)}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-gold/45 bg-navy-deep/75 px-4 text-xs font-semibold text-gold-bright backdrop-blur-xs transition-colors hover:bg-navy-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <Film className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Chronos kennenlernen (ca. 85 Sek.)</span>
                  </button>
                  <span className="rounded-full border border-white/15 bg-navy-deep/70 px-2.5 py-0.5 text-[10.5px] font-medium text-paper/75">
                    KI-Illustration
                  </span>
                </div>
                </div>
              </div>

              <dl className="divide-y divide-hairline border-t border-b border-hairline">
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="text-sm font-semibold text-ink">
                    Ohne Passwort
                  </dt>
                  <dd className="text-right text-sm text-ink-muted">
                    Kein Konto, keine Anmeldung
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="text-sm font-semibold text-ink">
                    Lokaler Speicher
                  </dt>
                  <dd className="text-right text-sm text-ink-muted">
                    Profile jederzeit als JSON sicherbar
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="text-sm font-semibold text-ink">
                    Mehrere Profile
                  </dt>
                  <dd className="text-right text-sm text-ink-muted">
                    Lernen auf demselben Gerät trennen
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() => setStep('personal')}
                className="flex min-h-12 w-full items-center justify-center rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-gold-bright shadow-[0_8px_20px_rgba(14,21,37,0.2)] transition-colors hover:bg-navy-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Persönliches Profil anlegen
              </button>
              <button
                type="button"
                onClick={onContinueAsGuest}
                className="flex min-h-12 w-full items-center justify-center rounded-xl border border-hairline bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-gold/50 hover:bg-stone-subtle/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Als Gast starten
              </button>
            </div>
          </motion.main>
        ) : (
          <motion.main
            key="personal"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="flex flex-1 flex-col py-6"
          >
            <div className="mb-6">
              <button
                type="button"
                onClick={() => setStep('welcome')}
                className="-ml-2 inline-flex min-h-12 items-center gap-2 rounded-lg px-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                Zurück
              </button>
              <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink">
                Persönliches Profil
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Wähle einen Namen, ein Symbol und dein gewünschtes Tagesziel.
                Alle Angaben kannst du später ändern.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8" noValidate>
              {/* Name */}
              <div className="space-y-2">
                <label
                  htmlFor="onboarding-profile-name"
                  className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted"
                >
                  Name *
                </label>
                <input
                  id="onboarding-profile-name"
                  type="text"
                  required
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    if (nameError) {
                      setNameError(null);
                    }
                  }}
                  placeholder="z. B. Clara"
                  autoComplete="off"
                  className="min-h-12 w-full rounded-xl border border-hairline bg-surface px-4 py-3 text-base text-ink placeholder:text-ink-muted/70 focus:border-bronze focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-bronze"
                />
                {nameError ? (
                  <p role="alert" className="text-sm text-[#8c2d23]">
                    {nameError}
                  </p>
                ) : null}
              </div>

              {/* Icon-Auswahl */}
              <fieldset className="space-y-3">
                <legend className="text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                  Symbol
                </legend>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {PROFILE_ICON_OPTIONS.map((option) => {
                    const Icon = option.icon;
                    const isSelected = iconId === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setIconId(option.id)}
                        className={[
                          'flex min-h-12 items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-sm font-medium transition-colors sm:flex-col sm:justify-center sm:gap-1.5 sm:text-center',
                          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze',
                          isSelected
                            ? 'border-bronze bg-stone-subtle text-ink'
                            : 'border-hairline bg-surface text-ink-muted hover:border-ink/30 hover:text-ink',
                        ].join(' ')}
                      >
                        <Icon
                          className={[
                            'h-5 w-5 shrink-0',
                            isSelected ? 'text-bronze' : 'text-ink-muted',
                          ].join(' ')}
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />
                        <span className="min-w-0 truncate">{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Epochen-Interessen */}
              {sortedEpochs.length > 0 ? (
                <fieldset className="space-y-3">
                  <legend className="text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                    Interessen (optional)
                  </legend>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {sortedEpochs.map((epoch) => {
                      const isSelected = interests.includes(epoch.id);
                      return (
                        <button
                          key={epoch.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => toggleInterest(epoch.id)}
                          className={[
                            'flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left transition-colors',
                            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze',
                            isSelected
                              ? 'border-bronze bg-stone-subtle text-ink'
                              : 'border-hairline bg-surface text-ink hover:border-ink/30',
                          ].join(' ')}
                        >
                          <span className="min-w-0">
                            <span className="block text-sm font-medium leading-tight">
                              {epoch.name}
                            </span>
                            <span className="mt-0.5 block text-xs text-ink-muted">
                              {epoch.periodLabel}
                            </span>
                          </span>
                          <span
                            aria-hidden="true"
                            className={[
                              'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border',
                              isSelected
                                ? 'border-bronze bg-bronze text-paper'
                                : 'border-hairline bg-paper',
                            ].join(' ')}
                          >
                            {isSelected ? (
                              <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
                            ) : null}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ) : null}

              {/* Tagesziel */}
              <fieldset className="space-y-3">
                <legend className="text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                  Tagesziel
                </legend>
                <div className="grid grid-cols-3 gap-2.5">
                  {DAILY_GOAL_XP_OPTIONS.map((goal) => {
                    const isSelected = dailyGoalXp === goal.value;
                    return (
                      <button
                        key={goal.value}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setDailyGoalXp(goal.value)}
                        className={[
                          'flex min-h-14 flex-col items-center justify-center rounded-xl border px-2 py-2.5 text-center transition-colors',
                          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze',
                          isSelected
                            ? 'border-bronze bg-stone-subtle text-ink'
                            : 'border-hairline bg-surface text-ink-muted hover:border-ink/30 hover:text-ink',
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

              <div className="space-y-3 pt-2">
                <button
                  type="submit"
                  className="flex min-h-12 w-full items-center justify-center rounded-xl bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                >
                  Profil erstellen &amp; starten
                </button>
                <button
                  type="button"
                  onClick={onContinueAsGuest}
                  className="flex min-h-12 w-full items-center justify-center rounded-xl border border-transparent px-5 py-3 text-sm font-medium text-ink-muted transition-colors hover:bg-stone-subtle hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                >
                  Stattdessen als Gast starten
                </button>
              </div>
            </form>
          </motion.main>
        )}
      </div>
      <ChronosIntroVideoModal
        open={introVideoOpen}
        onClose={() => setIntroVideoOpen(false)}
      />
    </div>
  );
}
