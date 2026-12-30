import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Info,
  Loader2,
  Send,
  Settings,
  X,
} from 'lucide-react';
import type { AiProvider, AiSettings } from '../../types/index.ts';
import { createId } from '../../utils/id.ts';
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
import { useCloseWatcher } from './useCloseWatcher.ts';

export interface AiChatDrawerProps {
  open: boolean;
  onClose: () => void;
  context: AiChatContext;
  initialMode?: AiChatMode;
  aiSettings: AiSettings;
  onOpenSettings?: () => void;
  onChangeProvider?: (provider: AiProvider) => void;
  fetchImpl?: typeof fetch;
}

function getActiveProviderSummary(
  aiSettings: AiSettings,
  resolvedAutoModel: string | null,
): string {
  if (aiSettings.activeProvider === 'openrouter') {
    const model = aiSettings.openrouter.modelId.trim();
    const label = isAutoModelId(model)
      ? resolvedAutoModel
        ? `Automatisch (${resolvedAutoModel})`
        : 'Automatisch'
      : model;
    return `OpenRouter · ${label}`;
  }
  const model = aiSettings.gemini.modelId.trim();
  const label = isAutoModelId(model)
    ? resolvedAutoModel
      ? `Automatisch (${resolvedAutoModel})`
      : 'Automatisch'
    : model;
  return `Google Gemini · ${label}`;
}

function isAbortException(error: unknown): boolean {
  return (
    (error instanceof DOMException && error.name === 'AbortError') ||
    (error instanceof Error && error.name === 'AbortError')
  );
}

interface AiChatDrawerSheetProps {
  onClose: () => void;
  context: AiChatContext;
  initialMode: AiChatMode;
  aiSettings: AiSettings;
  onOpenSettings?: () => void;
  onChangeProvider?: (provider: AiProvider) => void;
  fetchImpl?: typeof fetch;
}

