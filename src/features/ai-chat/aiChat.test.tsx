import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  DEFAULT_GEMINI_MODEL,
  DEFAULT_OPENROUTER_MODEL,
} from '../../storage/index.ts';
import type { AiSettings } from '../../types/index.ts';
import {
  AiChatDrawer,
  AiClientError,
  AiHubView,
  AiSettingsPanel,
  buildSuggestedPrompts,
  buildSystemPrompt,
  EYEWITNESS_BANNER_TEXT,
  sendAiChatRequest,
  type AiChatContext,
} from './index.ts';
import type { Epoch, Lesson } from '../../types/index.ts';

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
  uncertaintySummary: 'Der genaue Wortlaut der überlieferten Äußerung ist nicht zeitgenössisch gesichert.',
  sourcesSummary: 'Sueton und Plutarch berichten Jahrzehnte nach den Ereignissen.',
};

const FAKE_OPENROUTER_KEY = 'sk-or-test-secret-987654';
const FAKE_GEMINI_KEY = 'gm-test-secret-123456';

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
});

describe('sendAiChatRequest', () => {
  it('sendet korrekten OpenRouter-Request mit Authorization, X-Title und Fallback-Modell', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      createJsonResponse({
        choices: [{ message: { content: '  Sachliche Antwort aus OpenRouter.  ' } }],
      }),
    );

    const settings = createSettings({
      activeProvider: 'openrouter',
      openrouter: { apiKey: FAKE_OPENROUTER_KEY, modelId: '' },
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
    expect(parsedBody.model).toBe(DEFAULT_OPENROUTER_MODEL);
    expect(parsedBody.temperature).toBe(0.4);
    expect(parsedBody.messages[0]?.role).toBe('system');
    expect(parsedBody.messages).toHaveLength(4);
  });

  it('sendet korrekten Gemini-Request mit Key im Header (nicht in der URL) und Fallback-Modell', async () => {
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
      gemini: { apiKey: FAKE_GEMINI_KEY, modelId: '   ' },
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
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(DEFAULT_GEMINI_MODEL)}:generateContent`,
    );
    expect(String(url)).not.toContain(FAKE_GEMINI_KEY);
    expect(String(url)).not.toContain('key=');

    const headers = init?.headers as Record<string, string>;
    expect(headers['Content-Type']).toBe('application/json');
    expect(headers['x-goog-api-key']).toBe(FAKE_GEMINI_KEY);

    const parsedBody = JSON.parse(String(init?.body)) as {
      system_instruction: { parts: Array<{ text: string }> };
      contents: Array<{ role: string; parts: Array<{ text: string }> }>;
      generationConfig: { temperature: number };
    };
    expect(parsedBody.system_instruction.parts[0]?.text).toContain(
      'Gaius Iulius Caesar',
    );
    expect(parsedBody.contents.map((item) => item.role)).toEqual([
      'user',
      'model',
      'user',
    ]);
    expect(parsedBody.generationConfig.temperature).toBe(0.4);
  });

  it.each(['openrouter', 'gemini'] as const)(
    'wirft missing_key ohne fetch-Aufruf bei leerem API-Key (%s)',
    async (provider) => {
      const fetchMock = vi.fn<typeof fetch>();
      const settings =
        provider === 'openrouter'
          ? createSettings({
              activeProvider: 'openrouter',
              openrouter: { apiKey: '   ', modelId: DEFAULT_OPENROUTER_MODEL },
            })
          : createSettings({
              activeProvider: 'gemini',
              gemini: { apiKey: '   ', modelId: DEFAULT_GEMINI_MODEL },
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
    { provider: 'openrouter' as const, key: FAKE_OPENROUTER_KEY, status: 400, expectedCode: 'bad_request' },
    { provider: 'openrouter' as const, key: FAKE_OPENROUTER_KEY, status: 401, expectedCode: 'unauthorized' },
    { provider: 'openrouter' as const, key: FAKE_OPENROUTER_KEY, status: 403, expectedCode: 'unauthorized' },
    { provider: 'openrouter' as const, key: FAKE_OPENROUTER_KEY, status: 502, expectedCode: 'service_unavailable' },
    { provider: 'openrouter' as const, key: FAKE_OPENROUTER_KEY, status: 503, expectedCode: 'service_unavailable' },
    { provider: 'gemini' as const, key: FAKE_GEMINI_KEY, status: 400, expectedCode: 'bad_request' },
    { provider: 'gemini' as const, key: FAKE_GEMINI_KEY, status: 401, expectedCode: 'unauthorized' },
    { provider: 'gemini' as const, key: FAKE_GEMINI_KEY, status: 403, expectedCode: 'unauthorized' },
    { provider: 'gemini' as const, key: FAKE_GEMINI_KEY, status: 502, expectedCode: 'service_unavailable' },
    { provider: 'gemini' as const, key: FAKE_GEMINI_KEY, status: 503, expectedCode: 'service_unavailable' },
  ])(
    'mappt HTTP $status ($provider) auf $expectedCode ohne Auto-Retry und ohne Key-Leak',
    async ({ provider, key, status, expectedCode }) => {
      const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
        createJsonResponse(
          { error: { message: `Secret leak ${key}` } },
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
      expect(fetchMock).toHaveBeenCalledTimes(1);
    },
  );

  it.each([
    { provider: 'openrouter' as const, key: FAKE_OPENROUTER_KEY, expectedMention: 'OpenRouter' },
    { provider: 'gemini' as const, key: FAKE_GEMINI_KEY, expectedMention: 'kein automatischer Neuversuch' },
  ])(
    'behandelt HTTP 402 ($provider) ohne Auto-Retry und ohne Key-Leak',
    async ({ provider, key, expectedMention }) => {
      const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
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
      expect(fetchMock).toHaveBeenCalledTimes(1);
    },
  );

  it.each([
    { provider: 'openrouter' as const, key: FAKE_OPENROUTER_KEY },
    { provider: 'gemini' as const, key: FAKE_GEMINI_KEY },
  ])(
    'parst Retry-After bei HTTP 429 ($provider) ohne Auto-Retry und ohne Key-Leak',
    async ({ provider, key }) => {
      const fetchWithHeader = vi.fn<typeof fetch>().mockResolvedValue(
        createJsonResponse(
          { error: `Rate limit ${key}` },
          429,
          { 'Retry-After': '45' },
        ),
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

      const fetchWithoutHeader = vi.fn<typeof fetch>().mockResolvedValue(
        createJsonResponse({ error: `Rate limit ${key}` }, 429),
      );

      let caughtWithoutHeader: unknown;
      try {
        await sendAiChatRequest({
          settings: createSettings({ activeProvider: provider }),
          mode: 'explain',
          context: BASE_CONTEXT,
          messages: [{ role: 'user', content: 'Frage' }],
          fetchImpl: fetchWithoutHeader,
        });
      } catch (error) {
        caughtWithoutHeader = error;
      }

      expect(caughtWithoutHeader).toBeInstanceOf(AiClientError);
      const errWithoutHeader = caughtWithoutHeader as AiClientError;
      expect(errWithoutHeader.code).toBe('rate_limit');
      expect(errWithoutHeader.retryAfterSeconds).toBeUndefined();
      expect(errWithoutHeader.message).not.toContain(key);
      expect(fetchWithoutHeader).toHaveBeenCalledTimes(1);
    },
  );

  it('versteckt API-Keys bei Netzwerkfehlern und ungültigen Antworten', async () => {
    const networkFetch = vi
      .fn<typeof fetch>()
      .mockRejectedValue(new TypeError(`Failed with ${FAKE_GEMINI_KEY}`));

    let networkError: unknown;
    try {
      await sendAiChatRequest({
        settings: createSettings({ activeProvider: 'gemini' }),
        mode: 'explain',
        context: BASE_CONTEXT,
        messages: [{ role: 'user', content: 'Frage' }],
        fetchImpl: networkFetch,
      });
    } catch (error) {
      networkError = error;
    }

    expect(networkError).toBeInstanceOf(AiClientError);
    expect((networkError as AiClientError).code).toBe('network_error');
    expect((networkError as AiClientError).message).not.toContain(
      FAKE_GEMINI_KEY,
    );

    const badJsonFetch = vi.fn<typeof fetch>().mockResolvedValue(
      new Response('not-json', { status: 200 }),
    );
    await expect(
      sendAiChatRequest({
        settings: createSettings(),
        mode: 'explain',
        context: BASE_CONTEXT,
        messages: [{ role: 'user', content: 'Frage' }],
        fetchImpl: badJsonFetch,
      }),
    ).rejects.toMatchObject({ code: 'invalid_response' });

    const emptyTextFetch = vi
      .fn<typeof fetch>()
      .mockResolvedValue(createJsonResponse({ candidates: [] }, 200));
    await expect(
      sendAiChatRequest({
        settings: createSettings(),
        mode: 'explain',
        context: BASE_CONTEXT,
        messages: [{ role: 'user', content: 'Frage' }],
        fetchImpl: emptyTextFetch,
      }),
    ).rejects.toMatchObject({ code: 'invalid_response' });
  });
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

  it('zeigt das Zeitzeugen-Banner dauerhaft vor und nach Nachrichten', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      createJsonResponse({
        candidates: [
          { content: { parts: [{ text: 'Eine ruhige Einordnung aus der Epoche.' }] } },
        ],
      }),
    );

    render(
      <AiChatDrawer
        open={true}
        onClose={vi.fn()}
        context={BASE_CONTEXT}
        initialMode="eyewitness"
        aiSettings={createSettings()}
        fetchImpl={fetchMock}
      />,
    );

    // Vor der ersten Nachricht sichtbar
    expect(screen.getByText(EYEWITNESS_BANNER_TEXT)).toBeInTheDocument();
    expect(
      screen.getByText(`Google Gemini · ${DEFAULT_GEMINI_MODEL}`),
    ).toBeInTheDocument();

    const input = screen.getByLabelText('Nachricht an den KI-Begleiter');
    fireEvent.change(input, { target: { value: 'Wie ordnest du diesen Tag ein?' } });
    fireEvent.click(screen.getByRole('button', { name: 'Nachricht senden' }));

    await waitFor(() => {
      expect(
        screen.getByText('Eine ruhige Einordnung aus der Epoche.'),
      ).toBeInTheDocument();
    });

    // Nach der Antwort weiterhin sichtbar
    expect(screen.getByText(EYEWITNESS_BANNER_TEXT)).toBeInTheDocument();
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
          openrouter: { apiKey: '', modelId: DEFAULT_OPENROUTER_MODEL },
        })}
        onOpenSettings={onOpenSettings}
        fetchImpl={fetchMock}
      />,
    );

    expect(
      screen.getByText(`OpenRouter · ${DEFAULT_OPENROUTER_MODEL}`),
    ).toBeInTheDocument();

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
});

describe('AiSettingsPanel', () => {
  it('schaltet Provider um, speichert getrennt und bestätigt Löschen inline', () => {
    const onChangeProvider = vi.fn();
    const onSaveOpenRouter = vi.fn();
    const onSaveGemini = vi.fn();
    const onClearSecrets = vi.fn();

    render(
      <AiSettingsPanel
        settings={createSettings()}
        onChangeProvider={onChangeProvider}
        onSaveOpenRouter={onSaveOpenRouter}
        onSaveGemini={onSaveGemini}
        onClearSecrets={onClearSecrets}
      />,
    );

    // Datenschutzhinweis sichtbar
    expect(screen.getByText(/niemals in einen JSON-Export/i)).toBeInTheDocument();

    // Provider-Wechsel
    fireEvent.click(screen.getByRole('button', { name: 'OpenRouter' }));
    expect(onChangeProvider).toHaveBeenCalledWith('openrouter');

    // Passwortfeld ein-/ausblenden
    const geminiKeyInput = screen.getByLabelText('Gemini API-Key');
    expect(geminiKeyInput).toHaveAttribute('type', 'password');
    fireEvent.click(
      screen.getByRole('button', { name: 'Gemini API-Key anzeigen' }),
    );
    expect(geminiKeyInput).toHaveAttribute('type', 'text');

    // Getrenntes Speichern Gemini
    fireEvent.change(geminiKeyInput, { target: { value: '  neuer-gemini-key  ' } });
    fireEvent.change(screen.getByLabelText('Gemini Modell-ID'), {
      target: { value: 'gemini-2.5-pro' },
    });
    fireEvent.click(
      screen.getByRole('button', { name: 'Gemini-Einstellungen speichern' }),
    );
    expect(onSaveGemini).toHaveBeenCalledWith({
      apiKey: 'neuer-gemini-key',
      modelId: 'gemini-2.5-pro',
    });
    expect(onSaveOpenRouter).not.toHaveBeenCalled();
    expect(
      screen.getByText('Google-Gemini-Einstellungen gespeichert.'),
    ).toBeInTheDocument();

    // Getrenntes Speichern OpenRouter
    fireEvent.change(screen.getByLabelText('OpenRouter API-Key'), {
      target: { value: 'neuer-or-key' },
    });
    fireEvent.change(screen.getByLabelText('OpenRouter Modell-ID'), {
      target: { value: '' },
    });
    fireEvent.click(
      screen.getByRole('button', { name: 'OpenRouter-Einstellungen speichern' }),
    );
    expect(onSaveOpenRouter).toHaveBeenCalledWith({
      apiKey: 'neuer-or-key',
      modelId: DEFAULT_OPENROUTER_MODEL,
    });
    expect(
      screen.getByText('OpenRouter-Einstellungen gespeichert.'),
    ).toBeInTheDocument();

    // Inline-Bestätigung beim Löschen (Abbrechen + Bestätigen)
    fireEvent.click(
      screen.getByRole('button', { name: 'Alle API-Keys löschen' }),
    );
    fireEvent.click(screen.getByRole('button', { name: 'Abbrechen' }));
    expect(onClearSecrets).not.toHaveBeenCalled();

    fireEvent.click(
      screen.getByRole('button', { name: 'Alle API-Keys löschen' }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'Löschen bestätigen' }),
    );
    expect(onClearSecrets).toHaveBeenCalledTimes(1);
    expect(
      screen.getByText('Alle gespeicherten API-Keys wurden gelöscht.'),
    ).toBeInTheDocument();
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
          gemini: { apiKey: '', modelId: DEFAULT_GEMINI_MODEL },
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
});
