import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AUTO_MODEL_ID } from '../../storage/index.ts';
import type { AiSettings, Epoch, Lesson } from '../../types/index.ts';
import {
  AiChatDrawer,
  AiClientError,
  AiHubView,
  AiSettingsPanel,
  buildSuggestedPrompts,
  buildSystemPrompt,
  clearAiModelCache,
  detectProviderKeyMismatch,
  extractSuggestedReplacementModel,
  EYEWITNESS_BANNER_TEXT,
  fetchAvailableModels,
  getResolvedAutoModel,
  normalizeGeminiModelId,
  sanitizeApiDetail,
  selectPreferredAutoModel,
  sendAiChatRequest,
  type AiChatContext,
} from './index.ts';

const BASE_CONTEXT: AiChatContext = {
  lessonTitle: 'Caesar am Rubikon',
  periodLabel: '49 v. Chr.',
  historicalFigure: {
    name: 'Gaius Iulius Caesar',
    role: 'Römischer Feldherr und Konsul',
    eraLabel: 'Späte Römische Republik',
  },
  cardTitle: 'Der Fluss als Grenze',
  cardBody: 'Das Überschreiten des Rubikon mit Legionen galt als Rechtsbruch.',
  questionPrompt: 'Warum war der Übergang über den Rubikon ein Wendepunkt?',
  explanation: 'Mit diesem Schritt begann der offene Bürgerkrieg gegen den Senat.',
  uncertaintySummary:
    'Der genaue Wortlaut der überlieferten Äußerung ist nicht zeitgenössisch gesichert.',
  sourcesSummary: 'Sueton und Plutarch berichten Jahrzehnte nach den Ereignissen.',
};

const FAKE_OPENROUTER_KEY = 'sk-or-v1-test-secret-987654';
const FAKE_GEMINI_KEY = 'AIzaTestSecretKey123456789';
const FAKE_VERTEX_KEY = 'AQ.TestVertexSecret123456';

function createSettings(overrides: Partial<AiSettings> = {}): AiSettings {
  return {
    activeProvider: 'gemini',
    openrouter: {
      apiKey: FAKE_OPENROUTER_KEY,
      modelId: 'anthropic/claude-3.5-sonnet',
    },
    gemini: {
      apiKey: FAKE_GEMINI_KEY,
      modelId: 'gemini-2.5-flash',
    },
    ...overrides,
  };
}

function createJsonResponse(
  body: unknown,
  status = 200,
  extraHeaders: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...extraHeaders,
    },
  });
}