function AiChatDrawerSheet({
  onClose,
  context,
  initialMode,
  aiSettings,
  onOpenSettings,
  onChangeProvider,
  fetchImpl,
}: AiChatDrawerSheetProps) {
  const titleId = useId();
  const inputId = useId();
  const [mode, setMode] = useState<AiChatMode>(initialMode);
  const [messagesByMode, setMessagesByMode] = useState<
    Record<AiChatMode, AiChatMessage[]>
  >({
    explain: [],
    eyewitness: [],
  });
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<AiClientError | null>(null);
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
    setError(null);
  }, [aiSettings.activeProvider, activeKey, activeModel]);

  const abortControllerRef = useRef<AbortController | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const activeMessages = messagesByMode[mode];
  const suggestedPrompts = buildSuggestedPrompts(mode, context);
  const providerSummary = getActiveProviderSummary(
    aiSettings,
    resolvedAutoModel,
  );
  const activeHasKey = activeKey.trim().length > 0;
  const alternativeProvider: AiProvider | null = activeHasKey
    ? null
    : aiSettings.activeProvider === 'gemini' &&
        aiSettings.openrouter.apiKey.trim().length > 0
      ? 'openrouter'
      : aiSettings.activeProvider === 'openrouter' &&
          aiSettings.gemini.apiKey.trim().length > 0
        ? 'gemini'
        : null;
  const alternativeProviderLabel =
    alternativeProvider === 'openrouter' ? 'OpenRouter' : 'Google Gemini';
  const activeProviderLabel =
    aiSettings.activeProvider === 'openrouter' ? 'OpenRouter' : 'Google Gemini';

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
      abortControllerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container && activeMessages.length > 0) {
      container.scrollTop = container.scrollHeight;
    }
  }, [activeMessages.length, isLoading, error]);

  const handleModeChange = (nextMode: AiChatMode) => {
    if (nextMode === mode) {
      return;
    }
    setMode(nextMode);
    setError(null);
  };

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (trimmed.length === 0 || isLoading) {
      return;
    }

    const requestMode = mode;
    const userMessage: AiChatMessage = {
      id: createId('msg'),
      role: 'user',
      content: trimmed,
      createdAt: new Date().toISOString(),
    };
    const nextHistory = [...messagesByMode[requestMode], userMessage];

    setMessagesByMode((prev) => ({
      ...prev,
      [requestMode]: nextHistory,
    }));
    setInput('');
    setError(null);
    setIsLoading(true);

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const answer = await sendAiChatRequest({
        settings: aiSettings,
        mode: requestMode,
        context,
        messages: nextHistory.map(({ role, content }) => ({ role, content })),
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
        content: answer,
        createdAt: new Date().toISOString(),
      };

      setMessagesByMode((prev) => ({
        ...prev,
        [requestMode]: [...prev[requestMode], assistantMessage],
      }));
    } catch (caughtError) {
      if (controller.signal.aborted || isAbortException(caughtError)) {
        return;
      }
      if (caughtError instanceof AiClientError) {
        setError(caughtError);
      } else {
        setError(
          new AiClientError(
            'network_error',
            'Die Anfrage konnte nicht abgeschlossen werden. Bitte versuche es später erneut.',
          ),
        );
      }
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
        setIsLoading(false);
      }
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const showSettingsButton =
    Boolean(onOpenSettings) &&
    (error?.code === 'missing_key' ||
      error?.code === 'unauthorized' ||
      error?.code === 'provider_mismatch');

  const assistantLabel =
    mode === 'explain'
      ? 'Chronos Tutor'
      : (context.historicalFigure?.name ?? 'Zeitzeugen-Stimme (KI)');

  return (
    <div
      data-testid="ai-chat-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/45 backdrop-blur-[1px] md:items-stretch md:justify-end"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
        className="flex max-h-[88dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-b-0 border-gold/30 bg-paper text-ink shadow-[0_-12px_40px_rgba(14,21,37,0.3)] md:h-dvh md:max-h-none md:max-w-md md:rounded-none md:rounded-l-3xl md:border-y-0 md:border-r-0 md:border-l md:shadow-[-12px_0_40px_rgba(14,21,37,0.28)] lg:max-w-lg"
      >
        {/* Griff & Kopfbereich */}
        <div className="shrink-0 border-b border-gold/25 bg-gradient-to-br from-navy-deep via-navy to-navy-soft px-5 pt-2.5 pb-4 text-paper md:pt-4">
          <div
            aria-hidden="true"
            className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/25 md:hidden"
          />

          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-bright">
                {context.periodLabel}
              </p>
              <h2
                id={titleId}
                className="mt-0.5 truncate font-serif text-xl font-semibold leading-tight tracking-tight text-paper"
              >
                {context.lessonTitle}
              </h2>
              <p className="mt-1 truncate text-xs text-paper/65">
                {providerSummary}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Chat schließen"
              className="flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/8 text-paper transition-colors hover:bg-white/16 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <X className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>

          {/* Modus-Umschalter */}
          <div
            role="group"
            aria-label="Chat-Modus"
            className="mt-3.5 grid grid-cols-2 gap-1.5 rounded-xl border border-white/12 bg-white/8 p-1"
          >
            <button
              type="button"
              aria-pressed={mode === 'explain'}
              onClick={() => handleModeChange('explain')}
              className={[
                'min-h-12 rounded-lg px-2.5 py-2 text-center text-sm font-semibold leading-tight transition-colors',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
                mode === 'explain'
                  ? 'bg-gold text-navy-deep shadow-xs'
                  : 'text-paper/80 hover:text-paper',
              ].join(' ')}
            >
              Erklär mir das
            </button>
            <button
              type="button"
              aria-pressed={mode === 'eyewitness'}
              onClick={() => handleModeChange('eyewitness')}
              className={[
                'min-h-12 rounded-lg px-2.5 py-2 text-center text-sm font-semibold leading-tight transition-colors',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
                mode === 'eyewitness'
                  ? 'bg-gold text-navy-deep shadow-xs'
                  : 'text-paper/80 hover:text-paper',
              ].join(' ')}
            >
              Zeitzeugen-Chat
            </button>
          </div>
        </div>

        {/* Dauerhaft sichtbares Zeitzeugen-Banner außerhalb des Scrollbereichs */}
        {mode === 'eyewitness' ? (
          <div
            role="note"
            data-testid="eyewitness-banner"
            className="shrink-0 border-b border-bronze/25 bg-stone-subtle px-5 py-2.5"
          >
            <div className="flex items-start gap-2.5">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-bronze"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-xs font-medium text-ink">
                  {EYEWITNESS_BANNER_TEXT}
                </p>
                {context.historicalFigure ? (
                  <p className="mt-0.5 text-[11px] text-ink-muted">
                    Perspektive: {context.historicalFigure.name} ·{' '}
                    {context.historicalFigure.role} (
                    {context.historicalFigure.eraLabel})
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}

        {/* Nachrichtenbereich */}
        <div
          ref={scrollContainerRef}
          className="min-h-0 flex-1 space-y-4 overflow-y-auto overflow-x-clip px-5 py-4"
        >
          {!activeHasKey &&
          activeMessages.length === 0 &&
          alternativeProvider &&
          onChangeProvider ? (
            <div className="space-y-2.5 rounded-xl border border-gold/40 bg-gold-soft/75 p-4 text-sm text-ink">
              <p className="font-medium">Noch kein API-Key hinterlegt</p>
              <p className="text-xs leading-relaxed text-ink-muted">
                Für {activeProviderLabel} ist kein Key gespeichert – für{' '}
                <strong>{alternativeProviderLabel}</strong> ist jedoch bereits
                ein Key hinterlegt.
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onChangeProvider(alternativeProvider);
                    setError(null);
                  }}
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-navy px-4 text-xs font-semibold text-gold-bright transition-colors hover:bg-navy-soft"
                >
                  Zu {alternativeProviderLabel} wechseln
                </button>
                {onOpenSettings ? (
                  <button
                    type="button"
                    onClick={onOpenSettings}
                    className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-hairline bg-surface px-4 text-xs font-semibold text-ink transition-colors hover:bg-stone-subtle"
                  >
                    <Settings className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Zu den KI-Einstellungen
                  </button>
                ) : null}
              </div>
            </div>
          ) : null}

          {activeMessages.length === 0 ? (
            <div className="space-y-3">
              <p className="text-sm leading-relaxed text-ink-muted">
                {mode === 'explain'
                  ? 'Stelle eine Frage zu dieser Karte, Aufgabe oder Quellenlage. Der Tutor trennt gesichertes Wissen klar von Ungewissem.'
                  : 'Stelle eine ruhige Frage an diese Epoche. Antworten bleiben nah am Lektionskontext und geben keine erfundenen Originalzitate aus.'}
              </p>

              <div className="space-y-2">
                {suggestedPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={isLoading}
                    onClick={() => {
                      void sendMessage(prompt);
                    }}
                    className="flex min-h-12 w-full items-center rounded-xl border border-hairline bg-surface px-4 py-3 text-left text-sm leading-snug text-ink transition-colors hover:bg-stone-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze disabled:opacity-60"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <ul className="space-y-3" aria-live="polite">
              {activeMessages.map((message) => {
                const isUser = message.role === 'user';
                return (
                  <li
                    key={message.id}
                    className={isUser ? 'flex justify-end' : 'flex justify-start'}
                  >
                    <div
                      className={[
                        'max-w-[88%] rounded-2xl border px-4 py-3 text-sm leading-relaxed break-words whitespace-pre-wrap',
                        isUser
                          ? 'border-hairline bg-stone-subtle text-ink'
                          : 'border-hairline bg-surface text-ink',
                      ].join(' ')}
                    >
                      {!isUser ? (
                        <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.1em] text-ink-muted">
                          {assistantLabel}
                        </p>
                      ) : null}
                      <p>{message.content}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          {isLoading ? (
            <div
              role="status"
              className="flex items-center gap-2.5 rounded-xl border border-hairline bg-surface px-4 py-3 text-sm text-ink-muted"
            >
              <Loader2
                className="h-4 w-4 shrink-0 animate-spin text-bronze"
                aria-hidden="true"
              />
              <span>Antwort wird erstellt …</span>
            </div>
          ) : null}

          {error ? (
            <div
              role="alert"
              className="space-y-3 rounded-xl border border-[#8c2d23]/25 bg-[#fdf3f2] p-4 text-sm text-[#8c2d23]"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <div className="min-w-0 space-y-1">
                  <p className="leading-relaxed">{error.message}</p>
                  {error.apiDetail ? (
                    <p className="break-words text-xs leading-relaxed text-[#8c2d23]/85">
                      API-Meldung: {error.apiDetail}
                    </p>
                  ) : null}
                </div>
              </div>

              {(error.code === 'missing_key' &&
                alternativeProvider &&
                onChangeProvider) ||
              (showSettingsButton && onOpenSettings) ? (
                <div className="flex flex-col gap-2 sm:flex-row">
                  {error.code === 'missing_key' &&
                  alternativeProvider &&
                  onChangeProvider ? (
                    <button
                      type="button"
                      onClick={() => {
                        onChangeProvider(alternativeProvider);
                        setError(null);
                      }}
                      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-gold-bright transition-colors hover:bg-navy-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      Zu {alternativeProviderLabel} wechseln
                    </button>
                  ) : null}
                  {showSettingsButton && onOpenSettings ? (
                    <button
                      type="button"
                      onClick={onOpenSettings}
                      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#8c2d23]/30 bg-surface px-4 py-2.5 text-sm font-medium text-[#8c2d23] transition-colors hover:bg-[#fae4e1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                    >
                      <Settings className="h-4 w-4 shrink-0" aria-hidden="true" />
                      Zu den KI-Einstellungen
                    </button>
                  ) : null}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* Eingabebereich */}
        <form
          onSubmit={handleSubmit}
          className="shrink-0 border-t border-hairline bg-paper px-5 pt-3"
        >
          <div className="flex items-center gap-2.5">
            <label htmlFor={inputId} className="sr-only">
              Nachricht an den KI-Begleiter
            </label>
            <input
              id={inputId}
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              disabled={isLoading}
              placeholder={
                mode === 'explain'
                  ? 'Frage zu diesem Abschnitt …'
                  : 'Frage an diese Perspektive …'
              }
              autoComplete="off"
              className="min-h-12 min-w-0 flex-1 rounded-xl border border-hairline bg-surface px-4 py-2.5 text-base text-ink placeholder:text-ink-muted/70 focus:border-bronze focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-bronze disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isLoading || input.trim().length === 0}
              aria-label="Nachricht senden"
              className="flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-xl bg-ink text-paper transition-colors hover:bg-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze disabled:bg-stone-subtle disabled:text-ink-muted"
            >
              <Send className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function AiChatDrawer({
  open,
  onClose,
  context,
  initialMode = 'explain',
  aiSettings,
  onOpenSettings,
  onChangeProvider,
  fetchImpl,
}: AiChatDrawerProps) {
  useCloseWatcher(open, onClose);

  if (!open) {
    return null;
  }

  return (
    <AiChatDrawerSheet
      onClose={onClose}
      context={context}
      initialMode={initialMode}
      aiSettings={aiSettings}
      onOpenSettings={onOpenSettings}
      onChangeProvider={onChangeProvider}
      fetchImpl={fetchImpl}
    />
  );
}
