import { AUTO_MODEL_ID } from '../../storage/index.ts';
import type { AiProvider, AiSettings } from '../../types/index.ts';
import { buildSystemPrompt } from './prompts.ts';
import type {
  AiChatContext,
  AiChatMessage,
  AiChatMode,
  AiErrorCode,
  AiModelOption,
} from './types.ts';

const OPENROUTER_CHAT_ENDPOINT = 'https://openrouter.ai/api/v1/chat/completions';
const OPENROUTER_MODELS_ENDPOINT = 'https://openrouter.ai/api/v1/models';
const GEMINI_API_BASE =
  'https://generativelanguage.googleapis.com/v1beta/models';
const REQUEST_TEMPERATURE = 0.4;
const MAX_API_DETAIL_LENGTH = 180;
const MAX_AUTO_FALLBACK_ATTEMPTS = 3;

const GEMINI_EXCLUDED_MODEL_RE =
  /(?:embedding|aqa|imagen|veo|tts|native-audio|image-generation|-image\b|robotics|computer-use|bisection|live|deep-research|nano-banana)/i;
const OPENROUTER_EXCLUDED_MODEL_RE =
  /(?:embed|rerank|whisper|tts|moderation|dall-e|imagen|flux|stable-diffusion|midjourney)/i;
const OPENROUTER_OMIT_TEMPERATURE_RE =
  /^(?:openrouter\/(?:auto|free|bodybuilder))$|(?:^|\/)(?:o1|o3|o4|gpt-5)(?:-|$)/i;