function createGeminiModelsPayload(names: readonly string[]) {
  return {
    models: names.map((name) => ({
      name,
      displayName: name.replace(/^models\//, ''),
      supportedGenerationMethods: ['generateContent'],
    })),
  };
}

function createOpenRouterModelsPayload(
  items: ReadonlyArray<{ id: string; name?: string; free?: boolean }>,
) {
  return {
    data: items.map((item) => ({
      id: item.id,
      name: item.name ?? item.id,
      architecture: {
        modality: 'text->text',
        output_modalities: ['text'],
      },
      pricing: item.free
        ? { prompt: '0', completion: '0' }
        : { prompt: '0.000001', completion: '0.000002' },
    })),
  };
}

function setNavigatorOnline(value: boolean): () => void {
  const originalDescriptor = Object.getOwnPropertyDescriptor(
    window.navigator,
    'onLine',
  );
  Object.defineProperty(window.navigator, 'onLine', {
    configurable: true,
    get: () => value,
  });
  return () => {
    if (originalDescriptor) {
      Object.defineProperty(window.navigator, 'onLine', originalDescriptor);
    } else {
      Reflect.deleteProperty(window.navigator, 'onLine');
    }
  };
}

interface MockCloseWatcherRecord {
  triggerClose: () => void;
  removeEventListener: ReturnType<typeof vi.fn>;
  destroy: ReturnType<typeof vi.fn>;
}

function installMockCloseWatcher(): {
  instances: MockCloseWatcherRecord[];
  restore: () => void;
} {
  const instances: MockCloseWatcherRecord[] = [];
  const hadOwn = Object.prototype.hasOwnProperty.call(window, 'CloseWatcher');
  const previousValue: unknown = Reflect.get(window, 'CloseWatcher');

  class FakeCloseWatcher {
    private readonly listeners = new Set<() => void>();
    readonly removeEventListener = vi.fn(
      (type: 'close', listener: () => void) => {
        if (type === 'close') {
          this.listeners.delete(listener);
        }
      },
    );
    readonly destroy = vi.fn();

    constructor() {
      instances.push({
        triggerClose: () => {
          for (const listener of [...this.listeners]) {
            listener();
          }
        },
        removeEventListener: this.removeEventListener,
        destroy: this.destroy,
      });
    }

    addEventListener(type: 'close', listener: () => void): void {
      if (type === 'close') {
        this.listeners.add(listener);
      }
    }
  }

  Object.defineProperty(window, 'CloseWatcher', {
    configurable: true,
    writable: true,
    value: FakeCloseWatcher,
  });

  return {
    instances,
    restore: () => {
      if (hadOwn) {
        Object.defineProperty(window, 'CloseWatcher', {
          configurable: true,
          writable: true,
          value: previousValue,
        });
      } else {
        Reflect.deleteProperty(window, 'CloseWatcher');
      }
    },
  };
}

const cleanups: Array<() => void> = [];

afterEach(() => {
  clearAiModelCache();
  while (cleanups.length > 0) {
    const cleanup = cleanups.pop();
    cleanup?.();
  }
  vi.restoreAllMocks();
});

describe('prompts', () => {
  it('nutzt den exakten Bannertext für den Zeitzeugen-Modus', () => {
    expect(EYEWITNESS_BANNER_TEXT).toBe(
      'KI-Darstellung – kein historisches Originalzitat',
    );
  });

  it('erstellt sachlichen Tutor-Prompt mit Kontext, Quellen und Unsicherheiten', () => {
    const prompt = buildSystemPrompt('explain', BASE_CONTEXT);
    expect(prompt).toContain('Caesar am Rubikon');
    expect(prompt).toContain('49 v. Chr.');
    expect(prompt).toContain(BASE_CONTEXT.sourcesSummary ?? '');
    expect(prompt).toContain(BASE_CONTEXT.uncertaintySummary ?? '');
    expect(prompt).toMatch(/gesichertes/i);
  });

  it('erstellt Zeitzeugen-Prompt mit Rolle und Verbot erfundener Originalzitate', () => {
    const prompt = buildSystemPrompt('eyewitness', BASE_CONTEXT);
    expect(prompt).toContain('Gaius Iulius Caesar');
    expect(prompt).toContain('KEINE erfundenen Originalzitate');
    expect(prompt).toContain('Quellenlage');
  });

  it('liefert 2 bis 3 knappe Gesprächseinstiege je Modus', () => {
    const explainPrompts = buildSuggestedPrompts('explain', BASE_CONTEXT);
    const eyewitnessPrompts = buildSuggestedPrompts('eyewitness', BASE_CONTEXT);
    expect(explainPrompts.length).toBeGreaterThanOrEqual(2);
    expect(explainPrompts.length).toBeLessThanOrEqual(3);
    expect(eyewitnessPrompts.length).toBeGreaterThanOrEqual(2);
    expect(eyewitnessPrompts.length).toBeLessThanOrEqual(3);
  });

  it('erlaubt historisches Allgemeinwissen im allgemeinen Überblicks-Modus', () => {
    const generalContext: AiChatContext = {
      isGeneralOverview: true,
      lessonTitle: 'Weltgeschichte im Überblick',
      periodLabel: 'Frühgeschichte bis 20. Jahrhundert',
      cardBody: '- Antike (ca. 800 v. Chr. – 500 n. Chr.): Mittelmeerraum.',
    };
    const prompt = buildSystemPrompt('explain', generalContext);
    expect(prompt).not.toContain(
      'ausschließlich auf Grundlage des untenstehenden Kontexts',
    );
    expect(prompt).toContain('Allgemeinwissens');
    expect(prompt).toContain('Antike (ca. 800 v. Chr. – 500 n. Chr.)');

    const suggested = buildSuggestedPrompts('explain', generalContext);
    expect(suggested).toHaveLength(3);
    expect(suggested.join(' ')).not.toContain(
      'Überblick über „Weltgeschichte im Überblick“',
    );
    expect(suggested[0]).toContain('sechs historischen Epochen');
  });
});

describe('aiClient Helper (Normalisierung, Provider-Check & Redaktion)', () => {
  it('normalisiert doppelte und einfache models/-Präfixe für Gemini', () => {
    expect(normalizeGeminiModelId('  models/gemini-2.5-flash  ')).toBe(
      'gemini-2.5-flash',
    );
    expect(normalizeGeminiModelId('models/models/gemini-2.5-pro')).toBe(
      'gemini-2.5-pro',
    );
  });

  it('erkennt offensichtliche Provider-/Key-Verwechslungen', () => {
    expect(detectProviderKeyMismatch('gemini', FAKE_OPENROUTER_KEY)).toContain(
      'OpenRouter',
    );
    expect(detectProviderKeyMismatch('openrouter', FAKE_GEMINI_KEY)).toContain(
      'Google Gemini',
    );
    expect(detectProviderKeyMismatch('openrouter', FAKE_VERTEX_KEY)).toContain(
      'AQ.',
    );
    expect(detectProviderKeyMismatch('gemini', FAKE_GEMINI_KEY)).toBeNull();
    expect(detectProviderKeyMismatch('gemini', FAKE_VERTEX_KEY)).toBeNull();
    expect(
      detectProviderKeyMismatch('openrouter', FAKE_OPENROUTER_KEY),
    ).toBeNull();
  });

  it('bereinigt und kürzt Original-API-Fehlermeldungen ohne Key-Leak', () => {
    const sanitized = sanitizeApiDetail(
      JSON.stringify({
        error: {
          message: `Bad request with ${FAKE_GEMINI_KEY} and ${FAKE_OPENROUTER_KEY} and Bearer abcdef`,
        },
      }),
      FAKE_GEMINI_KEY,
    );
    expect(sanitized).toBeDefined();
    expect(sanitized).not.toContain(FAKE_GEMINI_KEY);
    expect(sanitized).not.toContain(FAKE_OPENROUTER_KEY);
    expect(sanitized).not.toContain('abcdef');
    expect(sanitized).toContain('[REDACTED]');

    const longDetail = sanitizeApiDetail('x'.repeat(250), '');
    expect(longDetail?.length).toBeLessThanOrEqual(180);
    expect(longDetail?.endsWith('…')).toBe(true);
  });
});

describe('fetchAvailableModels & Auto-Auswahl', () => {
  it('lädt Gemini-Modelle, filtert generateContent und schließt Embedding/TTS aus', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      createJsonResponse({
        models: [
          {
            name: 'models/text-embedding-004',
            displayName: 'Embedding',
            supportedGenerationMethods: ['embedContent'],
          },
          {
            name: 'models/gemini-2.5-flash-preview-tts',
            displayName: 'TTS',
            supportedGenerationMethods: ['generateContent'],
          },
          {
            name: 'models/gemini-2.5-pro',
            displayName: 'Gemini 2.5 Pro',
            supportedGenerationMethods: ['generateContent'],
          },
          {
            name: 'models/gemini-2.5-flash',
            displayName: 'Gemini 2.5 Flash',
            supportedGenerationMethods: ['generateContent'],
          },
        ],
      }),
    );

    const models = await fetchAvailableModels({
      provider: 'gemini',
      apiKey: `  ${FAKE_GEMINI_KEY}\n`,
      fetchImpl: fetchMock,
    });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://generativelanguage.googleapis.com/v1beta/models');
    expect(String(url)).not.toContain(FAKE_GEMINI_KEY);
    expect((init?.headers as Record<string, string>)['x-goog-api-key']).toBe(
      FAKE_GEMINI_KEY,
    );
    expect(models.map((m) => m.id)).toEqual([
      'gemini-2.5-flash',
      'gemini-2.5-pro',
    ]);
  });

  it('lädt OpenRouter-Modelle und markiert kostenlose Modelle', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      createJsonResponse({
        data: [
          {
            id: 'openai/text-embedding-3-small',
            name: 'Embedding',
            architecture: { output_modalities: ['embeddings'] },
          },
          {
            id: 'meta-llama/llama-3.3-70b-instruct:free',
            name: 'Llama 3.3 Free',
            architecture: { output_modalities: ['text'] },
            pricing: { prompt: '0', completion: '0' },
          },
          {
            id: 'google/gemini-2.5-flash',
            name: 'Gemini 2.5 Flash',
            architecture: { output_modalities: ['text'] },
            pricing: { prompt: '0.0000003', completion: '0.0000025' },
          },
        ],
      }),
    );

    const models = await fetchAvailableModels({
      provider: 'openrouter',
      apiKey: FAKE_OPENROUTER_KEY,
      fetchImpl: fetchMock,
    });

    expect(models.map((m) => m.id)).toEqual([
      'meta-llama/llama-3.3-70b-instruct:free',
      'google/gemini-2.5-flash',
    ]);
    expect(models[0]?.isFree).toBe(true);
  });

  it('wählt im Auto-Modus automatisch und macht genau 1 Fallback-Retry bei 404/veraltetem Modell', async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      // 1. Erstes Laden der Modell-Liste
      .mockResolvedValueOnce(
        createJsonResponse(
          createGeminiModelsPayload([
            'models/gemini-2.5-flash-lite',
            'models/gemini-2.5-flash',
            'models/gemini-3.5-flash-lite',
            'models/gemini-3.5-flash',
          ]),
        ),
      )
      // 2. Chat-POST mit erstem Auto-Modell (neuestes stabiles: gemini-3.5-flash) liefert 404
      .mockResolvedValueOnce(
        createJsonResponse(
          { error: { message: 'models/gemini-3.5-flash is not found' } },
          404,
        ),
      )
      // 3. Einmaliger Retry mit nächstem verfügbarem Modell (gemini-3.5-flash-lite) klappt
      .mockResolvedValueOnce(
        createJsonResponse({
          candidates: [
            { content: { parts: [{ text: 'Antwort nach Fallback.' }] } },
          ],
        }),
      );

    const onModelResolved = vi.fn();
    const answer = await sendAiChatRequest({
      settings: createSettings({
        activeProvider: 'gemini',
        gemini: { apiKey: FAKE_GEMINI_KEY, modelId: AUTO_MODEL_ID },
      }),
      mode: 'explain',
      context: BASE_CONTEXT,
      messages: [{ role: 'user', content: 'Was geschah 49 v. Chr.?' }],
      fetchImpl: fetchMock,
      onModelResolved,
    });

    expect(answer).toBe('Antwort nach Fallback.');
    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect(String(fetchMock.mock.calls[1]?.[0])).toContain(
      '/models/gemini-3.5-flash:generateContent',
    );
    expect(String(fetchMock.mock.calls[2]?.[0])).toContain(
      '/models/gemini-3.5-flash-lite:generateContent',
    );
    expect(onModelResolved).toHaveBeenCalledWith('gemini-3.5-flash-lite');
    expect(getResolvedAutoModel('gemini', FAKE_GEMINI_KEY)).toBe(
      'gemini-3.5-flash-lite',
    );
  });

  it('bevorzugt dynamisch neueste stabile Versionen (Vorschau === tatsächliches Anfrage-Modell)', async () => {
    const payload = createGeminiModelsPayload([
      'models/gemini-2.5-flash-lite',
      'models/gemini-2.5-flash',
      'models/gemini-3.5-flash-lite',
      'models/gemini-3.5-flash',
      'models/gemini-4.0-flash-preview',
      'models/gemini-2.5-flash-image',
    ]);
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(createJsonResponse(payload))
      .mockResolvedValueOnce(
        createJsonResponse({
          candidates: [{ content: { parts: [{ text: 'OK' }] } }],
        }),
      );

    const models = await fetchAvailableModels({
      provider: 'gemini',
      apiKey: FAKE_GEMINI_KEY,
      fetchImpl: fetchMock,
    });
    expect(models.map((m) => m.id)).not.toContain('gemini-2.5-flash-image');

    const preview = selectPreferredAutoModel('gemini', models);
    expect(preview?.id).toBe('gemini-3.5-flash');
    expect(getResolvedAutoModel('gemini', FAKE_GEMINI_KEY)).toBe(
      'gemini-3.5-flash',
    );

    const onModelResolved = vi.fn();
    await sendAiChatRequest({
      settings: createSettings({
        activeProvider: 'gemini',
        gemini: { apiKey: FAKE_GEMINI_KEY, modelId: AUTO_MODEL_ID },
      }),
      mode: 'explain',
      context: BASE_CONTEXT,
      messages: [{ role: 'user', content: 'Test' }],
      fetchImpl: fetchMock,
      onModelResolved,
    });

    expect(String(fetchMock.mock.calls[1]?.[0])).toContain(
      `/models/${preview!.id}:generateContent`,
    );
    expect(onModelResolved).toHaveBeenCalledWith(preview!.id);
  });

  it('folgt dem Ersatzmodell-Hinweis bei „no longer available to new users“', async () => {
    expect(
      extractSuggestedReplacementModel(
        'gemini',
        'This model models/gemini-2.5-flash-lite is no longer available to new users. Please update your code to use models/gemini-3.5-flash-lite for the latest features and improvements.',
      ),
    ).toBe('gemini-3.5-flash-lite');

    // Initiales stabiles Modell gemini-2.5-flash wird abgelehnt und verweist auf gemini-3.5-flash-lite-preview
    // (ohne Hint würde das stabile gemini-2.0-flash vor dem Preview gewählt!)
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        createJsonResponse(
          createGeminiModelsPayload([
            'models/gemini-2.5-flash',
            'models/gemini-2.0-flash',
            'models/gemini-3.5-flash-lite-preview',
          ]),
        ),
      )
      .mockResolvedValueOnce(
        createJsonResponse(
          {
            error: {
              message:
                'This model models/gemini-2.5-flash is no longer available to new users. Please update your code to use models/gemini-3.5-flash-lite-preview for the latest features and improvements.',
            },
          },
          400,
        ),
      )
      .mockResolvedValueOnce(
        createJsonResponse({
          candidates: [
            { content: { parts: [{ text: 'Antwort mit Ersatzmodell.' }] } },
          ],
        }),
      );

    const onModelResolved = vi.fn();
    const answer = await sendAiChatRequest({
      settings: createSettings({
        activeProvider: 'gemini',
        gemini: { apiKey: FAKE_GEMINI_KEY, modelId: AUTO_MODEL_ID },
      }),
      mode: 'explain',
      context: BASE_CONTEXT,
      messages: [{ role: 'user', content: 'Frage' }],
      fetchImpl: fetchMock,
      onModelResolved,
    });

    expect(answer).toBe('Antwort mit Ersatzmodell.');
    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect(String(fetchMock.mock.calls[1]?.[0])).toContain(
      '/models/gemini-2.5-flash:generateContent',
    );
    expect(String(fetchMock.mock.calls[2]?.[0])).toContain(
      '/models/gemini-3.5-flash-lite-preview:generateContent',
    );
    expect(onModelResolved).toHaveBeenCalledWith(
      'gemini-3.5-flash-lite-preview',
    );
  });

  it('führt bis zu 3 Auto-Fallbacks durch (Erfolg bei Kandidat #4, Stopp danach)', async () => {
    const models = createGeminiModelsPayload([
      'models/gemini-3.5-flash',
      'models/gemini-3.0-flash',
      'models/gemini-2.5-flash',
      'models/gemini-2.5-pro',
      'models/gemini-2.0-flash',
    ]);

    const fetchSuccessOnFourth = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(createJsonResponse(models))
      .mockResolvedValueOnce(
        createJsonResponse({ error: { message: 'deprecated' } }, 400),
      )
      .mockResolvedValueOnce(
        createJsonResponse({ error: { message: 'not available to new users' } }, 400),
      )
      .mockResolvedValueOnce(
        createJsonResponse({ error: { message: 'not found' } }, 404),
      )
      .mockResolvedValueOnce(
        createJsonResponse({
          candidates: [{ content: { parts: [{ text: 'Kandidat 4 antwortet.' }] } }],
        }),
      );

    const reply = await sendAiChatRequest({
      settings: createSettings({
        activeProvider: 'gemini',
        gemini: { apiKey: FAKE_GEMINI_KEY, modelId: AUTO_MODEL_ID },
      }),
      mode: 'explain',
      context: BASE_CONTEXT,
      messages: [{ role: 'user', content: 'Frage' }],
      fetchImpl: fetchSuccessOnFourth,
    });
    expect(reply).toBe('Kandidat 4 antwortet.');
    expect(fetchSuccessOnFourth).toHaveBeenCalledTimes(5); // 1 GET + 4 POST

    clearAiModelCache();
    let failCallCount = 0;
    const fetchAllFail = vi.fn<typeof fetch>().mockImplementation(async () => {
      failCallCount += 1;
      if (failCallCount === 1) {
        return createJsonResponse(models);
      }
      return createJsonResponse(
        { error: { message: 'no longer available' } },
        400,
      );
    });

    await expect(
      sendAiChatRequest({
        settings: createSettings({
          activeProvider: 'gemini',
          gemini: { apiKey: FAKE_GEMINI_KEY, modelId: AUTO_MODEL_ID },
        }),
        mode: 'explain',
        context: BASE_CONTEXT,
        messages: [{ role: 'user', content: 'Frage' }],
        fetchImpl: fetchAllFail,
      }),
    ).rejects.toMatchObject({ code: 'bad_request' });
    expect(fetchAllFail).toHaveBeenCalledTimes(5); // 1 GET + 1 Initial + 3 Retries
  });

  it('macht keinen Fallback-Retry bei „API key not valid“', async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        createJsonResponse(
          createGeminiModelsPayload([
            'models/gemini-3.5-flash',
            'models/gemini-2.5-flash',
          ]),
        ),
      )
      .mockResolvedValueOnce(
        createJsonResponse(
          { error: { message: `API key not valid: ${FAKE_GEMINI_KEY}` } },
          400,
        ),
      );

    await expect(
      sendAiChatRequest({
        settings: createSettings({
          activeProvider: 'gemini',
          gemini: { apiKey: FAKE_GEMINI_KEY, modelId: AUTO_MODEL_ID },
        }),
        mode: 'explain',
        context: BASE_CONTEXT,
        messages: [{ role: 'user', content: 'Frage' }],
        fetchImpl: fetchMock,
      }),
    ).rejects.toMatchObject({ code: 'bad_request' });
    expect(fetchMock).toHaveBeenCalledTimes(2); // 1 GET + 1 POST, 0 Retries
  });

  it('wählt bei OpenRouter im Auto-Modus automatisch über GET /api/v1/models', async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        createJsonResponse(
          createOpenRouterModelsPayload([
            { id: 'google/gemini-2.5-flash', name: 'Gemini 2.5 Flash' },
            { id: 'meta-llama/llama-3.3-70b-instruct:free', free: true },
          ]),
        ),
      )
      .mockResolvedValueOnce(
        createJsonResponse({
          choices: [{ message: { content: 'Antwort über Auto-OpenRouter.' } }],
        }),
      );

    const answer = await sendAiChatRequest({
      settings: createSettings({
        activeProvider: 'openrouter',
        openrouter: { apiKey: `  ${FAKE_OPENROUTER_KEY}\n`, modelId: AUTO_MODEL_ID },
      }),
      mode: 'explain',
      context: BASE_CONTEXT,
      messages: [{ role: 'user', content: 'Erkläre den Rubikon.' }],
      fetchImpl: fetchMock,
    });

    expect(answer).toBe('Antwort über Auto-OpenRouter.');
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[0]?.[0]).toBe('https://openrouter.ai/api/v1/models');
    const parsedBody = JSON.parse(String(fetchMock.mock.calls[1]?.[1]?.body)) as {
      model: string;
    };
    expect(parsedBody.model).toBe('meta-llama/llama-3.3-70b-instruct:free');
  });

  it('unterstützt OpenRouter Auto Router ohne temperature, mit Array-Content und Routed-Model-Anzeige', async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        createJsonResponse(
          createOpenRouterModelsPayload([
            { id: 'google/gemini-2.5-flash', name: 'Gemini 2.5 Flash' },
            { id: 'openrouter/auto', name: 'Auto Router' },
          ]),
        ),
      )
      .mockResolvedValueOnce(
        createJsonResponse({
          model: 'google/gemini-2.5-flash',
          choices: [
            {
              message: {
                content: [
                  { type: 'text', text: 'Erster Abschnitt. ' },
                  { type: 'text', text: 'Zweiter Abschnitt.' },
                ],
              },
            },
          ],
        }),
      );

    const onModelResolved = vi.fn();
    const answer = await sendAiChatRequest({
      settings: createSettings({
        activeProvider: 'openrouter',
        openrouter: { apiKey: FAKE_OPENROUTER_KEY, modelId: AUTO_MODEL_ID },
      }),
      mode: 'explain',
      context: BASE_CONTEXT,
      messages: [{ role: 'user', content: 'Erkläre die Quellenlage.' }],
      fetchImpl: fetchMock,
      onModelResolved,
    });

    expect(answer).toBe('Erster Abschnitt. Zweiter Abschnitt.');
    expect(fetchMock).toHaveBeenCalledTimes(2);
    const parsedBody = JSON.parse(
      String(fetchMock.mock.calls[1]?.[1]?.body),
    ) as Record<string, unknown>;
    expect(parsedBody.model).toBe('openrouter/auto');
    expect('temperature' in parsedBody).toBe(false);
    expect(onModelResolved).toHaveBeenCalledWith(
      'Auto Router (google/gemini-2.5-flash)',
    );
    expect(getResolvedAutoModel('openrouter', FAKE_OPENROUTER_KEY)).toBe(
      'openrouter/auto',
    );
    expect(answer).not.toContain(FAKE_OPENROUTER_KEY);
  });
});

