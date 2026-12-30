import {
  AlertTriangle,
  BookOpen,
  ChevronDown,
  History,
  Loader2,
  RotateCcw,
  Send,
  Settings,
  Sparkles,
} from 'lucide-react';
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import type { AiProvider, AiSettings, Epoch, Lesson } from '../../types/index.ts';
import { createId } from '../../utils/id.ts';
import { resolveAssetUrl } from '../../utils/assetUrl.ts';
import {
  AiClientError,
  getResolvedAutoModel,
  isAutoModelId,
  sendAiChatRequest,
} from './aiClient.ts';
import {
  buildSuggestedPrompts,
  EYEWITNESS_BANNER_TEXT,
} from './prompts.ts';
import type { AiChatContext, AiChatMessage, AiChatMode } from './types.ts';

export interface AiHubViewProps {
  lessons: readonly Lesson[];
  epochs: readonly Epoch[];
  aiSettings: AiSettings;
  onOpenSettings: () => void;
  onChangeProvider?: (provider: AiProvider) => void;
  fetchImpl?: typeof fetch;
}

const GENERAL_TOPIC_ID = '__allgemein__';

function buildGeneralContext(
  epochs: readonly Epoch[],
  lessons: readonly Lesson[],
): AiChatContext {
  const sortedEpochs = [...epochs].sort(
    (a, b) => a.order - b.order || a.id.localeCompare(b.id),
  );
  const overviewLines = sortedEpochs.map((epoch) => {
    const lessonTitles = lessons
      .filter((lesson) => lesson.epochId === epoch.id)
      .map((lesson) => lesson.title);
    const suffix =
      lessonTitles.length > 0 ? ` Lektionen: ${lessonTitles.join(', ')}.` : '';
    return `- ${epoch.name} (${epoch.periodLabel}): ${epoch.summary}${suffix}`;
  });

  return {
    isGeneralOverview: true,
    lessonTitle: 'Weltgeschichte im Überblick',
    periodLabel: 'Ur- und Frühgeschichte bis 20. Jahrhundert',
    cardBody:
      overviewLines.length > 0 ? overviewLines.join('\n') : undefined,
    explanation:
      'Allgemeiner Überblick über die Weltgeschichte entlang der sechs Chronos-Epochen (Ur- und Frühgeschichte bis 20. Jahrhundert).',
  };
}

function buildContextFromLesson(lesson: Lesson): AiChatContext {
  const sourcesSummary =
    lesson.sources.length > 0
      ? lesson.sources
          .map((source) =>
            [source.author, source.title, source.passage]
              .filter(Boolean)
              .join(', '),
          )
          .join('; ')
      : undefined;

  const cardBodyLines = lesson.briefingCards
    .map((card) => `${card.title}: ${card.body}`)
    .filter((line) => line.trim().length > 0);

  const uncertaintyNotes = lesson.briefingCards
    .map((card) => card.uncertainty?.summary)
    .filter((summary): summary is string => Boolean(summary));

  return {
    lessonTitle: lesson.title,
    periodLabel: lesson.periodLabel,
    historicalFigure: lesson.historicalFigure,
    cardTitle: lesson.subtitle,
    cardBody:
      cardBodyLines.length > 0 ? cardBodyLines.join('\n\n') : undefined,
    explanation: lesson.briefingCards
      .map((card) => card.keyTakeaway)
      .filter(Boolean)
      .join(' '),
    uncertaintySummary:
      uncertaintyNotes.length > 0 ? uncertaintyNotes.join(' ') : undefined,
    sourcesSummary,
  };
}

