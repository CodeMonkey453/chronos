import { Square, Volume2 } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { LanguagePhrase } from '../../types/index.ts';
import { createWebSpeechController } from '../audio/index.ts';

export interface LanguagePhraseListProps {
  phrases: readonly LanguagePhrase[];
}

/**
 * Kompakte Karten für kurze italienische Begriffe mit Artikel,
 * deutscher Aussprachehilfe, Herkunft und kostenloser Web-Speech-Ausgabe (`it-IT`).
 */
export function LanguagePhraseList({ phrases }: LanguagePhraseListProps) {
  const controller = useMemo(() => createWebSpeechController(), []);
  const speechSupported = controller.isSupported();
  const [activePhraseId, setActivePhraseId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const activeIdRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      controller.stop();
    };
  }, [controller]);

  const handleToggle = (phrase: LanguagePhrase) => {
    const speakText = phrase.article
      ? `${phrase.article} ${phrase.term}`.replace("l' ", "l'")
      : phrase.term;

    if (activeIdRef.current === phrase.id) {
      activeIdRef.current = null;
      setActivePhraseId(null);
      controller.stop();
      return;
    }

    setNotice(null);
    if (!speechSupported) {
      setNotice(
        'Vorlesen wird von diesem Browser nicht unterstützt — nutze die Aussprachehilfe in Klammern.',
      );
      return;
    }

    activeIdRef.current = phrase.id;
    setActivePhraseId(phrase.id);
    void controller.start(
      speakText,
      0.95,
      {
        onVoiceUnavailable: () => {
          setNotice(
            'Auf diesem Gerät ist keine italienische Stimme (it-IT) installiert. Es wird die Standardsprache oder die Aussprachehilfe empfohlen.',
          );
        },
        onEnd: () => {
          if (activeIdRef.current === phrase.id) {
            activeIdRef.current = null;
            setActivePhraseId(null);
          }
        },
        onError: (msg) => {
          if (activeIdRef.current === phrase.id) {
            activeIdRef.current = null;
            setActivePhraseId(null);
          }
          setNotice(msg);
        },
      },
      { lang: phrase.lang },
    );
  };

  return (
    <div className="space-y-3" aria-label="Italienische Sprach-Häppchen">
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {phrases.map((phrase) => {
          const isSpeaking = activePhraseId === phrase.id;
          const displayTerm = phrase.article
            ? phrase.article.endsWith("'")
              ? `${phrase.article}${phrase.term}`
              : `${phrase.article} ${phrase.term}`
            : phrase.term;

          return (
            <li
              key={phrase.id}
              className="flex h-full min-w-0 flex-col gap-2.5 rounded-2xl border p-4"
              style={{
                backgroundColor: 'var(--lesson-surface, #ffffff)',
                borderColor: 'var(--lesson-border, #e2ddd2)',
                color: 'var(--lesson-ink, #151821)',
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 space-y-1">
                  <p className="break-words font-serif text-xl font-semibold leading-snug">
                    {displayTerm}
                  </p>
                  <p
                    className="inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--lesson-surface-muted, #efece5)',
                      color: 'var(--lesson-ink-muted, #4a5162)',
                    }}
                  >
                    ≈ {phrase.pronunciation}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggle(phrase)}
                  aria-label={
                    isSpeaking
                      ? `${displayTerm} stoppen`
                      : `${displayTerm} auf Italienisch anhören`
                  }
                  className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  style={{
                    backgroundColor: isSpeaking
                      ? 'var(--lesson-accent, #7a5418)'
                      : 'var(--lesson-surface-muted, #efece5)',
                    borderColor: 'var(--lesson-accent, #7a5418)',
                    color: isSpeaking
                      ? 'var(--lesson-accent-ink, #ffffff)'
                      : 'var(--lesson-ink, #151821)',
                  }}
                >
                  {isSpeaking ? (
                    <Square className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>{isSpeaking ? 'Stopp' : 'IT'}</span>
                </button>
              </div>

              <p className="text-sm font-semibold leading-snug">
                {phrase.meaning}
              </p>

              <p
                className="mt-auto text-xs leading-relaxed"
                style={{ color: 'var(--lesson-ink-muted, #4a5162)' }}
              >
                {phrase.etymology}
              </p>

              {phrase.example ? (
                <p
                  className="border-t pt-2 text-xs italic leading-relaxed"
                  style={{
                    borderColor: 'var(--lesson-border, #e2ddd2)',
                    color: 'var(--lesson-ink-muted, #4a5162)',
                  }}
                >
                  „{phrase.example}“
                </p>
              ) : null}
            </li>
          );
        })}
      </ul>

      {notice ? (
        <p
          role="status"
          className="rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed"
          style={{
            backgroundColor: 'var(--lesson-surface-muted, #efece5)',
            borderColor: 'var(--lesson-border, #e2ddd2)',
            color: 'var(--lesson-ink, #151821)',
          }}
        >
          {notice}
        </p>
      ) : null}
    </div>
  );
}