describe('sendAiChatRequest', () => {
  it('trimmt Key & Modell-ID und sendet korrekten OpenRouter-Request', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      createJsonResponse({
        choices: [
          { message: { content: '  Sachliche Antwort aus OpenRouter.  ' } },
        ],
      }),
    );

    const settings = createSettings({
      activeProvider: 'openrouter',
      openrouter: {
        apiKey: `\n  ${FAKE_OPENROUTER_KEY}  \n`,
        modelId: '  anthropic/claude-3.5-sonnet  ',
      },
    });

    const result = await sendAiChatRequest({
      settings,
      mode: 'explain',
      context: BASE_CONTEXT,
      messages: [
        { role: 'user', content: 'Erkläre den Übergang.' },
        { role: 'assistant', content: 'Es war ein Rechtsbruch.' },
        { role: 'user', content: 'Warum genau?' },
      ],
      fetchImpl: fetchMock,
    });

    expect(result).toBe('Sachliche Antwort aus OpenRouter.');
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://openrouter.ai/api/v1/chat/completions');
    expect(init?.method).toBe('POST');

    const headers = init?.headers as Record<string, string>;
    expect(headers['Content-Type']).toBe('application/json');
    expect(headers.Authorization).toBe(`Bearer ${FAKE_OPENROUTER_KEY}`);
    expect(headers['X-Title']).toBe('Chronos');

    const parsedBody = JSON.parse(String(init?.body)) as {
      model: string;
      temperature: number;
      messages: Array<{ role: string; content: string }>;
    };
    expect(parsedBody.model).toBe('anthropic/claude-3.5-sonnet');
    expect(parsedBody.temperature).toBe(0.4);
    expect(parsedBody.messages[0]?.role).toBe('system');
    expect(parsedBody.messages).toHaveLength(4);
  });

  it('normalisiert models/-Präfix und sendet camelCase systemInstruction an Gemini', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      createJsonResponse({
        candidates: [
          {
            content: {
              parts: [{ text: 'Erster Teil. ' }, { text: 'Zweiter Teil.' }],
            },
          },
        ],
      }),
    );

    const settings = createSettings({
      activeProvider: 'gemini',
      gemini: {
        apiKey: `  ${FAKE_GEMINI_KEY}\n`,
        modelId: '  models/models/gemini-2.5-flash  ',
      },
    });

    const result = await sendAiChatRequest({
      settings,
      mode: 'eyewitness',
      context: BASE_CONTEXT,
      messages: [
        { role: 'user', content: 'Wie war die Stimmung?' },
        { role: 'assistant', content: 'Es herrschte Spannung.' },
        { role: 'user', content: 'Und danach?' },
      ],
      fetchImpl: fetchMock,
    });

    expect(result).toBe('Erster Teil. Zweiter Teil.');
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
    );
    expect(String(url)).not.toContain('models/models');
    expect(String(url)).not.toContain(FAKE_GEMINI_KEY);
    expect(String(url)).not.toContain('key=');

    const headers = init?.headers as Record<string, string>;
    expect(headers['x-goog-api-key']).toBe(FAKE_GEMINI_KEY);

    const parsedBody = JSON.parse(String(init?.body)) as {
      systemInstruction: { parts: Array<{ text: string }> };
      system_instruction?: unknown;
      contents: Array<{ role: string; parts: Array<{ text: string }> }>;
      generationConfig: { temperature: number };
    };
    expect(parsedBody.system_instruction).toBeUndefined();
    expect(parsedBody.systemInstruction.parts[0]?.text).toContain(
      'Gaius Iulius Caesar',
    );
    expect(parsedBody.contents.map((item) => item.role)).toEqual([
      'user',
      'model',
      'user',
    ]);
    expect(parsedBody.generationConfig.temperature).toBe(0.4);
  });

  it('stoppt bei Provider-Mismatch ohne fetch-Aufruf', async () => {
    const fetchMock = vi.fn<typeof fetch>();

    await expect(
      sendAiChatRequest({
        settings: createSettings({
          activeProvider: 'gemini',
          gemini: { apiKey: FAKE_OPENROUTER_KEY, modelId: AUTO_MODEL_ID },
        }),
        mode: 'explain',
        context: BASE_CONTEXT,
        messages: [{ role: 'user', content: 'Test' }],
        fetchImpl: fetchMock,
      }),
    ).rejects.toMatchObject({ code: 'provider_mismatch' });

    await expect(
      sendAiChatRequest({
        settings: createSettings({
          activeProvider: 'openrouter',
          openrouter: { apiKey: FAKE_GEMINI_KEY, modelId: AUTO_MODEL_ID },
        }),
        mode: 'explain',
        context: BASE_CONTEXT,
        messages: [{ role: 'user', content: 'Test' }],
        fetchImpl: fetchMock,
      }),
    ).rejects.toMatchObject({ code: 'provider_mismatch' });

    await expect(
      sendAiChatRequest({
        settings: createSettings({
          activeProvider: 'openrouter',
          openrouter: { apiKey: FAKE_VERTEX_KEY, modelId: AUTO_MODEL_ID },
        }),
        mode: 'explain',
        context: BASE_CONTEXT,
        messages: [{ role: 'user', content: 'Test' }],
        fetchImpl: fetchMock,
      }),
    ).rejects.toMatchObject({ code: 'provider_mismatch' });

    expect(fetchMock).toHaveBeenCalledTimes(0);
  });

  it('zeigt klaren Vertex-Express-Hinweis bei AQ.-Key auf Gemini HTTP 400', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      createJsonResponse(
        { error: { message: `API key not valid: ${FAKE_VERTEX_KEY}` } },
        400,
      ),
    );

    let caught: unknown;
    try {
      await sendAiChatRequest({
        settings: createSettings({
          activeProvider: 'gemini',
          gemini: { apiKey: FAKE_VERTEX_KEY, modelId: 'gemini-2.5-flash' },
        }),
        mode: 'explain',
        context: BASE_CONTEXT,
        messages: [{ role: 'user', content: 'Frage' }],
        fetchImpl: fetchMock,
      });
    } catch (error) {
      caught = error;
    }

    expect(caught).toBeInstanceOf(AiClientError);
    const err = caught as AiClientError;
    expect(err.code).toBe('bad_request');
    expect(err.message).toContain('Vertex AI Express Mode');
    expect(err.message).toContain('AQ.');
    expect(err.apiDetail).toContain('API key not valid');
    expect(err.apiDetail).not.toContain(FAKE_VERTEX_KEY);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it.each(['openrouter', 'gemini'] as const)(
    'wirft missing_key ohne fetch-Aufruf bei leerem API-Key (%s)',
    async (provider) => {
      const fetchMock = vi.fn<typeof fetch>();
      const settings =
        provider === 'openrouter'
          ? createSettings({
              activeProvider: 'openrouter',
              openrouter: { apiKey: '   ', modelId: AUTO_MODEL_ID },
            })
          : createSettings({
              activeProvider: 'gemini',
              gemini: { apiKey: '   ', modelId: AUTO_MODEL_ID },
            });

      await expect(
        sendAiChatRequest({
          settings,
          mode: 'explain',
          context: BASE_CONTEXT,
          messages: [{ role: 'user', content: 'Hallo' }],
          fetchImpl: fetchMock,
        }),
      ).rejects.toMatchObject({ code: 'missing_key' });

      expect(fetchMock).toHaveBeenCalledTimes(0);
    },
  );

  it.each(['openrouter', 'gemini'] as const)(
    'wirft offline ohne fetch-Aufruf wenn navigator.onLine false ist (%s)',
    async (provider) => {
      cleanups.push(setNavigatorOnline(false));
      const fetchMock = vi.fn<typeof fetch>();

      await expect(
        sendAiChatRequest({
          settings: createSettings({ activeProvider: provider }),
          mode: 'explain',
          context: BASE_CONTEXT,
          messages: [{ role: 'user', content: 'Hallo' }],
          fetchImpl: fetchMock,
        }),
      ).rejects.toMatchObject({ code: 'offline' });

      expect(fetchMock).toHaveBeenCalledTimes(0);
    },
  );

  it.each([
    {
      provider: 'openrouter' as const,
      key: FAKE_OPENROUTER_KEY,
      status: 400,
      expectedCode: 'bad_request',
    },
    {
      provider: 'openrouter' as const,
      key: FAKE_OPENROUTER_KEY,
      status: 401,
      expectedCode: 'unauthorized',
    },
    {
      provider: 'openrouter' as const,
      key: FAKE_OPENROUTER_KEY,
      status: 403,
      expectedCode: 'unauthorized',
    },
    {
      provider: 'openrouter' as const,
      key: FAKE_OPENROUTER_KEY,
      status: 502,
      expectedCode: 'service_unavailable',
    },
    {
      provider: 'openrouter' as const,
      key: FAKE_OPENROUTER_KEY,
      status: 503,
      expectedCode: 'service_unavailable',
    },
    {
      provider: 'gemini' as const,
      key: FAKE_GEMINI_KEY,
      status: 400,
      expectedCode: 'bad_request',
    },
    {
      provider: 'gemini' as const,
      key: FAKE_GEMINI_KEY,
      status: 401,
      expectedCode: 'unauthorized',
    },
    {
      provider: 'gemini' as const,
      key: FAKE_GEMINI_KEY,
      status: 403,
      expectedCode: 'unauthorized',
    },
    {
      provider: 'gemini' as const,
      key: FAKE_GEMINI_KEY,
      status: 502,
      expectedCode: 'service_unavailable',
    },
    {
      provider: 'gemini' as const,
      key: FAKE_GEMINI_KEY,
      status: 503,
      expectedCode: 'service_unavailable',
    },
  ])(
    'mappt HTTP $status ($provider) auf $expectedCode ohne Auto-Retry und ohne Key-Leak',
    async ({ provider, key, status, expectedCode }) => {
      const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
        createJsonResponse(
          { error: { message: `Invalid field detail leak ${key}` } },
          status,
        ),
      );

      let caught: unknown;
      try {
        await sendAiChatRequest({
          settings: createSettings({ activeProvider: provider }),
          mode: 'explain',
          context: BASE_CONTEXT,
          messages: [{ role: 'user', content: 'Frage' }],
          fetchImpl: fetchMock,
        });
      } catch (error) {
        caught = error;
      }

      expect(caught).toBeInstanceOf(AiClientError);
      const clientError = caught as AiClientError;
      expect(clientError.code).toBe(expectedCode);
      expect(clientError.status).toBe(status);
      expect(clientError.message).not.toContain(key);
      expect(clientError.apiDetail).toContain('Invalid field detail');
      expect(clientError.apiDetail).not.toContain(key);
      expect(fetchMock).toHaveBeenCalledTimes(1);
    },
  );

  it.each([
    {
      provider: 'openrouter' as const,
      key: FAKE_OPENROUTER_KEY,
      expectedMention: 'OpenRouter',
    },
    {
      provider: 'gemini' as const,
      key: FAKE_GEMINI_KEY,
      expectedMention: 'kein automatischer Neuversuch',
    },
  ])(
    'behandelt HTTP 402 ($provider) ohne Auto-Retry und ohne Key-Leak',
    async ({ provider, key, expectedMention }) => {
      const fetchMock = vi
        .fn<typeof fetch>()
        .mockResolvedValue(
          createJsonResponse({ error: `Payment required ${key}` }, 402),
        );

      let caught: unknown;
      try {
        await sendAiChatRequest({
          settings: createSettings({ activeProvider: provider }),
          mode: 'explain',
          context: BASE_CONTEXT,
          messages: [{ role: 'user', content: 'Frage' }],
          fetchImpl: fetchMock,
        });
      } catch (error) {
        caught = error;
      }

      expect(caught).toBeInstanceOf(AiClientError);
      const clientError = caught as AiClientError;
      expect(clientError.code).toBe('payment_required');
      expect(clientError.status).toBe(402);
      expect(clientError.message).toContain(expectedMention);
      expect(clientError.message).toContain('kein automatischer Neuversuch');
      expect(clientError.message).not.toContain(key);
      expect(clientError.apiDetail).not.toContain(key);
      expect(fetchMock).toHaveBeenCalledTimes(1);
    },
  );

  it.each([
    { provider: 'openrouter' as const, key: FAKE_OPENROUTER_KEY },
    { provider: 'gemini' as const, key: FAKE_GEMINI_KEY },
  ])(
    'parst Retry-After bei HTTP 429 ($provider) ohne Auto-Retry und ohne Key-Leak',
    async ({ provider, key }) => {
      const fetchWithHeader = vi
        .fn<typeof fetch>()
        .mockResolvedValue(
          createJsonResponse({ error: `Rate limit ${key}` }, 429, {
            'Retry-After': '45',
          }),
        );

      let caughtWithHeader: unknown;
      try {
        await sendAiChatRequest({
          settings: createSettings({ activeProvider: provider }),
          mode: 'explain',
          context: BASE_CONTEXT,
          messages: [{ role: 'user', content: 'Frage' }],
          fetchImpl: fetchWithHeader,
        });
      } catch (error) {
        caughtWithHeader = error;
      }

      expect(caughtWithHeader).toBeInstanceOf(AiClientError);
      const errWithHeader = caughtWithHeader as AiClientError;
      expect(errWithHeader.code).toBe('rate_limit');
      expect(errWithHeader.retryAfterSeconds).toBe(45);
      expect(errWithHeader.message).toContain('45');
      expect(errWithHeader.message).not.toContain(key);
      expect(fetchWithHeader).toHaveBeenCalledTimes(1);
    },
  );
});

