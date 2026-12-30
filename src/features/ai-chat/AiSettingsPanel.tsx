import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { AUTO_MODEL_ID } from '../../storage/index.ts';
import type {
  AiProvider,
  AiSettings,
  GeminiConfig,
  OpenRouterConfig,
} from '../../types/index.ts';
import {
  AiClientError,
  detectProviderKeyMismatch,
  fetchAvailableModels,
  getResolvedAutoModel,
  isAutoModelId,
  normalizeGeminiModelId,
  selectPreferredAutoModel,
} from './aiClient.ts';
import type { AiModelOption } from './types.ts';

const CUSTOM_MODEL_OPTION = '__custom__';

export interface AiSettingsPanelProps {
  settings: AiSettings;
  onChangeProvider: (provider: AiProvider) => void;
  onSaveOpenRouter: (config: OpenRouterConfig) => void;
  onSaveGemini: (config: GeminiConfig) => void;
  onClearSecrets: () => void;
  fetchImpl?: typeof fetch;
}

interface ModelLoadState {
  loading: boolean;
  models: AiModelOption[];
  statusMessage: string | null;
  errorMessage: string | null;
  apiDetail: string | null;
}

function createInitialModelLoadState(): ModelLoadState {
  return {
    loading: false,
    models: [],
    statusMessage: null,
    errorMessage: null,
    apiDetail: null,
  };
}

function computeSelectMode(
  modelId: string,
  loadedModels: readonly AiModelOption[],
): { selectValue: string; showCustomInput: boolean } {
  const trimmed = modelId.trim();
  if (isAutoModelId(trimmed)) {
    return { selectValue: AUTO_MODEL_ID, showCustomInput: false };
  }
  const found = loadedModels.some((model) => model.id === trimmed);
  if (found) {
    return { selectValue: trimmed, showCustomInput: false };
  }
  return { selectValue: CUSTOM_MODEL_OPTION, showCustomInput: true };
}

function resolveSavedModelId(
  provider: AiProvider,
  useCustom: boolean,
  selectedValue: string,
  customValue: string,
): string {
  if (!useCustom && selectedValue === AUTO_MODEL_ID) {
    return AUTO_MODEL_ID;
  }
  const raw = useCustom ? customValue : selectedValue;
  const trimmed = raw.trim();
  if (trimmed.length === 0 || isAutoModelId(trimmed)) {
    return AUTO_MODEL_ID;
  }
  if (provider === 'gemini') {
    const normalized = normalizeGeminiModelId(trimmed);
    return normalized.length > 0 ? normalized : AUTO_MODEL_ID;
  }
  return trimmed;
}