function getActiveProviderSummary(
  settings: AiSettings,
  resolvedAutoModel: string | null,
): {
  providerLabel: string;
  modelId: string;
  hasKey: boolean;
} {
  if (settings.activeProvider === 'openrouter') {
    const model = settings.openrouter.modelId.trim();
    return {
      providerLabel: 'OpenRouter',
      modelId: isAutoModelId(model)
        ? resolvedAutoModel
          ? `Automatisch (${resolvedAutoModel})`
          : 'Automatisch'
        : model,
      hasKey: settings.openrouter.apiKey.trim().length > 0,
    };
  }
  const model = settings.gemini.modelId.trim();
  return {
    providerLabel: 'Google Gemini',
    modelId: isAutoModelId(model)
      ? resolvedAutoModel
        ? `Automatisch (${resolvedAutoModel})`
        : 'Automatisch'
      : model,
    hasKey: settings.gemini.apiKey.trim().length > 0,
  };
}

/**
 * Offene redaktionelle KI-Seite (/ki) ohne Box-in-Box-Optik:
 * Dunkle Kopfleiste, schlichte linke Kontrollschiene und luftiger Lesesaal-Chat.
 */
export function AiHubView({
  lessons,
  epochs,
  aiSettings,
  onOpenSettings,
  onChangeProvider,
  fetchImpl,
}: AiHubViewProps) {
  const [selectedTopicId, setSelectedTopicId] =
    useState<string>(GENERAL_TOPIC_ID);
  const [mode, setMode] = useState<AiChatMode>('explain');
  const [messages, setMessages] = useState<AiChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorState, setErrorState] = useState<{
    message: string;
    apiDetail?: string;
    showSettingsAction: boolean;
  } | null>(null);
  const activeKey =
    aiSettings.activeProvider === 'openrouter'
      ? aiSettings.openrouter.apiKey
      : aiSettings.gemini.apiKey;
  const activeModel =
    aiSettings.activeProvider === 'openrouter'
      ? aiSettings.openrouter.modelId
      : aiSettings.gemini.modelId;
  const [resolvedAutoModel, setResolvedAutoModel] = useState<string | null>(
    () => getResolvedAutoModel(aiSettings.activeProvider, activeKey),
  );

  useEffect(() => {
    setResolvedAutoModel(
      getResolvedAutoModel(aiSettings.activeProvider, activeKey),
    );
    setErrorState(null);
  }, [aiSettings.activeProvider, activeKey, activeModel]);

  const abortRef = useRef<AbortController | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'end' });
  }, [messages.length, isLoading]);

  const selectedLesson = useMemo(
    () => lessons.find((lesson) => lesson.id === selectedTopicId) ?? null,
    [lessons, selectedTopicId],
  );

  const context = useMemo<AiChatContext>(
    () =>
      selectedLesson
        ? buildContextFromLesson(selectedLesson)
        : buildGeneralContext(epochs, lessons),
    [selectedLesson, epochs, lessons],
  );

  const suggestedPrompts = useMemo(
    () => buildSuggestedPrompts(mode, context),
    [mode, context],
  );

  const providerSummary = useMemo(
    () => getActiveProviderSummary(aiSettings, resolvedAutoModel),
    [aiSettings, resolvedAutoModel],
  );
  const alternativeProvider: AiProvider | null = useMemo(() => {
    if (providerSummary.hasKey) {
      return null;
    }
    if (
      aiSettings.activeProvider === 'gemini' &&
      aiSettings.openrouter.apiKey.trim().length > 0
    ) {
      return 'openrouter';
    }
    if (
      aiSettings.activeProvider === 'openrouter' &&
      aiSettings.gemini.apiKey.trim().length > 0
    ) {
      return 'gemini';
    }
    return null;
  }, [aiSettings, providerSummary.hasKey]);
  const alternativeProviderLabel =
    alternativeProvider === 'openrouter' ? 'OpenRouter' : 'Google Gemini';

  const resetConversation = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setMessages([]);
    setIsLoading(false);
    setErrorState(null);
  };

  const handleSelectTopic = (topicId: string) => {
    if (topicId === selectedTopicId) {
      return;
    }
    setSelectedTopicId(topicId);
    resetConversation();
  };

  const handleModeChange = (nextMode: AiChatMode) => {
    if (nextMode === mode) {
      return;
    }
    setMode(nextMode);
    resetConversation();
  };

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (trimmed.length === 0 || isLoading) {
      return;
    }

    const userMessage: AiChatMessage = {
      id: createId('msg'),
      role: 'user',
      content: trimmed,
      createdAt: new Date().toISOString(),
    };

    const nextHistory = [...messages, userMessage];
    setMessages(nextHistory);
    setDraft('');
    setErrorState(null);
    setIsLoading(true);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const reply = await sendAiChatRequest({
        settings: aiSettings,
        mode,
        context,
        messages: nextHistory.map((item) => ({
          role: item.role,
          content: item.content,
        })),
        fetchImpl,
        signal: controller.signal,
        onModelResolved: (modelId) => {
          setResolvedAutoModel(modelId);
        },
      });

      if (controller.signal.aborted) {
        return;
      }

      const assistantMessage: AiChatMessage = {
        id: createId('msg'),
        role: 'assistant',
        content: reply,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      if (controller.signal.aborted) {
        return;
      }
      if (error instanceof AiClientError) {
        setErrorState({
          message: error.message,
          apiDetail: error.apiDetail,
          showSettingsAction:
            error.code === 'missing_key' ||
            error.code === 'unauthorized' ||
            error.code === 'provider_mismatch',
        });
      } else {
        setErrorState({
          message:
            'Die Anfrage konnte nicht verarbeitet werden. Bitte versuche es später erneut.',
          showSettingsAction: false,
        });
      }
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      if (!controller.signal.aborted) {
        setIsLoading(false);
      }
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(draft);
  };

  const getEpochName = (epochId: string): string =>
    epochs.find((epoch) => epoch.id === epochId)?.shortName ?? epochId;

  return (
    <div className="w-full min-w-0 space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-navy-deep px-6 py-7 text-paper shadow-[0_14px_34px_rgba(14,21,37,0.2)] sm:px-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src={resolveAssetUrl('images/scenes/scene-reading-room.webp')}
            alt=""
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/94 via-navy-deep/80 to-navy-deep/72" />
        </div>
        <div className="relative z-10 flex flex-wrap items-end justify-between gap-5">
          <div className="min-w-0 space-y-2">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-bright">
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>KI-Begleiter</span>
            </p>
            <h1 className="break-words font-serif text-3xl font-semibold leading-tight tracking-tight text-paper sm:text-4xl">
              Geschichte im Gespräch
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-paper/80 sm:text-[15px]">
              Rückfragen zu Epochen, Quellen oder einzelnen Lektionen — oder
              Wechsel in die klar markierte Zeitzeugen-Perspektive.
            </p>
            <span className="inline-flex rounded-full border border-white/15 bg-navy-deep/70 px-2.5 py-0.5 text-[10.5px] font-medium text-paper/75">
              KI-Illustration
            </span>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <span
              className={[
                'inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium',
                providerSummary.hasKey
                  ? 'border-gold/40 bg-gold/15 text-gold-bright'
                  : 'border-white/20 bg-white/10 text-paper/85',
              ].join(' ')}
            >
              {providerSummary.providerLabel} ·{' '}
              {providerSummary.hasKey ? 'Bereit' : 'Key fehlt'}
            </span>
            <p className="text-[11px] text-paper/55">
              Modell: {providerSummary.modelId}
            </p>
            <button
              type="button"
              onClick={onOpenSettings}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-gold/35 bg-white/8 px-4 text-xs font-medium text-gold-bright transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <Settings className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>KI-Einstellungen</span>
            </button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:items-start">
        <aside className="space-y-6 lg:border-r lg:border-hairline lg:pr-6">
          <div className="space-y-3 border-b border-hairline pb-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-bronze">
              Modus
            </p>
            <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
              <button
                type="button"
                aria-pressed={mode === 'explain'}
                onClick={() => handleModeChange('explain')}
                className={[
                  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-4 text-xs font-semibold transition-colors lg:justify-start',
                  mode === 'explain'
                    ? 'border-navy bg-navy text-gold-bright'
                    : 'border-hairline bg-transparent text-ink hover:bg-stone-subtle/60',
                ].join(' ')}
              >
                <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Erklär mir das</span>
              </button>
              <button
                type="button"
                aria-pressed={mode === 'eyewitness'}
                onClick={() => handleModeChange('eyewitness')}
                className={[
                  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-4 text-xs font-semibold transition-colors lg:justify-start',
                  mode === 'eyewitness'
                    ? 'border-navy bg-navy text-gold-bright'
                    : 'border-hairline bg-transparent text-ink hover:bg-stone-subtle/60',
                ].join(' ')}
              >
                <History className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Zeitzeugen-Chat</span>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <label
              htmlFor="ai-hub-topic"
              className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-bronze"
            >
              Gesprächsthema
            </label>
            <div className="relative">
              <select
                id="ai-hub-topic"
                value={selectedTopicId}
                onChange={(event) => handleSelectTopic(event.target.value)}
                className="chronos-select flex min-h-12 w-full items-center rounded-xl border border-hairline bg-surface py-2.5 pr-10 pl-3.5 text-sm font-medium leading-normal text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <option value={GENERAL_TOPIC_ID}>
                  Allgemeine Weltgeschichte
                </option>
                {lessons.map((lesson) => (
                  <option key={lesson.id} value={lesson.id}>
                    {lesson.title} ({getEpochName(lesson.epochId)})
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
            </div>

            <div className="border-l-2 border-gold/70 pl-3.5 pt-0.5">
              <p className="font-serif text-base font-semibold leading-snug text-ink">
                {context.lessonTitle}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                {context.periodLabel}
                {context.historicalFigure
                  ? ` · ${context.historicalFigure.name}`
                  : ''}
              </p>
            </div>
          </div>
        </aside>

        <section
          aria-label="KI-Gespräch"
          className="flex min-h-[28rem] min-w-0 flex-col border-t border-b border-hairline bg-surface/65"
        >
          <div className="flex items-center justify-between gap-3 border-b border-hairline px-4 py-3.5 sm:px-5">
            <div className="min-w-0">
              <p className="truncate font-serif text-lg font-semibold text-ink">
                {mode === 'explain' ? 'Erklärung & Kontext' : 'Zeitzeugen-Chat'}
              </p>
              <p className="truncate text-xs text-ink-muted">
                {context.lessonTitle}
              </p>
            </div>
            {messages.length > 0 ? (
              <button
                type="button"
                onClick={resetConversation}
                className="inline-flex min-h-12 shrink-0 items-center gap-1.5 rounded-full border border-hairline bg-paper px-3.5 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Neu</span>
              </button>
            ) : null}
          </div>

          {mode === 'eyewitness' ? (
            <div
              role="note"
              className="flex items-start gap-2.5 border-b border-gold/40 bg-gold-soft/80 px-4 py-2.5 text-xs font-medium text-[#5C3F12] sm:px-5"
            >
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-bronze"
                aria-hidden="true"
              />
              <span>{EYEWITNESS_BANNER_TEXT}</span>
            </div>
          ) : null}

          <div className="flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:px-5">
            {!providerSummary.hasKey && messages.length === 0 ? (
              <div className="space-y-3 border-l-2 border-gold bg-gold-soft/55 px-4 py-3.5 text-sm text-ink">
                <div>
                  <p className="font-semibold">Noch kein API-Key hinterlegt</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {alternativeProvider ? (
                      <>
                        Für {providerSummary.providerLabel} ist noch kein
                        API-Key hinterlegt – für{' '}
                        <strong>{alternativeProviderLabel}</strong> ist jedoch
                        bereits ein Key gespeichert.
                      </>
                    ) : (
                      <>
                        Trage deinen Google-Gemini- oder OpenRouter-Schlüssel
                        lokal unter <strong>Profil → KI-Einstellungen</strong>{' '}
                        ein. Keys bleiben ausschließlich auf diesem Gerät
                        gespeichert.
                      </>
                    )}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {alternativeProvider && onChangeProvider ? (
                    <button
                      type="button"
                      onClick={() => {
                        onChangeProvider(alternativeProvider);
                        setErrorState(null);
                      }}
                      className="inline-flex min-h-12 items-center gap-2 rounded-full bg-navy px-4 text-xs font-semibold text-gold-bright transition-colors hover:bg-navy-soft"
                    >
                      <span>Zu {alternativeProviderLabel} wechseln</span>
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={onOpenSettings}
                    className={[
                      'inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-xs font-semibold transition-colors',
                      alternativeProvider && onChangeProvider
                        ? 'border border-hairline bg-surface text-ink hover:bg-stone-subtle'
                        : 'bg-navy text-gold-bright hover:bg-navy-soft',
                    ].join(' ')}
                  >
                    <Settings className="h-4 w-4" aria-hidden="true" />
                    <span>Zu den KI-Einstellungen</span>
                  </button>
                </div>
              </div>
            ) : null}

            {messages.length === 0 ? (
              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  Vorgeschlagene Fragen
                </p>
                <div className="divide-y divide-hairline border-t border-b border-hairline">
                  {suggestedPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      disabled={isLoading}
                      onClick={() => void sendMessage(prompt)}
                      className="flex min-h-12 w-full items-center justify-between gap-3 py-3.5 text-left text-sm leading-snug text-ink transition-colors hover:bg-gold-soft/35 disabled:opacity-50"
                    >
                      <span>{prompt}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message) => (
                <div
                  key={message.id}
                  className={[
                    'flex',
                    message.role === 'user' ? 'justify-end' : 'justify-start',
                  ].join(' ')}
                >
                  <div
                    className={[
                      'max-w-[88%] whitespace-pre-wrap break-words px-4 py-3 text-sm leading-relaxed',
                      message.role === 'user'
                        ? 'rounded-2xl bg-navy text-paper'
                        : 'border-l-2 border-gold/60 bg-paper/90 text-ink',
                    ].join(' ')}
                  >
                    {message.content}
                  </div>
                </div>
              ))
            )}

            {isLoading ? (
              <div className="flex items-center gap-2 text-xs text-ink-muted">
                <Loader2
                  className="h-4 w-4 animate-spin text-bronze"
                  aria-hidden="true"
                />
                <span>Antwort wird erstellt …</span>
              </div>
            ) : null}

            {errorState ? (
              <div
                role="alert"
                className="space-y-2.5 border-l-2 border-[#A84A42] bg-[#FAEDEB] p-3.5 text-xs leading-relaxed text-[#6E1F1A]"
              >
                <p>{errorState.message}</p>
                {errorState.apiDetail ? (
                  <p className="break-words text-[11px] text-[#6E1F1A]/85">
                    API-Meldung: {errorState.apiDetail}
                  </p>
                ) : null}
                {errorState.showSettingsAction ? (
                  <div className="flex flex-wrap gap-2">
                    {alternativeProvider && onChangeProvider ? (
                      <button
                        type="button"
                        onClick={() => {
                          onChangeProvider(alternativeProvider);
                          setErrorState(null);
                        }}
                        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-navy px-4 text-xs font-semibold text-gold-bright transition-colors hover:bg-navy-soft"
                      >
                        <span>Zu {alternativeProviderLabel} wechseln</span>
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={onOpenSettings}
                      className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#B5746E] bg-white px-4 text-xs font-semibold text-[#6E1F1A]"
                    >
                      <Settings className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Zu den KI-Einstellungen</span>
                    </button>
                  </div>
                ) : null}
              </div>
            ) : null}

            <div ref={endRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-hairline bg-paper/70 p-3 sm:px-5"
          >
            <input
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Frage stellen …"
              aria-label="Nachricht an den KI-Begleiter"
              className="min-h-12 min-w-0 flex-1 rounded-full border border-hairline bg-surface px-4 text-sm text-ink placeholder:text-ink-muted/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            />
            <button
              type="submit"
              disabled={isLoading || draft.trim().length === 0}
              aria-label="Nachricht senden"
              className="inline-flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-full bg-navy px-4 text-gold-bright transition-colors hover:bg-navy-soft disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
