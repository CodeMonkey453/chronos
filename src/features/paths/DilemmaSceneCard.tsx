import { ArrowRight, Compass } from 'lucide-react';
import { useState } from 'react';
import type { PathDilemmaScene } from '../../types/index.ts';
import { SourceList, UncertaintyNote } from '../lesson/editorialMeta.tsx';
import { LESSON_VARS } from '../lesson/themeTokens.ts';

export interface DilemmaSceneCardProps {
  scene: PathDilemmaScene;
  onContinue: (chosenOptionId: string) => void;
}

/**
 * Ruhige, erwachsene Entscheidungsszene („Was hättest du getan?“).
 * Bewertet bewusst NICHT als „Richtig/Falsch“, sondern ordnet jede gewählte
 * Perspektive historisch und quellenbelegt ein.
 */
export function DilemmaSceneCard({
  scene,
  onContinue,
}: DilemmaSceneCardProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedOption =
    selectedId !== null
      ? (scene.options.find((opt) => opt.id === selectedId) ?? null)
      : null;

  return (
    <article
      aria-label={`Entscheidungsszene: ${scene.title}`}
      className="space-y-6"
    >
      <header className="space-y-2.5">
        <p
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]"
          style={{ color: LESSON_VARS.accent }}
        >
          <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Was hättest du getan?</span>
        </p>
        <p
          className="text-xs font-semibold tracking-[0.04em]"
          style={{ color: LESSON_VARS.inkMuted }}
        >
          {scene.roleLabel}
        </p>
        <h2 className="font-serif text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
          {scene.title}
        </h2>
        <p className="text-[15px] leading-relaxed sm:text-base">
          {scene.situation}
        </p>
      </header>

      <div className="space-y-3" role="group" aria-label="Handlungsoptionen">
        {scene.options.map((option) => {
          const isSelected = selectedId === option.id;
          return (
            <button
              key={option.id}
              type="button"
              disabled={selectedOption !== null}
              aria-pressed={isSelected}
              onClick={() => setSelectedId(option.id)}
              className="w-full min-h-12 rounded-2xl border px-4 py-3.5 text-left text-[15px] leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: isSelected
                  ? LESSON_VARS.accentSoft
                  : LESSON_VARS.surface,
                borderColor: isSelected
                  ? LESSON_VARS.accent
                  : LESSON_VARS.border,
                color: LESSON_VARS.ink,
                outlineColor: LESSON_VARS.accent,
                opacity: selectedOption !== null && !isSelected ? 0.65 : 1,
              }}
            >
              <span className="font-medium">{option.label}</span>
            </button>
          );
        })}
      </div>

      {selectedOption ? (
        <div
          className="space-y-4 rounded-2xl border p-5"
          style={{
            backgroundColor: LESSON_VARS.surface,
            borderColor: LESSON_VARS.border,
          }}
        >
          <div className="space-y-1.5">
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: LESSON_VARS.accent }}
            >
              Historische Einordnung (keine Falsch-Wertung)
            </p>
            <p className="text-[15px] font-semibold leading-snug">
              {selectedOption.perspective}
            </p>
            <p
              className="text-sm leading-relaxed"
              style={{ color: LESSON_VARS.inkMuted }}
            >
              {selectedOption.historicalOutcome}
            </p>
          </div>

          <div
            className="border-t pt-3 text-sm leading-relaxed"
            style={{ borderColor: LESSON_VARS.border }}
          >
            <span className="font-semibold">Wie es tatsächlich weiterging: </span>
            <span>{scene.historicalContext}</span>
          </div>

          {scene.uncertainty ? (
            <UncertaintyNote uncertainty={scene.uncertainty} />
          ) : null}

          <SourceList sources={scene.sources} title="Quellen zur Einordnung" />

          <button
            type="button"
            onClick={() => onContinue(selectedOption.id)}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-95"
            style={{
              backgroundColor: LESSON_VARS.accent,
              color: LESSON_VARS.accentInk,
            }}
          >
            <span>Weiter</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </article>
  );
}