interface ProviderCardProps {
  provider: AiProvider;
  title: string;
  keyLabel: string;
  keyInputId: string;
  modelSelectId: string;
  customModelInputId: string;
  customPlaceholder: string;
  saveButtonLabel: string;
  isActive: boolean;
  savedHasKey: boolean;
  apiKey: string;
  modelId: string;
  useCustomMode: boolean;
  showKey: boolean;
  savedNotice: string | null;
  loadState: ModelLoadState;
  onApiKeyChange: (nextValue: string) => void;
  onToggleShowKey: () => void;
  onModelSelectChange: (nextValue: string) => void;
  onCustomModelChange: (nextValue: string) => void;
  onLoadModels: () => void;
  onActivateThisProvider: () => void;
  onSwitchToOtherProvider: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

function ProviderConfigCard({
  provider,
  title,
  keyLabel,
  keyInputId,
  modelSelectId,
  customModelInputId,
  customPlaceholder,
  saveButtonLabel,
  isActive,
  savedHasKey,
  apiKey,
  modelId,
  useCustomMode,
  showKey,
  savedNotice,
  loadState,
  onApiKeyChange,
  onToggleShowKey,
  onModelSelectChange,
  onCustomModelChange,
  onLoadModels,
  onActivateThisProvider,
  onSwitchToOtherProvider,
  onSubmit,
}: ProviderCardProps) {
  const mismatchMessage = detectProviderKeyMismatch(provider, apiKey);
  const autoMode = !useCustomMode && isAutoModelId(modelId);
  const selectMode = useCustomMode
    ? { selectValue: CUSTOM_MODEL_OPTION, showCustomInput: true }
    : computeSelectMode(modelId, loadState.models);
  const switchTargetLabel =
    provider === 'gemini' ? 'Zu OpenRouter wechseln' : 'Zu Google Gemini wechseln';
  const showQuickSwitch =
    mismatchMessage !== null &&
    (mismatchMessage.includes('OpenRouter') ||
      mismatchMessage.includes('Google Gemini API'));

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-4 rounded-xl border border-hairline bg-paper p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-serif text-lg font-semibold text-ink">{title}</h3>
        <div className="flex flex-wrap items-center gap-1.5">
          {isActive ? (
            <span className="rounded-full border border-navy bg-navy px-2.5 py-0.5 text-[11px] font-semibold text-gold-bright">
              Aktiv
            </span>
          ) : savedHasKey ? (
            <button
              type="button"
              onClick={onActivateThisProvider}
              className="rounded-full border border-bronze/40 bg-gold-soft/70 px-2.5 py-0.5 text-[11px] font-semibold text-ink transition-colors hover:bg-gold-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Als aktiv wählen
            </button>
          ) : null}
          <span className="rounded-full border border-hairline bg-surface px-2.5 py-0.5 text-[11px] text-ink-muted">
            {savedHasKey ? 'Key hinterlegt' : 'Kein Key'}
          </span>
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor={keyInputId}
          className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted"
        >
          {keyLabel}
        </label>
        <div className="flex items-center gap-2">
          <input
            id={keyInputId}
            type={showKey ? 'text' : 'password'}
            value={apiKey}
            onChange={(event) => onApiKeyChange(event.target.value)}
            autoComplete="off"
            spellCheck={false}
            placeholder="API-Key eingeben"
            className="min-h-12 min-w-0 flex-1 rounded-xl border border-hairline bg-surface px-4 py-2.5 text-base text-ink placeholder:text-ink-muted/70 focus:border-bronze focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-bronze"
          />
          <button
            type="button"
            aria-label={showKey ? `${keyLabel} verbergen` : `${keyLabel} anzeigen`}
            aria-pressed={showKey}
            onClick={onToggleShowKey}
            className="flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-xl border border-hairline bg-surface text-ink-muted transition-colors hover:bg-stone-subtle hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
          >
            {showKey ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mismatchMessage ? (
        <div
          role="alert"
          className="space-y-2 rounded-xl border border-[#8c2d23]/25 bg-[#fdf3f2] p-3 text-xs leading-relaxed text-[#8c2d23]"
        >
          <div className="flex items-start gap-2">
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              aria-hidden="true"
            />
            <p className="min-w-0">{mismatchMessage}</p>
          </div>
          {showQuickSwitch ? (
            <button
              type="button"
              onClick={onSwitchToOtherProvider}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-[#8c2d23]/30 bg-surface px-3 py-2 text-xs font-semibold text-[#8c2d23] transition-colors hover:bg-[#fae4e1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
            >
              {switchTargetLabel}
            </button>
          ) : null}
        </div>
      ) : null}

      <button
        type="button"
        onClick={onLoadModels}
        disabled={loadState.loading}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-navy/20 bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-gold/60 hover:bg-gold-soft/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-wait disabled:opacity-60"
      >
        {loadState.loading ? (
          <Loader2
            className="h-4 w-4 shrink-0 animate-spin text-bronze"
            aria-hidden="true"
          />
        ) : (
          <RefreshCw
            className="h-4 w-4 shrink-0 text-bronze"
            aria-hidden="true"
          />
        )}
        <span>Modelle laden / Verbindung testen</span>
      </button>

      {loadState.statusMessage ? (
        <p
          role="status"
          className="flex items-start gap-2 rounded-xl border border-gold/40 bg-gold-soft/60 px-3 py-2.5 text-xs leading-relaxed text-ink"
        >
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0 text-bronze"
            aria-hidden="true"
          />
          <span>{loadState.statusMessage}</span>
        </p>
      ) : null}

      {loadState.errorMessage ? (
        <div
          role="alert"
          className="space-y-1.5 rounded-xl border border-[#8c2d23]/25 bg-[#fdf3f2] px-3 py-2.5 text-xs leading-relaxed text-[#8c2d23]"
        >
          <p className="font-medium">{loadState.errorMessage}</p>
          {loadState.apiDetail ? (
            <p className="break-words text-[11px] text-[#8c2d23]/85">
              API-Meldung: {loadState.apiDetail}
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="space-y-1.5">
        <label
          htmlFor={modelSelectId}
          className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted"
        >
          {provider === 'gemini' ? 'Gemini Modellauswahl' : 'OpenRouter Modellauswahl'}
        </label>
        <select
          id={modelSelectId}
          value={selectMode.selectValue}
          onChange={(event) => onModelSelectChange(event.target.value)}
          className="chronos-select min-h-12 w-full rounded-xl border border-hairline bg-surface px-4 py-2.5 text-sm font-medium text-ink focus:border-bronze focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-bronze"
        >
          <option value={AUTO_MODEL_ID}>Automatisch (empfohlen)</option>
          {loadState.models.map((model) => (
            <option key={model.id} value={model.id}>
              {model.displayName}
              {model.isFree ? ' (kostenlos)' : ''} — {model.id}
            </option>
          ))}
          <option value={CUSTOM_MODEL_OPTION}>
            Eigene Modell-ID (Experten-Modus)
          </option>
        </select>
        {autoMode ? (
          <p className="text-[11px] leading-relaxed text-ink-muted">
            Chronos fragt die verfügbaren Modelle deines Anbieters automatisch
            ab und wählt ein passendes Chat-Modell.
          </p>
        ) : null}
      </div>

      {selectMode.showCustomInput ? (
        <div className="space-y-1.5">
          <label
            htmlFor={customModelInputId}
            className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-muted"
          >
            {provider === 'gemini' ? 'Gemini Modell-ID' : 'OpenRouter Modell-ID'}
          </label>
          <input
            id={customModelInputId}
            type="text"
            value={isAutoModelId(modelId) ? '' : modelId}
            onChange={(event) => onCustomModelChange(event.target.value)}
            autoComplete="off"
            spellCheck={false}
            placeholder={customPlaceholder}
            className="min-h-12 w-full rounded-xl border border-hairline bg-surface px-4 py-2.5 text-base text-ink placeholder:text-ink-muted/70 focus:border-bronze focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-bronze"
          />
        </div>
      ) : null}

      <button
        type="submit"
        className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-hairline bg-stone-subtle px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-hairline/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
      >
        {saveButtonLabel}
      </button>

      {savedNotice ? (
        <p role="status" className="text-sm text-bronze">
          {savedNotice}
        </p>
      ) : null}
    </form>
  );
}

export function AiSettingsPanel({
  settings,
  onChangeProvider,
  onSaveOpenRouter,
  onSaveGemini,
  onClearSecrets,
  fetchImpl,
}: AiSettingsPanelProps) {
  const [geminiApiKey, setGeminiApiKey] = useState(settings.gemini.apiKey);
  const [geminiModelId, setGeminiModelId] = useState(settings.gemini.modelId);
  const [geminiUseCustom, setGeminiUseCustom] = useState(false);
  const [showGeminiKey, setShowGeminiKey] = useState(false);
  const [geminiSavedNotice, setGeminiSavedNotice] = useState<string | null>(
    null,
  );
  const [geminiLoadState, setGeminiLoadState] = useState<ModelLoadState>(
    createInitialModelLoadState,
  );

  const [openRouterApiKey, setOpenRouterApiKey] = useState(
    settings.openrouter.apiKey,
  );
  const [openRouterModelId, setOpenRouterModelId] = useState(
    settings.openrouter.modelId,
  );
  const [openRouterUseCustom, setOpenRouterUseCustom] = useState(false);
  const [showOpenRouterKey, setShowOpenRouterKey] = useState(false);
  const [openRouterSavedNotice, setOpenRouterSavedNotice] = useState<
    string | null
  >(null);
  const [openRouterLoadState, setOpenRouterLoadState] =
    useState<ModelLoadState>(createInitialModelLoadState);

  const [isConfirmingClear, setIsConfirmingClear] = useState(false);
  const [clearedNotice, setClearedNotice] = useState(false);
  const autoLoadedRef = useRef<{ gemini: boolean; openrouter: boolean }>({
    gemini: false,
    openrouter: false,
  });

  useEffect(() => {
    setGeminiApiKey(settings.gemini.apiKey);
    setGeminiModelId(settings.gemini.modelId);
  }, [settings.gemini.apiKey, settings.gemini.modelId]);

  useEffect(() => {
    setOpenRouterApiKey(settings.openrouter.apiKey);
    setOpenRouterModelId(settings.openrouter.modelId);
  }, [settings.openrouter.apiKey, settings.openrouter.modelId]);

  const loadModelsForProvider = useCallback(
    async (provider: AiProvider, key: string, silent: boolean) => {
      const setState =
        provider === 'gemini' ? setGeminiLoadState : setOpenRouterLoadState;

      if (!silent) {
        setState((prev) => ({
          ...prev,
          loading: true,
          statusMessage: null,
          errorMessage: null,
          apiDetail: null,
        }));
      }

      try {
        const models = await fetchAvailableModels({
          provider,
          apiKey: key,
          fetchImpl,
        });
        const cachedModelId = getResolvedAutoModel(provider, key);
        const picked =
          (cachedModelId
            ? models.find((model) => model.id === cachedModelId)
            : null) ?? selectPreferredAutoModel(provider, models);
        const autoLabel = picked ? ` · Auto wählt: ${picked.displayName}` : '';
        setState({
          loading: false,
          models,
          statusMessage: `Verbindung erfolgreich · ${models.length} ${
            models.length === 1 ? 'Modell' : 'Modelle'
          } geladen${autoLabel}`,
          errorMessage: null,
          apiDetail: null,
        });
      } catch (error) {
        if (silent) {
          return;
        }
        if (error instanceof AiClientError) {
          setState((prev) => ({
            ...prev,
            loading: false,
            statusMessage: null,
            errorMessage: error.message,
            apiDetail: error.apiDetail ?? null,
          }));
        } else {
          setState((prev) => ({
            ...prev,
            loading: false,
            statusMessage: null,
            errorMessage:
              'Modelle konnten nicht geladen werden. Bitte prüfe Verbindung und API-Key.',
            apiDetail: null,
          }));
        }
      }
    },
    [fetchImpl],
  );

  useEffect(() => {
    const isOnline =
      typeof navigator === 'undefined' || navigator.onLine !== false;
    if (!isOnline) {
      return;
    }

    const gKey = settings.gemini.apiKey.trim();
    if (
      !autoLoadedRef.current.gemini &&
      gKey.length > 0 &&
      detectProviderKeyMismatch('gemini', gKey) === null
    ) {
      autoLoadedRef.current.gemini = true;
      void loadModelsForProvider('gemini', gKey, true);
    }

    const orKey = settings.openrouter.apiKey.trim();
    if (
      !autoLoadedRef.current.openrouter &&
      orKey.length > 0 &&
      detectProviderKeyMismatch('openrouter', orKey) === null
    ) {
      autoLoadedRef.current.openrouter = true;
      void loadModelsForProvider('openrouter', orKey, true);
    }
  }, [
    loadModelsForProvider,
    settings.gemini.apiKey,
    settings.openrouter.apiKey,
  ]);

  const handleGeminiSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextConfig: GeminiConfig = {
      apiKey: geminiApiKey.trim(),
      modelId: resolveSavedModelId(
        'gemini',
        geminiUseCustom,
        geminiModelId,
        geminiModelId,
      ),
    };
    const otherSavedKey = settings.openrouter.apiKey.trim();
    const shouldActivate =
      nextConfig.apiKey.length > 0 &&
      otherSavedKey.length === 0 &&
      settings.activeProvider !== 'gemini';
    onSaveGemini(nextConfig);
    if (shouldActivate) {
      onChangeProvider('gemini');
    }
    setGeminiApiKey(nextConfig.apiKey);
    setGeminiModelId(nextConfig.modelId);
    setGeminiSavedNotice(
      shouldActivate
        ? 'Google-Gemini-Einstellungen gespeichert und als aktiver Anbieter gewählt.'
        : 'Google-Gemini-Einstellungen gespeichert.',
    );
    setClearedNotice(false);
  };

  const handleOpenRouterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextConfig: OpenRouterConfig = {
      apiKey: openRouterApiKey.trim(),
      modelId: resolveSavedModelId(
        'openrouter',
        openRouterUseCustom,
        openRouterModelId,
        openRouterModelId,
      ),
    };
    const otherSavedKey = settings.gemini.apiKey.trim();
    const shouldActivate =
      nextConfig.apiKey.length > 0 &&
      otherSavedKey.length === 0 &&
      settings.activeProvider !== 'openrouter';
    onSaveOpenRouter(nextConfig);
    if (shouldActivate) {
      onChangeProvider('openrouter');
    }
    setOpenRouterApiKey(nextConfig.apiKey);
    setOpenRouterModelId(nextConfig.modelId);
    setOpenRouterSavedNotice(
      shouldActivate
        ? 'OpenRouter-Einstellungen gespeichert und als aktiver Anbieter gewählt.'
        : 'OpenRouter-Einstellungen gespeichert.',
    );
    setClearedNotice(false);
  };

  const handleConfirmClear = () => {
    onClearSecrets();
    setGeminiApiKey('');
    setOpenRouterApiKey('');
    setGeminiLoadState(createInitialModelLoadState());
    setOpenRouterLoadState(createInitialModelLoadState());
    setGeminiSavedNotice(null);
    setOpenRouterSavedNotice(null);
    setIsConfirmingClear(false);
    setClearedNotice(true);
    autoLoadedRef.current = { gemini: false, openrouter: false };
  };

  const geminiHasKey = settings.gemini.apiKey.trim().length > 0;
  const openRouterHasKey = settings.openrouter.apiKey.trim().length > 0;
  const activeLabel =
    settings.activeProvider === 'gemini' ? 'Google Gemini API' : 'OpenRouter';
  const activeHasKey =
    settings.activeProvider === 'gemini' ? geminiHasKey : openRouterHasKey;
  const otherProvider: AiProvider =
    settings.activeProvider === 'gemini' ? 'openrouter' : 'gemini';
  const otherLabel =
    otherProvider === 'gemini' ? 'Google Gemini API' : 'OpenRouter';
  const otherHasKey =
    otherProvider === 'gemini' ? geminiHasKey : openRouterHasKey;

  return (
    <section
      aria-labelledby="ai-settings-heading"
      className="space-y-6 overflow-x-clip rounded-2xl border border-hairline bg-surface p-5 shadow-[0_4px_18px_rgba(18,24,38,0.06)]"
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
              'flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
              settings.activeProvider === 'gemini'
                ? 'border-navy bg-navy text-gold-bright shadow-xs'
                : 'border-hairline bg-paper text-ink-muted hover:text-ink',
            ].join(' ')}
          >
            <span
              aria-hidden="true"
              className={[
                'h-2 w-2 shrink-0 rounded-full',
                settings.activeProvider === 'gemini'
                  ? 'bg-gold-bright'
                  : 'bg-hairline',
              ].join(' ')}
            />
            Google Gemini API
          </button>
          <button
            type="button"
            aria-pressed={settings.activeProvider === 'openrouter'}
            onClick={() => onChangeProvider('openrouter')}
            className={[
              'flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
              settings.activeProvider === 'openrouter'
                ? 'border-navy bg-navy text-gold-bright shadow-xs'
                : 'border-hairline bg-paper text-ink-muted hover:text-ink',
            ].join(' ')}
          >
            <span
              aria-hidden="true"
              className={[
                'h-2 w-2 shrink-0 rounded-full',
                settings.activeProvider === 'openrouter'
                  ? 'bg-gold-bright'
                  : 'bg-hairline',
              ].join(' ')}
            />
            OpenRouter
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-hairline bg-paper px-3.5 py-2.5 text-xs">
          <p className="min-w-0 text-ink-muted">
            Aktiv:{' '}
            <span className="font-semibold text-ink">{activeLabel}</span> ·{' '}
            {activeHasKey ? (
              <span className="font-medium text-bronze">Key hinterlegt</span>
            ) : (
              <span className="font-medium text-[#8c2d23]">Kein Key</span>
            )}
          </p>
          {!activeHasKey && otherHasKey ? (
            <button
              type="button"
              onClick={() => onChangeProvider(otherProvider)}
              className="inline-flex min-h-10 items-center rounded-lg border border-navy/25 bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-gold/60 hover:bg-gold-soft/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Zu {otherLabel} wechseln
            </button>
          ) : null}
        </div>
      </fieldset>

      <ProviderConfigCard
        provider="gemini"
        title="Google Gemini API"
        keyLabel="Gemini API-Key"
        keyInputId="ai-gemini-key"
        modelSelectId="ai-gemini-model-select"
        customModelInputId="ai-gemini-model"
        customPlaceholder="z. B. gemini-2.5-flash"
        saveButtonLabel="Gemini-Einstellungen speichern"
        isActive={settings.activeProvider === 'gemini'}
        savedHasKey={geminiHasKey}
        apiKey={geminiApiKey}
        modelId={geminiModelId}
        useCustomMode={geminiUseCustom}
        showKey={showGeminiKey}
        savedNotice={geminiSavedNotice}
        loadState={geminiLoadState}
        onApiKeyChange={(nextValue) => {
          setGeminiApiKey(nextValue);
          setGeminiSavedNotice(null);
        }}
        onToggleShowKey={() => setShowGeminiKey((prev) => !prev)}
        onModelSelectChange={(nextValue) => {
          if (nextValue === CUSTOM_MODEL_OPTION) {
            setGeminiUseCustom(true);
            setGeminiModelId('');
          } else {
            setGeminiUseCustom(false);
            setGeminiModelId(nextValue);
          }
          setGeminiSavedNotice(null);
        }}
        onCustomModelChange={(nextValue) => {
          setGeminiUseCustom(true);
          setGeminiModelId(nextValue);
          setGeminiSavedNotice(null);
        }}
        onLoadModels={() => {
          void loadModelsForProvider('gemini', geminiApiKey, false);
        }}
        onActivateThisProvider={() => onChangeProvider('gemini')}
        onSwitchToOtherProvider={() => onChangeProvider('openrouter')}
        onSubmit={handleGeminiSubmit}
      />

      <ProviderConfigCard
        provider="openrouter"
        title="OpenRouter"
        keyLabel="OpenRouter API-Key"
        keyInputId="ai-openrouter-key"
        modelSelectId="ai-openrouter-model-select"
        customModelInputId="ai-openrouter-model"
        customPlaceholder="z. B. google/gemini-2.5-flash"
        saveButtonLabel="OpenRouter-Einstellungen speichern"
        isActive={settings.activeProvider === 'openrouter'}
        savedHasKey={openRouterHasKey}
        apiKey={openRouterApiKey}
        modelId={openRouterModelId}
        useCustomMode={openRouterUseCustom}
        showKey={showOpenRouterKey}
        savedNotice={openRouterSavedNotice}
        loadState={openRouterLoadState}
        onApiKeyChange={(nextValue) => {
          setOpenRouterApiKey(nextValue);
          setOpenRouterSavedNotice(null);
        }}
        onToggleShowKey={() => setShowOpenRouterKey((prev) => !prev)}
        onModelSelectChange={(nextValue) => {
          if (nextValue === CUSTOM_MODEL_OPTION) {
            setOpenRouterUseCustom(true);
            setOpenRouterModelId('');
          } else {
            setOpenRouterUseCustom(false);
            setOpenRouterModelId(nextValue);
          }
          setOpenRouterSavedNotice(null);
        }}
        onCustomModelChange={(nextValue) => {
          setOpenRouterUseCustom(true);
          setOpenRouterModelId(nextValue);
          setOpenRouterSavedNotice(null);
        }}
        onLoadModels={() => {
          void loadModelsForProvider('openrouter', openRouterApiKey, false);
        }}
        onActivateThisProvider={() => onChangeProvider('openrouter')}
        onSwitchToOtherProvider={() => onChangeProvider('gemini')}
        onSubmit={handleOpenRouterSubmit}
      />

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
