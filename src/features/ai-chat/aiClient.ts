import {
  DEFAULT_GEMINI_MODEL,
  DEFAULT_OPENROUTER_MODEL,
} from '../../storage/index.ts';
import type { AiProvider, AiSettings } from '../../types/index.ts';
import { buildSystemPrompt } from './prompts.ts';
import type {
  AiChatContext,
  AiChatMessage,
  AiChatMode,
  AiErrorCode,
} from './types.ts';

const OPENROUTER_ENDPOINT = 'https://openrouter.ai/api/v1/chat/completions';
const GEMINI_API_BASE =
  'https://generativelanguage.googleapis.com/v1beta/models';
const REQUEST_TEMPERATURE = 0.4;

export interface AiClientErrorOptions {
  status?: number;
  retryAfterSeconds?: number;
}

export class AiClientError extends Error {
  readonly code: AiErrorCode;
  readonly status?: number;
  readonly retryAfterSeconds?: number;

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
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export interface SendAiChatRequestParams {
  settings: AiSettings;
  mode: AiChatMode;
  context: AiChatContext;
  messages: readonly Pick<AiChatMessage, 'role' | 'content'>[];
  fetchImpl?: typeof fetch;
  signal?: AbortSignal;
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

function mapHttpError(
  provider: AiProvider,
  status: number,
  headers: Headers,
): AiClientError {
  if (status === 400) {
    return new AiClientError(
      'bad_request',
      'Ungültige Anfrage – prüfe bitte Modell-ID und Eingabe.',
      { status },
    );
  }

  if (status === 401 || status === 403) {
    return new AiClientError(
      'unauthorized',
      'API-Key ungültig oder nicht berechtigt.',
      { status },
    );
  }

  if (status === 402) {
    const message =
      provider === 'openrouter'
        ? 'Guthaben bei OpenRouter aufgebraucht. Bitte lade dein Konto auf – es erfolgt kein automatischer Neuversuch.'
        : 'Für diese Google-Gemini-Anfrage ist ein aktives Guthaben oder Abrechnungskonto erforderlich – es erfolgt kein automatischer Neuversuch.';
    return new AiClientError('payment_required', message, { status });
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
    });
  }

  if (status >= 500) {
    return new AiClientError(
      'service_unavailable',
      'Der KI-Dienst ist vorübergehend nicht erreichbar. Bitte versuche es später erneut.',
      { status },
    );
  }

  return new AiClientError(
    'bad_request',
    'Ungültige Anfrage – prüfe bitte Modell-ID und Eingabe.',
    { status },
  );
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
  if (typeof content !== 'string') {
    return null;
  }
  const trimmed = content.trim();
  return trimmed.length > 0 ? trimmed : null;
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
  model: string;
} {
  if (settings.activeProvider === 'openrouter') {
    return {
      provider: 'openrouter',
      apiKey: settings.openrouter.apiKey.trim(),
      model: settings.openrouter.modelId.trim() || DEFAULT_OPENROUTER_MODEL,
    };
  }
  return {
    provider: 'gemini',
    apiKey: settings.gemini.apiKey.trim(),
    model: settings.gemini.modelId.trim() || DEFAULT_GEMINI_MODEL,
  };
}

export async function sendAiChatRequest(
  params: SendAiChatRequestParams,
): Promise<string> {
  const { settings, mode, context, messages, fetchImpl, signal } = params;
  const { provider, apiKey, model } = resolveActiveRequestConfig(settings);

  if (apiKey.length === 0) {
    throw new AiClientError('missing_key', buildMissingKeyMessage(provider));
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

  const systemPrompt = buildSystemPrompt(mode, context);

  const url =
    provider === 'openrouter'
      ? OPENROUTER_ENDPOINT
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

  const body =
    provider === 'openrouter'
      ? JSON.stringify({
          model,
          messages: [
            { role: 'system', content: systemPrompt },
            ...messages.map((message) => ({
              role: message.role,
              content: message.content,
            })),
          ],
          temperature: REQUEST_TEMPERATURE,
        })
      : JSON.stringify({
          system_instruction: {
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

  let response: Response;
  try {
    response = await fetchFn(url, {
      method: 'POST',
      headers,
      body,
      ...(signal ? { signal } : {}),
    });
  } catch (error) {
    if (error instanceof AiClientError) {
      throw error;
    }
    if (isAbortError(error)) {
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
    throw mapHttpError(provider, response.status, response.headers);
  }

  let jsonPayload: unknown;
  try {
    jsonPayload = await response.json();
  } catch {
    throw new AiClientError(
      'invalid_response',
      'Die Antwort des KI-Dienstes konnte nicht gelesen werden.',
      { status: response.status },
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
      { status: response.status },
    );
  }

  return answer;
}
