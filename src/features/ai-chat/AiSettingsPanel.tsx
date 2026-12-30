import { useEffect, useState, type FormEvent } from 'react';
import { Eye, EyeOff, ShieldCheck, Trash2 } from 'lucide-react';
import {
  DEFAULT_GEMINI_MODEL,
  DEFAULT_OPENROUTER_MODEL,
} from '../../storage/index.ts';
import type {
  AiProvider,
  AiSettings,
  GeminiConfig,
  OpenRouterConfig,
} from '../../types/index.ts';

export interface AiSettingsPanelProps {
  settings: AiSettings;
  onChangeProvider: (provider: AiProvider) => void;
  onSaveOpenRouter: (config: OpenRouterConfig) => void;
  onSaveGemini: (config: GeminiConfig) => void;
  onClearSecrets: () => void;
}

export function AiSettingsPanel({
  settings,
  onChangeProvider,
  onSaveOpenRouter,
  onSaveGemini,
  onClearSecrets,
}: AiSettingsPanelProps) {
  const [geminiApiKey, setGeminiApiKey] = useState(settings.gemini.apiKey);
  const [geminiModelId, setGeminiModelId] = useState(settings.gemini.modelId);
  const [showGeminiKey, setShowGeminiKey] = useState(false);
  const [geminiSavedNotice, setGeminiSavedNotice] = useState(false);

  const [openRouterApiKey, setOpenRouterApiKey] = useState(
    settings.openrouter.apiKey,
  );
  const [openRouterModelId, setOpenRouterModelId] = useState(
    settings.openrouter.modelId,
  );
  const [showOpenRouterKey, setShowOpenRouterKey] = useState(false);
  const [openRouterSavedNotice, setOpenRouterSavedNotice] = useState(false);

  const [isConfirmingClear, setIsConfirmingClear] = useState(false);
  const [clearedNotice, setClearedNotice] = useState(false);

  useEffect(() => {
    setGeminiApiKey(settings.gemini.apiKey);
    setGeminiModelId(settings.gemini.modelId);
  }, [settings.gemini.apiKey, settings.gemini.modelId]);

  useEffect(() => {
    setOpenRouterApiKey(settings.openrouter.apiKey);
    setOpenRouterModelId(settings.openrouter.modelId);
  }, [settings.openrouter.apiKey, settings.openrouter.modelId]);

  const handleGeminiSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextConfig: GeminiConfig = {
      apiKey: geminiApiKey.trim(),
      modelId: geminiModelId.trim() || DEFAULT_GEMINI_MODEL,
    };
    onSaveGemini(nextConfig);
    setGeminiApiKey(nextConfig.apiKey);
    setGeminiModelId(nextConfig.modelId);
    setGeminiSavedNotice(true);
    setClearedNotice(false);
  };

  const handleOpenRouterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextConfig: OpenRouterConfig = {
      apiKey: openRouterApiKey.trim(),
      modelId: openRouterModelId.trim() || DEFAULT_OPENROUTER_MODEL,
    };
    onSaveOpenRouter(nextConfig);
    setOpenRouterApiKey(nextConfig.apiKey);
    setOpenRouterModelId(nextConfig.modelId);
    setOpenRouterSavedNotice(true);
    setClearedNotice(false);
  };

  const handleConfirmClear = () => {
    onClearSecrets();
    setGeminiApiKey('');
    setOpenRouterApiKey('');
    setGeminiSavedNotice(false);
    setOpenRouterSavedNotice(false);
    setIsConfirmingClear(false);
    setClearedNotice(true);
  };

  const geminiHasKey = settings.gemini.apiKey.trim().length > 0;
  const openRouterHasKey = settings.openrouter.apiKey.trim().length > 0;

  return (
    <section
      aria-labelledby="ai-settings-heading"
      className="space-y-6 rounded-2xl border border-hairline bg-surface p-5 overflow-x-clip"
    >
      <div>
        <h2
          id="ai-settings-heading"
          className="font-serif text-xl font-semibold tracking-tight text-ink"
        >
          KI-Einstellungen
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-ink-muted">
          Konfiguriere deinen eigenen Anbieter für den Begleit- und
          Zeitzeugen-Chat.
        </p>
      </div>

      {/* Datenschutz- und Speicherhinweis */}
      <div className="flex items-start gap-3 rounded-xl border border-hairline bg-paper p-3.5">
        <ShieldCheck
          className="mt-0.5 h-5 w-5 shrink-0 text-bronze"
          strokeWidth={1.7}
          aria-hidden="true"
        />
        <p className="text-xs leading-relaxed text-ink-muted">
          API-Keys werden ausschließlich{' '}
          <span className="font-medium text-ink">lokal auf diesem Gerät</span>{' '}
          gespeichert, strikt getrennt vom Lernprofil, und{' '}
          <span className="font-medium text-ink">
            niemals in einen JSON-Export
          </span>{' '}
          aufgenommen.
        </p>
      </div>

      {/* Provider-Umschalter */}
      <fieldset className="space-y-2.5">
        <legend className="text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
          Aktiver Anbieter
        </legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            type="button"
            aria-pressed={settings.activeProvider === 'gemini'}
            onClick={() => onChangeProvider('gemini')}
            className={[
              'flex min-h-12 w-full items-center justify-center rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze',
              settings.activeProvider === 'gemini'
                ? 'border-bronze bg-stone-subtle text-ink'
                : 'border-hairline bg-paper text-ink-muted hover:text-ink',
            ].join(' ')}
          >
            Google Gemini API
          </button>
          <button
            type="button"
            aria-pressed={settings.activeProvider === 'openrouter'}
            onClick={() => onChangeProvider('openrouter')}
            className={[
              'flex min-h-12 w-full items-center justify-center rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze',
              settings.activeProvider === 'openrouter'
                ? 'border-bronze bg-stone-subtle text-ink'
                : 'border-hairline bg-paper text-ink-muted hover:text-ink',
            ].join(' ')}
          >
            OpenRouter
          </button>
        </div>
      </fieldset>

      {/* Google Gemini API Konfiguration */}
      <form
        onSubmit={handleGeminiSubmit}
        noValidate
        className="space-y-4 rounded-xl border border-hairline bg-paper p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-lg font-semibold text-ink">
            Google Gemini API
          </h3>
          <div className="flex flex-wrap items-center gap-1.5">
            {settings.activeProvider === 'gemini' ? (
              <span className="rounded-full border border-bronze/30 bg-surface px-2.5 py-0.5 text-[11px] font-medium text-bronze">
                Aktiv
              </span>
            ) : null}
            <span className="rounded-full border border-hairline bg-surface px-2.5 py-0.5 text-[11px] text-ink-muted">
              {geminiHasKey ? 'Key hinterlegt' : 'Kein Key'}
            </span>
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="ai-gemini-key"
            className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted"
          >
            Gemini API-Key
          </label>
          <div className="flex items-center gap-2">
            <input
              id="ai-gemini-key"
              type={showGeminiKey ? 'text' : 'password'}
              value={geminiApiKey}
              onChange={(event) => {
                setGeminiApiKey(event.target.value);
                setGeminiSavedNotice(false);
              }}
              autoComplete="off"
              spellCheck={false}
              placeholder="API-Key eingeben"
              className="min-h-12 min-w-0 flex-1 rounded-xl border border-hairline bg-surface px-4 py-2.5 text-base text-ink placeholder:text-ink-muted/70 focus:border-bronze focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-bronze"
            />
            <button
              type="button"
              aria-label={
                showGeminiKey
                  ? 'Gemini API-Key verbergen'
                  : 'Gemini API-Key anzeigen'
              }
              aria-pressed={showGeminiKey}
              onClick={() => setShowGeminiKey((prev) => !prev)}
              className="flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-xl border border-hairline bg-surface text-ink-muted transition-colors hover:bg-stone-subtle hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
            >
              {showGeminiKey ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="ai-gemini-model"
            className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted"
          >
            Gemini Modell-ID
          </label>
          <input
            id="ai-gemini-model"
            type="text"
            value={geminiModelId}
            onChange={(event) => {
              setGeminiModelId(event.target.value);
              setGeminiSavedNotice(false);
            }}
            autoComplete="off"
            spellCheck={false}
            placeholder={DEFAULT_GEMINI_MODEL}
            className="min-h-12 w-full rounded-xl border border-hairline bg-surface px-4 py-2.5 text-base text-ink placeholder:text-ink-muted/70 focus:border-bronze focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-bronze"
          />
        </div>

        <button
          type="submit"
          className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-hairline bg-stone-subtle px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-hairline/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
        >
          Gemini-Einstellungen speichern
        </button>

        {geminiSavedNotice ? (
          <p role="status" className="text-sm text-bronze">
            Google-Gemini-Einstellungen gespeichert.
          </p>
        ) : null}
      </form>

      {/* OpenRouter Konfiguration */}
      <form
        onSubmit={handleOpenRouterSubmit}
        noValidate
        className="space-y-4 rounded-xl border border-hairline bg-paper p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-lg font-semibold text-ink">
            OpenRouter
          </h3>
          <div className="flex flex-wrap items-center gap-1.5">
            {settings.activeProvider === 'openrouter' ? (
              <span className="rounded-full border border-bronze/30 bg-surface px-2.5 py-0.5 text-[11px] font-medium text-bronze">
                Aktiv
              </span>
            ) : null}
            <span className="rounded-full border border-hairline bg-surface px-2.5 py-0.5 text-[11px] text-ink-muted">
              {openRouterHasKey ? 'Key hinterlegt' : 'Kein Key'}
            </span>
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="ai-openrouter-key"
            className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted"
          >
            OpenRouter API-Key
          </label>
          <div className="flex items-center gap-2">
            <input
              id="ai-openrouter-key"
              type={showOpenRouterKey ? 'text' : 'password'}
              value={openRouterApiKey}
              onChange={(event) => {
                setOpenRouterApiKey(event.target.value);
                setOpenRouterSavedNotice(false);
              }}
              autoComplete="off"
              spellCheck={false}
              placeholder="API-Key eingeben"
              className="min-h-12 min-w-0 flex-1 rounded-xl border border-hairline bg-surface px-4 py-2.5 text-base text-ink placeholder:text-ink-muted/70 focus:border-bronze focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-bronze"
            />
            <button
              type="button"
              aria-label={
                showOpenRouterKey
                  ? 'OpenRouter API-Key verbergen'
                  : 'OpenRouter API-Key anzeigen'
              }
              aria-pressed={showOpenRouterKey}
              onClick={() => setShowOpenRouterKey((prev) => !prev)}
              className="flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-xl border border-hairline bg-surface text-ink-muted transition-colors hover:bg-stone-subtle hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
            >
              {showOpenRouterKey ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="ai-openrouter-model"
            className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted"
          >
            OpenRouter Modell-ID
          </label>
          <input
            id="ai-openrouter-model"
            type="text"
            value={openRouterModelId}
            onChange={(event) => {
              setOpenRouterModelId(event.target.value);
              setOpenRouterSavedNotice(false);
            }}
            autoComplete="off"
            spellCheck={false}
            placeholder={DEFAULT_OPENROUTER_MODEL}
            className="min-h-12 w-full rounded-xl border border-hairline bg-surface px-4 py-2.5 text-base text-ink placeholder:text-ink-muted/70 focus:border-bronze focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-bronze"
          />
        </div>

        <button
          type="submit"
          className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-hairline bg-stone-subtle px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-hairline/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
        >
          OpenRouter-Einstellungen speichern
        </button>

        {openRouterSavedNotice ? (
          <p role="status" className="text-sm text-bronze">
            OpenRouter-Einstellungen gespeichert.
          </p>
        ) : null}
      </form>

      {/* Alle API-Keys löschen */}
      <div className="space-y-3 border-t border-hairline pt-4">
        {!isConfirmingClear ? (
          <button
            type="button"
            onClick={() => {
              setIsConfirmingClear(true);
              setClearedNotice(false);
            }}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#8c2d23]/30 bg-[#fdf3f2] px-4 py-2.5 text-sm font-medium text-[#8c2d23] transition-colors hover:bg-[#fae4e1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
          >
            <Trash2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            Alle API-Keys löschen
          </button>
        ) : (
          <div className="space-y-3 rounded-xl border border-[#8c2d23]/25 bg-[#fdf3f2] p-4">
            <p className="text-sm leading-relaxed text-[#8c2d23]">
              Alle gespeicherten OpenRouter- und Gemini-API-Keys wirklich von
              diesem Gerät entfernen?
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleConfirmClear}
                className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-[#8c2d23]/40 bg-surface px-4 py-2.5 text-sm font-medium text-[#8c2d23] transition-colors hover:bg-[#fae4e1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
              >
                Löschen bestätigen
              </button>
              <button
                type="button"
                onClick={() => setIsConfirmingClear(false)}
                className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-hairline bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-stone-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
              >
                Abbrechen
              </button>
            </div>
          </div>
        )}

        {clearedNotice ? (
          <p role="status" className="text-sm text-bronze">
            Alle gespeicherten API-Keys wurden gelöscht.
          </p>
        ) : null}
      </div>
    </section>
  );
}