const REPLACEMENT_HINT_RE =
  /(?:update your code to use|please use|use|switch to|migrate to|replaced by)\s+[`"']?(?:models\/)?([a-z0-9][a-z0-9._/-]{2,80})[`"']?/i;

const OPENROUTER_DYNAMIC_PREFERRED_ORDER: readonly string[] = [
  'openrouter/auto',
];

interface CachedModelList {
  models: AiModelOption[];
  selectedId: string;
  verifiedWorking?: boolean;
}

const modelCache = new Map<string, CachedModelList>();

export interface AiClientErrorOptions {
  status?: number;
  retryAfterSeconds?: number;
  apiDetail?: string;
}

export class AiClientError extends Error {
  readonly code: AiErrorCode;
  readonly status?: number;
  readonly retryAfterSeconds?: number;
  readonly apiDetail?: string;

  constructor(
    code: AiErrorCode,
    message: string,
    options: AiClientErrorOptions = {},
  ) {
    super(message);
    this.name = 'AiClientError';
    this.code = code;
    this.status = options.status;
    this.retryAfterSeconds = options.retryAfterSeconds;
    this.apiDetail = options.apiDetail;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export interface FetchAvailableModelsParams {
  provider: AiProvider;
  apiKey: string;
  fetchImpl?: typeof fetch;
  signal?: AbortSignal;
}

export interface SendAiChatRequestParams {
  settings: AiSettings;
  mode: AiChatMode;
  context: AiChatContext;
  messages: readonly Pick<AiChatMessage, 'role' | 'content'>[];
  fetchImpl?: typeof fetch;
  signal?: AbortSignal;
  onModelResolved?: (modelId: string) => void;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNavigatorOffline(): boolean {
  return typeof navigator !== 'undefined' && navigator.onLine === false;
}

function isAbortError(error: unknown): boolean {
  return (
    (error instanceof DOMException && error.name === 'AbortError') ||
    (error instanceof Error && error.name === 'AbortError')
  );
}

function fnv1aHash(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

function getCacheKey(provider: AiProvider, apiKey: string): string {
  return `${provider}:${fnv1aHash(apiKey.trim())}`;
}

export function clearAiModelCache(): void {
  modelCache.clear();
}

export function getResolvedAutoModel(
  provider: AiProvider,
  rawApiKey: string,
): string | null {
  const apiKey = rawApiKey.trim();
  if (apiKey.length === 0) {
    return null;
  }
  return modelCache.get(getCacheKey(provider, apiKey))?.selectedId ?? null;
}

export function isAutoModelId(modelId: string): boolean {
  const normalized = modelId.trim().toLowerCase();
  return normalized.length === 0 || normalized === AUTO_MODEL_ID;
}

export function normalizeGeminiModelId(rawModelId: string): string {
  return rawModelId.trim().replace(/^(?:models\/)+/i, '').trim();
}

export function detectProviderKeyMismatch(
  provider: AiProvider,
  rawApiKey: string,
): string | null {
  const apiKey = rawApiKey.trim();
  if (apiKey.length === 0) {
    return null;
  }

  if (provider === 'gemini') {
    if (/^sk-or-/i.test(apiKey)) {
      return 'Dieser Key beginnt mit „sk-or-“ und gehört zu OpenRouter. Bitte wechsle oben auf den Anbieter OpenRouter.';
    }
    if (/^sk-(?!or-)/i.test(apiKey)) {
      return 'Dieser Key beginnt mit „sk-“ und passt nicht zur Google Gemini API. Bitte prüfe den gewählten Anbieter.';
    }
  }

  if (provider === 'openrouter') {
    if (/^AIza/i.test(apiKey)) {
      return 'Dieser Key beginnt mit „AIza“ und gehört zur Google Gemini API. Bitte wechsle oben auf den Anbieter Google Gemini API.';
    }
    if (/^AQ\./i.test(apiKey)) {
      return 'Dieser Key beginnt mit „AQ.“ (Google / Vertex AI) und gehört nicht zu OpenRouter. Bitte prüfe den gewählten Anbieter.';
    }
  }

  return null;
}

function replaceCaseInsensitive(
  source: string,
  secret: string,
  replacement: string,
): string {
  if (secret.length === 0) {
    return source;
  }
  const escaped = secret.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return source.replace(new RegExp(escaped, 'gi'), replacement);
}

export function sanitizeApiDetail(
  rawText: string | undefined,
  apiKey: string,
): string | undefined {
  if (!rawText) {
    return undefined;
  }

  let candidate = rawText.trim();
  if (candidate.length === 0) {
    return undefined;
  }

  try {
    const parsed: unknown = JSON.parse(candidate);
    if (isRecord(parsed)) {
      if (isRecord(parsed.error) && typeof parsed.error.message === 'string') {
        candidate = parsed.error.message;
      } else if (typeof parsed.error === 'string') {
        candidate = parsed.error;
      } else if (typeof parsed.message === 'string') {
        candidate = parsed.message;
      }
    }
  } catch {
    // Plain-Text-Fehlermeldung unverändert weiterverarbeiten.
  }

  const trimmedKey = apiKey.trim();
  let sanitized = replaceCaseInsensitive(candidate, trimmedKey, '[REDACTED]');
  sanitized = sanitized
    .replace(/Bearer\s+\S+/gi, 'Bearer [REDACTED]')
    .replace(/sk-or-[A-Za-z0-9_-]+/gi, '[REDACTED]')
    .replace(/AIza[A-Za-z0-9_-]+/g, '[REDACTED]')
    .replace(/AQ\.[A-Za-z0-9._-]+/g, '[REDACTED]')
    .replace(/\s+/g, ' ')
    .trim();

  if (sanitized.length === 0) {
    return undefined;
  }

  if (sanitized.length > MAX_API_DETAIL_LENGTH) {
    return `${sanitized.slice(0, MAX_API_DETAIL_LENGTH - 1).trimEnd()}…`;
  }

  return sanitized;
}

async function extractErrorDetailFromResponse(
  response: Response,
  apiKey: string,
): Promise<string | undefined> {
  try {
    const text = await response.text();
    return sanitizeApiDetail(text, apiKey);
  } catch {
    return undefined;
  }
}

function parseRetryAfterSeconds(headers: Headers): number | undefined {
  const raw = headers.get('retry-after');
  if (!raw) {
    return undefined;
  }
  const trimmed = raw.trim();
  if (!/^\d+(?:\.\d+)?$/.test(trimmed)) {
    return undefined;
  }
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed) || parsed < 0) {
    return undefined;
  }
  return parsed;
}

function buildMissingKeyMessage(provider: AiProvider): string {
  const providerLabel =
    provider === 'openrouter' ? 'OpenRouter' : 'Google Gemini';
  return `Kein API-Key für ${providerLabel} hinterlegt. Bitte trage deinen Key in den KI-Einstellungen ein.`;
}

function isModelNotFoundOrDeprecated(
  status: number,
  apiDetail?: string,
): boolean {
  if (
    apiDetail &&
    /api key not valid|invalid api key|permission denied/i.test(apiDetail)
  ) {
    return false;
  }
  if (status === 404) {
    return true;
  }
  if (!apiDetail) {
    return false;
  }
  return /(?:not found|deprecated|unsupported|no longer(?:\s+available)?|not available to new users|unknown model|invalid model|not a valid model|no endpoints found|model is not available|not supported for generatecontent|has been retired|is discontinued)/i.test(
    apiDetail,
  );
}

export function extractSuggestedReplacementModel(
  provider: AiProvider,
  apiDetail?: string,
): string | null {
  if (!apiDetail) {
    return null;
  }
  const match = REPLACEMENT_HINT_RE.exec(apiDetail);
  const raw = match?.[1]?.replace(/[.,;:)']+$/, '').trim() ?? '';
  if (raw.length === 0) {
    return null;
  }
  const normalized =
    provider === 'gemini' ? normalizeGeminiModelId(raw) : raw;
  return normalized.length > 0 ? normalized : null;
}

function mapHttpError(
  provider: AiProvider,
  status: number,
  headers: Headers,
  apiDetail?: string,
  apiKey = '',
): AiClientError {
  if (
    provider === 'gemini' &&
    (status === 400 || status === 401 || status === 403) &&
    /^AQ\./i.test(apiKey.trim())
  ) {
    return new AiClientError(
      status === 400 ? 'bad_request' : 'unauthorized',
      'API-Key wurde von generativelanguage.googleapis.com abgelehnt. Hinweis: Keys mit „AQ.“ stammen meist aus dem Vertex AI Express Mode und funktionieren nicht direkt im Browser. Nutze bitte einen kostenlosen Google-AI-Studio-Key („AIza…“) oder OpenRouter („sk-or-…“).',
      { status, apiDetail },
    );
  }

  if (status === 400) {
    return new AiClientError(
      'bad_request',
      'Ungültige Anfrage – prüfe bitte Modell-ID und Eingabe.',
      { status, apiDetail },
    );
  }

  if (status === 401 || status === 403) {
    return new AiClientError(
      'unauthorized',
      'API-Key ungültig oder nicht berechtigt.',
      { status, apiDetail },
    );
  }

  if (status === 402) {
    const message =
      provider === 'openrouter'
        ? 'Guthaben bei OpenRouter aufgebraucht. Bitte lade dein Konto auf – es erfolgt kein automatischer Neuversuch.'
        : 'Für diese Google-Gemini-Anfrage ist ein aktives Guthaben oder Abrechnungskonto erforderlich – es erfolgt kein automatischer Neuversuch.';
    return new AiClientError('payment_required', message, {
      status,
      apiDetail,
    });
  }

  if (status === 429) {
    const retryAfterSeconds = parseRetryAfterSeconds(headers);
    const message =
      retryAfterSeconds !== undefined
        ? `Zu viele Anfragen in kurzer Zeit. Bitte warte ${Math.ceil(retryAfterSeconds)} Sekunden – es erfolgt kein automatischer Neuversuch.`
        : 'Zu viele Anfragen in kurzer Zeit. Bitte warte einen Moment – es erfolgt kein automatischer Neuversuch.';
    return new AiClientError('rate_limit', message, {
      status,
      retryAfterSeconds,
      apiDetail,
    });
  }

  if (status >= 500) {
    return new AiClientError(
      'service_unavailable',
      'Der KI-Dienst ist vorübergehend nicht erreichbar. Bitte versuche es später erneut.',
      { status, apiDetail },
    );
  }

  return new AiClientError(
    'bad_request',
    'Ungültige Anfrage – prüfe bitte Modell-ID und Eingabe.',
    { status, apiDetail },
  );
}

interface GeminiModelScore {
  familyRank: number;
  isStable: number;
  major: number;
  minor: number;
  isLatestAlias: number;
  tierRank: number;
  isSnapshot: number;
}

function scoreGeminiModel(id: string): GeminiModelScore {
  const lower = id.toLowerCase();
  const isGemini = lower.startsWith('gemini-');
  const familyRank = isGemini ? 0 : 1;

  const isUnstable = /(?:preview|exp|experimental|alpha|beta)/i.test(lower);
  const isSnapshot = /(?:-\d{2}-\d{2}\b|-\d{3}\b|-\d{4}-\d{2}-\d{2}\b)/.test(
    lower,
  );
  const isLatestAlias = /-latest$/.test(lower);

  const versionMatch = /^gemini-(\d+)(?:\.(\d+))?(?:-|$)/.exec(lower);
  const major = versionMatch ? Number(versionMatch[1]) : 0;
  const minor = versionMatch && versionMatch[2] ? Number(versionMatch[2]) : 0;

  let tierRank = 3;
  if (lower.includes('flash') && !lower.includes('lite')) {
    tierRank = 0;
  } else if (lower.includes('flash-lite')) {
    tierRank = 1;
  } else if (lower.includes('pro')) {
    tierRank = 2;
  }

  return {
    familyRank,
    isStable: isUnstable ? 1 : 0,
    major,
    minor,
    isLatestAlias: isLatestAlias ? 1 : 0,
    tierRank,
    isSnapshot: isSnapshot ? 1 : 0,
  };
}

function compareGeminiModels(a: AiModelOption, b: AiModelOption): number {
  const sa = scoreGeminiModel(a.id);
  const sb = scoreGeminiModel(b.id);

  if (sa.familyRank !== sb.familyRank) {
    return sa.familyRank - sb.familyRank;
  }
  if (sa.isStable !== sb.isStable) {
    return sa.isStable - sb.isStable;
  }
  if (sa.major !== sb.major) {
    return sb.major - sa.major;
  }
  if (sa.minor !== sb.minor) {
    return sb.minor - sa.minor;
  }
  if (sa.isSnapshot !== sb.isSnapshot) {
    return sa.isSnapshot - sb.isSnapshot;
  }
  if (sa.tierRank !== sb.tierRank) {
    return sa.tierRank - sb.tierRank;
  }
  if (sa.isLatestAlias !== sb.isLatestAlias) {
    return sa.isLatestAlias - sb.isLatestAlias;
  }
  return a.id.localeCompare(b.id);
}

function scoreOpenRouterModel(model: AiModelOption): number {
  const lower = model.id.toLowerCase();
  if (OPENROUTER_DYNAMIC_PREFERRED_ORDER.includes(lower)) {
    return 0;
  }
  if (model.isFree) {
    return 10;
  }
  if (/(?:flash|mini|haiku)/.test(lower) && !/(?:preview|exp)/.test(lower)) {
    return 20;
  }
  if (/(?:sonnet|gpt-4|gemini|llama|mistral|deepseek)/.test(lower)) {
    return 30;
  }
  return 50;
}

function compareOpenRouterModels(a: AiModelOption, b: AiModelOption): number {
  const scoreDiff = scoreOpenRouterModel(a) - scoreOpenRouterModel(b);
  if (scoreDiff !== 0) {
    return scoreDiff;
  }
  return b.id.localeCompare(a.id);
}

function parseGeminiModels(payload: unknown): AiModelOption[] {
  if (!isRecord(payload) || !Array.isArray(payload.models)) {
    return [];
  }

  const allGenerateContent: AiModelOption[] = [];
  const seen = new Set<string>();

  for (const item of payload.models) {
    if (!isRecord(item) || typeof item.name !== 'string') {
      continue;
    }
    const methods = item.supportedGenerationMethods;
    if (!Array.isArray(methods) || !methods.includes('generateContent')) {
      continue;
    }

    const id = normalizeGeminiModelId(item.name);
    if (id.length === 0 || seen.has(id)) {
      continue;
    }
    seen.add(id);

    const displayName =
      typeof item.displayName === 'string' && item.displayName.trim().length > 0
        ? item.displayName.trim()
        : id;
    allGenerateContent.push({ id, displayName });
  }

  const chatCandidates = allGenerateContent.filter(
    (model) => !GEMINI_EXCLUDED_MODEL_RE.test(model.id),
  );
  const result = chatCandidates.length > 0 ? chatCandidates : allGenerateContent;

  return [...result].sort(compareGeminiModels);
}

function parseOpenRouterModels(payload: unknown): AiModelOption[] {
  if (!isRecord(payload) || !Array.isArray(payload.data)) {
    return [];
  }

  const models: AiModelOption[] = [];
  const seen = new Set<string>();

  for (const item of payload.data) {
    if (!isRecord(item) || typeof item.id !== 'string') {
      continue;
    }
    const id = item.id.trim();
    if (id.length === 0 || seen.has(id)) {
      continue;
    }
    if (OPENROUTER_EXCLUDED_MODEL_RE.test(id)) {
      continue;
    }

    if (isRecord(item.architecture)) {
      const outputModalities = item.architecture.output_modalities;
      const modality = item.architecture.modality;
      if (Array.isArray(outputModalities)) {
        if (!outputModalities.includes('text')) {
          continue;
        }
      } else if (typeof modality === 'string' && !modality.includes('->text')) {
        continue;
      }
    }

    seen.add(id);
    const displayName =
      typeof item.name === 'string' && item.name.trim().length > 0
        ? item.name.trim()
        : id;

    let isFree = id.toLowerCase().endsWith(':free');
    if (!isFree && isRecord(item.pricing)) {
      isFree =
        String(item.pricing.prompt ?? '') === '0' &&
        String(item.pricing.completion ?? '') === '0';
    }

    models.push({ id, displayName, isFree });
  }

  return [...models].sort(compareOpenRouterModels);
}

/**
 * Einzige Auswahl-Funktion für Vorschau (AiSettingsPanel) und echten Request (aiClient).
 * Wählt dynamisch aus der tatsächlich geladenen Modell-Liste ohne alte statische Favoriten.
 */
export function selectPreferredAutoModel(
  provider: AiProvider,
  models: readonly AiModelOption[],
  excludeIds?: ReadonlySet<string>,
): AiModelOption | null {
  const available = excludeIds
    ? models.filter((model) => !excludeIds.has(model.id))
    : [...models];

  if (available.length === 0) {
    return null;
  }

  const sorted = [...available].sort(
    provider === 'gemini' ? compareGeminiModels : compareOpenRouterModels,
  );
  return sorted[0] ?? null;
}

export async function fetchAvailableModels(
  params: FetchAvailableModelsParams,
): Promise<AiModelOption[]> {
  const { provider, fetchImpl, signal } = params;
  const apiKey = params.apiKey.trim();

  if (apiKey.length === 0) {
    throw new AiClientError('missing_key', buildMissingKeyMessage(provider));
  }

  const mismatchMessage = detectProviderKeyMismatch(provider, apiKey);
  if (mismatchMessage) {
    throw new AiClientError('provider_mismatch', mismatchMessage);
  }

  if (isNavigatorOffline()) {
    throw new AiClientError(
      'offline',
      'Du bist derzeit offline. Das Laden der Modell-Liste benötigt eine Internetverbindung.',
    );
  }

  const fetchFn = fetchImpl ?? globalThis.fetch;
  if (typeof fetchFn !== 'function') {
    throw new AiClientError(
      'network_error',
      'Verbindung zum KI-Dienst konnte in dieser Umgebung nicht aufgebaut werden.',
    );
  }

  const url =
    provider === 'openrouter' ? OPENROUTER_MODELS_ENDPOINT : GEMINI_API_BASE;
  const headers: Record<string, string> =
    provider === 'openrouter'
      ? {
          Authorization: `Bearer ${apiKey}`,
          'X-Title': 'Chronos',
        }
      : {
          'x-goog-api-key': apiKey,
        };

  let response: Response;
  try {
    response = await fetchFn(url, {
      method: 'GET',
      headers,
      ...(signal ? { signal } : {}),
    });
  } catch (error) {
    if (error instanceof AiClientError || isAbortError(error)) {
      throw error;
    }
    if (isNavigatorOffline()) {
      throw new AiClientError(
        'offline',
        'Du bist derzeit offline. Das Laden der Modell-Liste benötigt eine Internetverbindung.',
      );
    }
    throw new AiClientError(
      'network_error',
      'Verbindung zum KI-Dienst fehlgeschlagen. Bitte prüfe deine Internetverbindung.',
    );
  }

  if (!response.ok) {
    const apiDetail = await extractErrorDetailFromResponse(response, apiKey);
    throw mapHttpError(provider, response.status, response.headers, apiDetail, apiKey);
  }

  let jsonPayload: unknown;
  try {
    jsonPayload = await response.json();
  } catch {
    throw new AiClientError(
      'invalid_response',
      'Die Modell-Liste des KI-Dienstes konnte nicht gelesen werden.',
      { status: response.status },
    );
  }

  const models =
    provider === 'openrouter'
      ? parseOpenRouterModels(jsonPayload)
      : parseGeminiModels(jsonPayload);

  if (models.length === 0) {
    throw new AiClientError(
      'invalid_response',
      'Der KI-Dienst hat keine kompatiblen Chat-Modelle gemeldet.',
      { status: response.status },
    );
  }

  const cacheKey = getCacheKey(provider, apiKey);
  const existing = modelCache.get(cacheKey);
  const keepVerified =
    existing?.verifiedWorking === true &&
    models.some((model) => model.id === existing.selectedId);

  const selectedId = keepVerified
    ? existing.selectedId
    : selectPreferredAutoModel(provider, models)?.id;

  if (selectedId) {
    modelCache.set(cacheKey, {
      models,
      selectedId,
      verifiedWorking: keepVerified,
    });
  }

  return models;
}

function extractOpenRouterText(payload: unknown): string | null {
  if (!isRecord(payload) || !Array.isArray(payload.choices)) {
    return null;
  }
  const firstChoice: unknown = payload.choices[0];
  if (!isRecord(firstChoice) || !isRecord(firstChoice.message)) {
    return null;
  }
  const content = firstChoice.message.content;
  if (typeof content === 'string') {
    const trimmed = content.trim();
    return trimmed.length > 0 ? trimmed : null;
  }
  if (Array.isArray(content)) {
    const textParts: string[] = [];
    for (const part of content) {
      if (isRecord(part) && typeof part.text === 'string') {
        textParts.push(part.text);
      }
    }
    const joined = textParts.join('').trim();
    return joined.length > 0 ? joined : null;
  }
  return null;
}

function extractGeminiText(payload: unknown): string | null {
  if (!isRecord(payload) || !Array.isArray(payload.candidates)) {
    return null;
  }
  const firstCandidate: unknown = payload.candidates[0];
  if (
    !isRecord(firstCandidate) ||
    !isRecord(firstCandidate.content) ||
    !Array.isArray(firstCandidate.content.parts)
  ) {
    return null;
  }

  const textParts: string[] = [];
  for (const part of firstCandidate.content.parts) {
    if (isRecord(part) && typeof part.text === 'string') {
      textParts.push(part.text);
    }
  }
  const joined = textParts.join('').trim();
  return joined.length > 0 ? joined : null;
}

function resolveActiveRequestConfig(settings: AiSettings): {
  provider: AiProvider;
  apiKey: string;
  rawModelId: string;
} {
  if (settings.activeProvider === 'openrouter') {
    return {
      provider: 'openrouter',
      apiKey: settings.openrouter.apiKey.trim(),
      rawModelId: settings.openrouter.modelId.trim(),
    };
  }
  return {
    provider: 'gemini',
    apiKey: settings.gemini.apiKey.trim(),
    rawModelId: settings.gemini.modelId.trim(),
  };
}

function buildChatRequestBody(
  provider: AiProvider,
  model: string,
  systemPrompt: string,
  messages: readonly Pick<AiChatMessage, 'role' | 'content'>[],
): string {
  if (provider === 'openrouter') {
    const payload: Record<string, unknown> = {
      model,
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages.map((message) => ({
          role: message.role,
          content: message.content,
        })),
      ],
    };
    if (!OPENROUTER_OMIT_TEMPERATURE_RE.test(model)) {
      payload.temperature = REQUEST_TEMPERATURE;
    }
    return JSON.stringify(payload);
  }

  const isGemma = model.toLowerCase().startsWith('gemma');
  if (isGemma) {
    const contents = messages.map((message, index) => {
      const text =
        index === 0 && message.role === 'user'
          ? `${systemPrompt}\n\n${message.content}`
          : message.content;
      return {
        role: message.role === 'assistant' ? 'model' : 'user',
        parts: [{ text }],
      };
    });
    return JSON.stringify({
      contents,
      generationConfig: {
        temperature: REQUEST_TEMPERATURE,
      },
    });
  }

  return JSON.stringify({
    systemInstruction: {
      parts: [{ text: systemPrompt }],
    },
    contents: messages.map((message) => ({
      role: message.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: message.content }],
    })),
    generationConfig: {
      temperature: REQUEST_TEMPERATURE,
    },
  });
}

async function performChatPost(params: {
  provider: AiProvider;
  apiKey: string;
  model: string;
  systemPrompt: string;
  messages: readonly Pick<AiChatMessage, 'role' | 'content'>[];
  fetchFn: typeof fetch;
  signal?: AbortSignal;
}): Promise<
  | { ok: true; response: Response }
  | { ok: false; status: number; headers: Headers; apiDetail?: string }
> {
  const { provider, apiKey, model, systemPrompt, messages, fetchFn, signal } =
    params;

  const url =
    provider === 'openrouter'
      ? OPENROUTER_CHAT_ENDPOINT
      : `${GEMINI_API_BASE}/${encodeURIComponent(model)}:generateContent`;

  const headers: Record<string, string> =
    provider === 'openrouter'
      ? {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
          'X-Title': 'Chronos',
        }
      : {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        };

  const body = buildChatRequestBody(provider, model, systemPrompt, messages);

  let response: Response;
  try {
    response = await fetchFn(url, {
      method: 'POST',
      headers,
      body,
      ...(signal ? { signal } : {}),
    });
  } catch (error) {
    if (error instanceof AiClientError || isAbortError(error)) {
      throw error;
    }
    if (isNavigatorOffline()) {
      throw new AiClientError(
        'offline',
        'Du bist derzeit offline. Der KI-Chat benötigt eine Internetverbindung.',
      );
    }
    throw new AiClientError(
      'network_error',
      'Verbindung zum KI-Dienst fehlgeschlagen. Bitte prüfe deine Internetverbindung.',
    );
  }

  if (!response.ok) {
    const apiDetail = await extractErrorDetailFromResponse(response, apiKey);
    return {
      ok: false,
      status: response.status,
      headers: response.headers,
      apiDetail,
    };
  }

  return { ok: true, response };
}

function findMatchingModelId(
  models: readonly AiModelOption[],
  candidateId: string,
  triedIds: ReadonlySet<string>,
): string | null {
  const lower = candidateId.toLowerCase();
  const found = models.find(
    (model) => model.id.toLowerCase() === lower && !triedIds.has(model.id),
  );
  return found?.id ?? null;
}

export async function sendAiChatRequest(
  params: SendAiChatRequestParams,
): Promise<string> {
  const {
    settings,
    mode,
    context,
    messages,
    fetchImpl,
    signal,
    onModelResolved,
  } = params;
  const { provider, apiKey, rawModelId } = resolveActiveRequestConfig(settings);

  if (apiKey.length === 0) {
    throw new AiClientError('missing_key', buildMissingKeyMessage(provider));
  }

  const mismatchMessage = detectProviderKeyMismatch(provider, apiKey);
  if (mismatchMessage) {
    throw new AiClientError('provider_mismatch', mismatchMessage);
  }

  if (isNavigatorOffline()) {
    throw new AiClientError(
      'offline',
      'Du bist derzeit offline. Der KI-Chat benötigt eine Internetverbindung.',
    );
  }

  const fetchFn = fetchImpl ?? globalThis.fetch;
  if (typeof fetchFn !== 'function') {
    throw new AiClientError(
      'network_error',
      'Verbindung zum KI-Dienst konnte in dieser Umgebung nicht aufgebaut werden.',
    );
  }

  const isAuto = isAutoModelId(rawModelId);
  const cacheKey = getCacheKey(provider, apiKey);
  let resolvedModel: string;
  let availableModels: AiModelOption[] = [];
  let fetchedFreshList = false;

  if (isAuto) {
    const cached = modelCache.get(cacheKey);
    if (cached?.selectedId) {
      resolvedModel = cached.selectedId;
      availableModels = cached.models;
    } else {
      const models = await fetchAvailableModels({
        provider,
        apiKey,
        fetchImpl: fetchFn,
        signal,
      });
      fetchedFreshList = true;
      availableModels = models;
      const picked = selectPreferredAutoModel(provider, models);
      if (!picked) {
        throw new AiClientError(
          'invalid_response',
          'Es konnte kein passendes Modell automatisch ausgewählt werden.',
        );
      }
      resolvedModel = picked.id;
      modelCache.set(cacheKey, {
        models,
        selectedId: resolvedModel,
        verifiedWorking: false,
      });
    }
  } else {
    resolvedModel =
      provider === 'gemini' ? normalizeGeminiModelId(rawModelId) : rawModelId;
    if (resolvedModel.length === 0) {
      throw new AiClientError(
        'bad_request',
        'Ungültige Modell-ID. Wähle bitte „Automatisch“ oder gib eine gültige Modell-ID ein.',
      );
    }
  }

  const systemPrompt = buildSystemPrompt(mode, context);
  const triedIds = new Set<string>([resolvedModel]);

  let postResult = await performChatPost({
    provider,
    apiKey,
    model: resolvedModel,
    systemPrompt,
    messages,
    fetchFn,
    signal,
  });

  let fallbackAttempts = 0;
  while (
    !postResult.ok &&
    isAuto &&
    fallbackAttempts < MAX_AUTO_FALLBACK_ATTEMPTS &&
    (postResult.status === 400 || postResult.status === 404) &&
    isModelNotFoundOrDeprecated(postResult.status, postResult.apiDetail)
  ) {
    if (!fetchedFreshList) {
      availableModels = await fetchAvailableModels({
        provider,
        apiKey,
        fetchImpl: fetchFn,
        signal,
      });
      fetchedFreshList = true;
    }

    const suggestedId = extractSuggestedReplacementModel(
      provider,
      postResult.apiDetail,
    );
    const matchedSuggestedId = suggestedId
      ? findMatchingModelId(availableModels, suggestedId, triedIds)
      : null;

    const nextCandidateId =
      matchedSuggestedId ??
      selectPreferredAutoModel(provider, availableModels, triedIds)?.id ??
      null;

    if (!nextCandidateId) {
      break;
    }

    fallbackAttempts += 1;
    resolvedModel = nextCandidateId;
    triedIds.add(resolvedModel);

    postResult = await performChatPost({
      provider,
      apiKey,
      model: resolvedModel,
      systemPrompt,
      messages,
      fetchFn,
      signal,
    });
  }

  if (!postResult.ok) {
    throw mapHttpError(
      provider,
      postResult.status,
      postResult.headers,
      postResult.apiDetail,
      apiKey,
    );
  }

  let jsonPayload: unknown;
  try {
    jsonPayload = await postResult.response.json();
  } catch {
    throw new AiClientError(
      'invalid_response',
      'Die Antwort des KI-Dienstes konnte nicht gelesen werden.',
      { status: postResult.response.status },
    );
  }

  const answer =
    provider === 'openrouter'
      ? extractOpenRouterText(jsonPayload)
      : extractGeminiText(jsonPayload);

  if (!answer) {
    throw new AiClientError(
      'invalid_response',
      'Der KI-Dienst hat keine auswertbare Textantwort zurückgegeben.',
      { status: postResult.response.status },
    );
  }

  if (isAuto) {
    modelCache.set(cacheKey, {
      models: availableModels,
      selectedId: resolvedModel,
      verifiedWorking: true,
    });
  }
  let reportedModel = resolvedModel;
  if (
    provider === 'openrouter' &&
    resolvedModel === 'openrouter/auto' &&
    isRecord(jsonPayload) &&
    typeof jsonPayload.model === 'string' &&
    jsonPayload.model.trim().length > 0 &&
    jsonPayload.model.trim() !== 'openrouter/auto'
  ) {
    reportedModel = `Auto Router (${jsonPayload.model.trim()})`;
  }
  onModelResolved?.(reportedModel);

  return answer;
}
