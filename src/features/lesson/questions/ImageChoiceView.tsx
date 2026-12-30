import { Check, ExternalLink, X, ZoomIn } from 'lucide-react';
import { useCallback, useMemo, useState } from 'react';
import type {
  ImageChoiceQuestion,
  QuestionRendererProps,
} from '../../../types/index.ts';
import { resolveAssetUrl } from '../../../utils/assetUrl.ts';
import { useCloseWatcher } from '../../../utils/useCloseWatcher.ts';
import { getShuffledChoiceOptions } from '../deterministicOrder.ts';
import { triggerHaptic } from '../haptics.ts';
import { FEEDBACK_COLORS, LESSON_VARS } from '../themeTokens.ts';

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

function ImageChoiceViewInner({
  question,
  disabled = false,
  hapticsEnabled = true,
  onAnswer,
}: QuestionRendererProps<ImageChoiceQuestion>) {
  const orderedOptions = useMemo(
    () => getShuffledChoiceOptions(question.options, question.id),
    [question.id, question.options],
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  const closeZoom = useCallback(() => {
    setIsZoomOpen(false);
  }, []);

  useCloseWatcher(isZoomOpen, closeZoom);

  const isLocked = disabled || submittedId !== null;
  const resolvedSrc = resolveAssetUrl(question.imageSrc);

  const handleSelect = (optionId: string) => {
    if (isLocked) {
      return;
    }
    triggerHaptic('tap', hapticsEnabled);
    setSelectedId(optionId);
  };

  const handleSubmit = () => {
    if (isLocked || selectedId === null) {
      return;
    }
    const chosenOption = question.options.find((opt) => opt.id === selectedId);
    const isCorrect = selectedId === question.correctOptionId;
    setSubmittedId(selectedId);
    onAnswer({
      questionId: question.id,
      isCorrect,
      scoreRatio: isCorrect ? 1 : 0,
      earnedXp: isCorrect ? question.xpReward : 0,
      userSummary: chosenOption?.text,
    });
  };

  return (
    <div className="space-y-4">
      <figure className="space-y-2">
        <button
          type="button"
          onClick={() => setIsZoomOpen(true)}
          aria-label="Bild vergrößern"
          className="group relative block w-full overflow-hidden rounded-2xl border bg-[#0E1525] p-2 text-left transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          style={{ borderColor: LESSON_VARS.border }}
        >
          <img
            src={resolvedSrc}
            alt={question.imageAlt}
            className="mx-auto max-h-48 w-full rounded-xl object-contain sm:max-h-56 md:max-h-52 lg:max-h-60"
          />
          <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0E1525]/85 px-3 py-1 text-[11px] font-semibold text-[#F6F2EA] backdrop-blur-xs">
            <ZoomIn className="h-3.5 w-3.5 text-[#E0BE6F]" aria-hidden="true" />
            <span>Vergrößern</span>
          </span>
        </button>

        <figcaption
          className="space-y-0.5 px-1 text-xs leading-relaxed"
          style={{ color: LESSON_VARS.inkMuted }}
        >
          {question.imageCaption ? (
            <p className="font-medium" style={{ color: LESSON_VARS.ink }}>
              {question.imageCaption}
            </p>
          ) : null}
          <p>
            Bild: {question.imageAttribution.credit} ·{' '}
            {question.imageAttribution.license}
          </p>
        </figcaption>
      </figure>

      <div
        className="grid grid-cols-1 gap-2.5 md:grid-cols-2"
        role="radiogroup"
        aria-label="Antwortmöglichkeiten"
      >
        {orderedOptions.map((option, index) => {
          const isSelected = selectedId === option.id;
          const isCorrectOption = option.id === question.correctOptionId;
          const showAsCorrect = submittedId !== null && isCorrectOption;
          const showAsWrong =
            submittedId !== null && submittedId === option.id && !isCorrectOption;

          let backgroundColor: string = LESSON_VARS.surface;
          let borderColor: string = LESSON_VARS.border;
          let textColor: string = LESSON_VARS.ink;
          let badgeBg: string = LESSON_VARS.surfaceMuted;
          let badgeInk: string = LESSON_VARS.inkMuted;

          if (showAsCorrect) {
            backgroundColor = FEEDBACK_COLORS.correct.bg;
            borderColor = FEEDBACK_COLORS.correct.border;
            textColor = FEEDBACK_COLORS.correct.ink;
            badgeBg = FEEDBACK_COLORS.correct.ink;
            badgeInk = '#ffffff';
          } else if (showAsWrong) {
            backgroundColor = FEEDBACK_COLORS.wrong.bg;
            borderColor = FEEDBACK_COLORS.wrong.border;
            textColor = FEEDBACK_COLORS.wrong.ink;
            badgeBg = FEEDBACK_COLORS.wrong.ink;
            badgeInk = '#ffffff';
          } else if (isSelected) {
            backgroundColor = LESSON_VARS.accentSoft;
            borderColor = LESSON_VARS.accent;
            badgeBg = LESSON_VARS.accent;
            badgeInk = LESSON_VARS.accentInk;
          }

          const letter = OPTION_LETTERS[index] ?? String(index + 1);

          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={isLocked}
              onClick={() => handleSelect(option.id)}
              className="flex min-h-12 w-full items-center gap-3.5 rounded-xl border px-4 py-3 text-left transition-colors disabled:cursor-default"
              style={{
                backgroundColor,
                borderColor,
                color: textColor,
              }}
            >
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
                style={{
                  backgroundColor: badgeBg,
                  color: badgeInk,
                }}
                aria-hidden="true"
              >
                {showAsCorrect ? (
                  <Check className="h-4 w-4" />
                ) : showAsWrong ? (
                  <X className="h-4 w-4" />
                ) : (
                  letter
                )}
              </span>
              <span className="min-w-0 flex-1 text-[15px] leading-snug">
                {option.text}
              </span>
            </button>
          );
        })}
      </div>

      {submittedId === null ? (
        <button
          type="button"
          onClick={handleSubmit}
          disabled={disabled || selectedId === null}
          className="min-h-12 w-full rounded-xl px-5 py-3 text-sm font-semibold transition-opacity disabled:cursor-not-allowed disabled:opacity-45"
          style={{
            backgroundColor: LESSON_VARS.accent,
            color: LESSON_VARS.accentInk,
          }}
        >
          Prüfen
        </button>
      ) : null}

      {isZoomOpen ? (
        <div
          data-testid="image-lightbox-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeZoom();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1525]/92 p-4 backdrop-blur-xs"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Bildansicht"
            className="flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#C8A24A]/35 bg-[#0F172A] text-[#F6F2EA] shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
          >
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
              <p className="min-w-0 truncate text-sm font-semibold text-[#F6F2EA]">
                {question.imageCaption ?? question.imageAlt}
              </p>
              <button
                type="button"
                onClick={closeZoom}
                aria-label="Bildansicht schließen"
                className="flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-[#F6F2EA] transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0BE6F]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-auto p-4">
              <img
                src={resolvedSrc}
                alt={question.imageAlt}
                className="mx-auto max-h-[68dvh] w-full object-contain"
              />
            </div>

            <div
              className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-xs text-[#F6F2EA]/80"
              style={{
                paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))',
              }}
            >
              <p className="min-w-0">
                {question.imageAttribution.credit} ·{' '}
                {question.imageAttribution.license}
              </p>
              <a
                href={question.imageAttribution.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-1.5 font-medium text-[#E0BE6F] underline underline-offset-4 hover:text-[#F6F2EA]"
              >
                <span>Quelle öffnen</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function ImageChoiceView(
  props: QuestionRendererProps<ImageChoiceQuestion>,
) {
  return <ImageChoiceViewInner key={props.question.id} {...props} />;
}