describe('AiChatDrawer & CloseWatcher', () => {
  it('rendert null wenn open=false', () => {
    const { container } = render(
      <AiChatDrawer
        open={false}
        onClose={vi.fn()}
        context={BASE_CONTEXT}
        aiSettings={createSettings()}
      />,
    );
    expect(container.firstChild).toBeNull();
  });

  it('schließt über CloseWatcher und zerstört Instanz beim Unmount', () => {
    const cw = installMockCloseWatcher();
    cleanups.push(cw.restore);
    const onClose = vi.fn();

    const { unmount } = render(
      <AiChatDrawer
        open={true}
        onClose={onClose}
        context={BASE_CONTEXT}
        aiSettings={createSettings()}
      />,
    );

    expect(cw.instances).toHaveLength(1);
    cw.instances[0].triggerClose();
    expect(onClose).toHaveBeenCalledTimes(1);

    unmount();
    expect(cw.instances[0].removeEventListener).toHaveBeenCalledTimes(1);
    expect(cw.instances[0].destroy).toHaveBeenCalledTimes(1);
  });

  it('nutzt Escape-Fallback wenn CloseWatcher nicht verfügbar ist', () => {
    const onClose = vi.fn();
    render(
      <AiChatDrawer
        open={true}
        onClose={onClose}
        context={BASE_CONTEXT}
        aiSettings={createSettings()}
      />,
    );

    fireEvent.keyDown(window, { key: 'Enter' });
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('zeigt sanitierten apiDetail bei HTTP 400 und „Automatisch“ im Header', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      createJsonResponse(
        { error: { message: `Unknown field foo (${FAKE_GEMINI_KEY})` } },
        400,
      ),
    );

    render(
      <AiChatDrawer
        open={true}
        onClose={vi.fn()}
        context={BASE_CONTEXT}
        initialMode="eyewitness"
        aiSettings={createSettings({
          gemini: { apiKey: FAKE_GEMINI_KEY, modelId: AUTO_MODEL_ID },
        })}
        fetchImpl={fetchMock}
      />,
    );

    expect(screen.getByText(EYEWITNESS_BANNER_TEXT)).toBeInTheDocument();
    expect(screen.getByText('Google Gemini · Automatisch')).toBeInTheDocument();

    const input = screen.getByLabelText('Nachricht an den KI-Begleiter');
    fireEvent.change(input, { target: { value: 'Hallo' } });
    fireEvent.click(screen.getByRole('button', { name: 'Nachricht senden' }));

    // Warte auf ersten fetch (Auto lädt Modelle — hier simuliert als 400)
    await waitFor(() => {
      const alert = screen.getByRole('alert');
      expect(alert).toHaveTextContent('API-Meldung: Unknown field foo');
      expect(alert).not.toHaveTextContent(FAKE_GEMINI_KEY);
    });
  });

  it('bietet Button zu KI-Einstellungen bei missing_key und schließt per Backdrop', async () => {
    const onClose = vi.fn();
    const onOpenSettings = vi.fn();
    const fetchMock = vi.fn<typeof fetch>();

    render(
      <AiChatDrawer
        open={true}
        onClose={onClose}
        context={BASE_CONTEXT}
        aiSettings={createSettings({
          activeProvider: 'openrouter',
          openrouter: { apiKey: '', modelId: AUTO_MODEL_ID },
        })}
        onOpenSettings={onOpenSettings}
        fetchImpl={fetchMock}
      />,
    );

    expect(screen.getByText('OpenRouter · Automatisch')).toBeInTheDocument();

    const suggestedPrompts = buildSuggestedPrompts('explain', BASE_CONTEXT);
    fireEvent.click(screen.getByRole('button', { name: suggestedPrompts[0] }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });
    expect(fetchMock).toHaveBeenCalledTimes(0);

    fireEvent.click(
      screen.getByRole('button', { name: 'Zu den KI-Einstellungen' }),
    );
    expect(onOpenSettings).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByTestId('ai-chat-backdrop'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('bietet Schnellwechsel-Button im AiChatDrawer wenn nur der andere Provider einen Key hat', () => {
    const onChangeProvider = vi.fn();
    const onOpenSettings = vi.fn();

    render(
      <AiChatDrawer
        open={true}
        onClose={vi.fn()}
        context={BASE_CONTEXT}
        aiSettings={createSettings({
          activeProvider: 'gemini',
          gemini: { apiKey: '', modelId: AUTO_MODEL_ID },
          openrouter: { apiKey: FAKE_OPENROUTER_KEY, modelId: AUTO_MODEL_ID },
        })}
        onChangeProvider={onChangeProvider}
        onOpenSettings={onOpenSettings}
      />,
    );

    expect(screen.getByText('Noch kein API-Key hinterlegt')).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('button', { name: 'Zu OpenRouter wechseln' }),
    );
    expect(onChangeProvider).toHaveBeenCalledWith('openrouter');
  });
});

describe('AiSettingsPanel', () => {
  it('lädt Modelle per Button, bietet Automatisch + Experten-Modus und speichert getrennt', async () => {
    const onChangeProvider = vi.fn();
    const onSaveOpenRouter = vi.fn();
    const onSaveGemini = vi.fn();
    const onClearSecrets = vi.fn();
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      createJsonResponse(
        createGeminiModelsPayload([
          'models/gemini-2.5-flash',
          'models/gemini-2.5-pro',
        ]),
      ),
    );

    render(
      <AiSettingsPanel
        settings={createSettings({
          gemini: { apiKey: '', modelId: AUTO_MODEL_ID },
          openrouter: { apiKey: '', modelId: AUTO_MODEL_ID },
        })}
        onChangeProvider={onChangeProvider}
        onSaveOpenRouter={onSaveOpenRouter}
        onSaveGemini={onSaveGemini}
        onClearSecrets={onClearSecrets}
        fetchImpl={fetchMock}
      />,
    );

    expect(screen.getByText(/niemals in einen JSON-Export/i)).toBeInTheDocument();

    // Provider-Wechsel
    fireEvent.click(screen.getByRole('button', { name: 'OpenRouter' }));
    expect(onChangeProvider).toHaveBeenCalledWith('openrouter');

    // Gemini Key eingeben & Modelle laden
    const geminiKeyInput = screen.getByLabelText('Gemini API-Key');
    fireEvent.change(geminiKeyInput, {
      target: { value: `  ${FAKE_GEMINI_KEY}  ` },
    });
    fireEvent.click(
      screen.getAllByRole('button', {
        name: 'Modelle laden / Verbindung testen',
      })[0]!,
    );

    await waitFor(() => {
      expect(
        screen.getByText(/Verbindung erfolgreich · 2 Modelle geladen/i),
      ).toBeInTheDocument();
    });

    const geminiSelect = screen.getByLabelText('Gemini Modellauswahl');
    expect(geminiSelect).toHaveValue(AUTO_MODEL_ID);
    fireEvent.change(geminiSelect, { target: { value: 'gemini-2.5-pro' } });
    fireEvent.click(
      screen.getByRole('button', { name: 'Gemini-Einstellungen speichern' }),
    );
    expect(onSaveGemini).toHaveBeenCalledWith({
      apiKey: FAKE_GEMINI_KEY,
      modelId: 'gemini-2.5-pro',
    });

    // Experten-Modus für eigene Modell-ID
    fireEvent.change(geminiSelect, { target: { value: '__custom__' } });
    const customInput = screen.getByLabelText('Gemini Modell-ID');
    fireEvent.change(customInput, {
      target: { value: '  models/gemini-2.0-flash  ' },
    });
    fireEvent.click(
      screen.getByRole('button', { name: 'Gemini-Einstellungen speichern' }),
    );
    expect(onSaveGemini).toHaveBeenLastCalledWith({
      apiKey: FAKE_GEMINI_KEY,
      modelId: 'gemini-2.0-flash',
    });

    // Provider-Mismatch-Warnung bei sk-or- im Gemini-Feld
    fireEvent.change(geminiKeyInput, {
      target: { value: FAKE_OPENROUTER_KEY },
    });
    expect(screen.getByRole('alert')).toHaveTextContent('OpenRouter');

    // Löschen bestätigen
    fireEvent.click(
      screen.getByRole('button', { name: 'Alle API-Keys löschen' }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'Löschen bestätigen' }),
    );
    expect(onClearSecrets).toHaveBeenCalledTimes(1);
  });

  it('aktiviert OpenRouter beim Speichern automatisch wenn Gemini keinen Key hat und bietet „Als aktiv wählen“', () => {
    const onChangeProvider = vi.fn();
    const onSaveOpenRouter = vi.fn();

    const { rerender } = render(
      <AiSettingsPanel
        settings={createSettings({
          activeProvider: 'gemini',
          gemini: { apiKey: '', modelId: AUTO_MODEL_ID },
          openrouter: { apiKey: '', modelId: AUTO_MODEL_ID },
        })}
        onChangeProvider={onChangeProvider}
        onSaveOpenRouter={onSaveOpenRouter}
        onSaveGemini={vi.fn()}
        onClearSecrets={vi.fn()}
      />,
    );

    fireEvent.change(screen.getByLabelText('OpenRouter API-Key'), {
      target: { value: `  ${FAKE_OPENROUTER_KEY}  ` },
    });
    fireEvent.click(
      screen.getByRole('button', { name: 'OpenRouter-Einstellungen speichern' }),
    );

    expect(onSaveOpenRouter).toHaveBeenCalledWith({
      apiKey: FAKE_OPENROUTER_KEY,
      modelId: AUTO_MODEL_ID,
    });
    expect(onChangeProvider).toHaveBeenCalledWith('openrouter');
    expect(
      screen.getByText(
        'OpenRouter-Einstellungen gespeichert und als aktiver Anbieter gewählt.',
      ),
    ).toBeInTheDocument();

    onChangeProvider.mockClear();
    rerender(
      <AiSettingsPanel
        settings={createSettings({
          activeProvider: 'gemini',
          gemini: { apiKey: '', modelId: AUTO_MODEL_ID },
          openrouter: { apiKey: FAKE_OPENROUTER_KEY, modelId: AUTO_MODEL_ID },
        })}
        onChangeProvider={onChangeProvider}
        onSaveOpenRouter={onSaveOpenRouter}
        onSaveGemini={vi.fn()}
        onClearSecrets={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Als aktiv wählen' }));
    expect(onChangeProvider).toHaveBeenCalledWith('openrouter');
  });
});

describe('AiHubView', () => {
  const sampleEpochs: readonly Epoch[] = [
    {
      id: 'antike',
      name: 'Antike',
      shortName: 'Antike',
      periodLabel: '800 v. Chr.–500 n. Chr.',
      startYear: -800,
      endYear: 500,
      summary: 'Mittelmeerraum',
      order: 2,
    },
  ];

  const sampleLessons: readonly Lesson[] = [
    {
      id: 'caesar-rubikon',
      civilizationId: 'rom_republik',
      epochId: 'antike',
      themeId: 'rom',
      orderInCivilization: 1,
      title: 'Caesar und der Rubikon',
      subtitle: 'Die Grenzüberschreitung 49 v. Chr.',
      periodLabel: '49 v. Chr.',
      estimatedMinutes: 6,
      historicalFigure: {
        name: 'Gaius Iulius Caesar',
        role: 'Feldherr',
        eraLabel: 'Späte Republik',
      },
      briefingCards: [],
      questions: [],
      sources: [],
    },
  ];

  it('erlaubt Themenwechsel, zeigt das Zeitzeugen-Banner und sendet Antworten', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      createJsonResponse({
        candidates: [{ content: { parts: [{ text: 'Antwort aus Rom.' }] } }],
      }),
    );
    const onOpenSettings = vi.fn();

    render(
      <AiHubView
        lessons={sampleLessons}
        epochs={sampleEpochs}
        aiSettings={createSettings()}
        onOpenSettings={onOpenSettings}
        fetchImpl={fetchMock}
      />,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: 'Geschichte im Gespräch' }),
    ).toBeInTheDocument();
    expect(screen.queryByText(EYEWITNESS_BANNER_TEXT)).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Gesprächsthema'), {
      target: { value: 'caesar-rubikon' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Zeitzeugen-Chat' }));
    expect(screen.getByText(EYEWITNESS_BANNER_TEXT)).toBeInTheDocument();

    fireEvent.change(
      screen.getByRole('textbox', { name: 'Nachricht an den KI-Begleiter' }),
      { target: { value: 'Warum 49 v. Chr.?' } },
    );
    fireEvent.click(screen.getByRole('button', { name: 'Nachricht senden' }));

    await waitFor(() => {
      expect(screen.getByText('Antwort aus Rom.')).toBeInTheDocument();
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('zeigt fehlenden API-Key-Hinweis und öffnet KI-Einstellungen', () => {
    const onOpenSettings = vi.fn();
    render(
      <AiHubView
        lessons={sampleLessons}
        epochs={sampleEpochs}
        aiSettings={createSettings({
          activeProvider: 'gemini',
          gemini: { apiKey: '', modelId: AUTO_MODEL_ID },
        })}
        onOpenSettings={onOpenSettings}
      />,
    );

    expect(screen.getByText('Noch kein API-Key hinterlegt')).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('button', { name: 'Zu den KI-Einstellungen' }),
    );
    expect(onOpenSettings).toHaveBeenCalledTimes(1);
  });

  it('bietet „Zu OpenRouter wechseln“ in AiHubView wenn nur OpenRouter einen Key besitzt', () => {
    const onOpenSettings = vi.fn();
    const onChangeProvider = vi.fn();
    render(
      <AiHubView
        lessons={sampleLessons}
        epochs={sampleEpochs}
        aiSettings={createSettings({
          activeProvider: 'gemini',
          gemini: { apiKey: '', modelId: AUTO_MODEL_ID },
          openrouter: { apiKey: FAKE_OPENROUTER_KEY, modelId: AUTO_MODEL_ID },
        })}
        onOpenSettings={onOpenSettings}
        onChangeProvider={onChangeProvider}
      />,
    );

    expect(screen.getByText('Noch kein API-Key hinterlegt')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Zu den KI-Einstellungen' }),
    ).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('button', { name: 'Zu OpenRouter wechseln' }),
    );
    expect(onChangeProvider).toHaveBeenCalledWith('openrouter');
  });

  it('übergibt Epochen-Zusammenfassungen im System-Prompt bei „Allgemeine Weltgeschichte“', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      createJsonResponse({
        choices: [{ message: { content: 'Kompakter Überblick.' } }],
      }),
    );

    render(
      <AiHubView
        lessons={sampleLessons}
        epochs={sampleEpochs}
        aiSettings={createSettings({
          activeProvider: 'openrouter',
          openrouter: {
            apiKey: FAKE_OPENROUTER_KEY,
            modelId: 'anthropic/claude-3.5-sonnet',
          },
        })}
        onOpenSettings={vi.fn()}
        fetchImpl={fetchMock}
      />,
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Gib mir einen kompakten Überblick über die sechs historischen Epochen.',
      }),
    );

    await waitFor(() => {
      expect(screen.getByText('Kompakter Überblick.')).toBeInTheDocument();
    });

    const parsedBody = JSON.parse(
      String(fetchMock.mock.calls[0]?.[1]?.body),
    ) as { messages: Array<{ role: string; content: string }> };
    const systemMessage = parsedBody.messages[0]?.content ?? '';
    expect(systemMessage).toContain('Antike (800 v. Chr.–500 n. Chr.): Mittelmeerraum');
    expect(systemMessage).toContain('Caesar und der Rubikon');
    expect(systemMessage).not.toContain(
      'ausschließlich auf Grundlage des untenstehenden Kontexts',
    );
  });
});
