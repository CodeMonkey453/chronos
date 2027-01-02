import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  AudioCapsule,
  AudioNarrationBar,
  PLAYBACK_RATES,
  clampPlaybackRate,
  createWebSpeechController,
  loadGermanVoices,
  playUiSfx,
  resetUiSfxCache,
  selectGermanVoice,
  selectVoiceForLang,
  splitGermanSentences,
} from './index.ts';

class MockSpeechSynthesisUtterance {
  text: string;
  lang = '';
  rate = 1;
  pitch = 1;
  volume = 1;
  voice: SpeechSynthesisVoice | null = null;
  onstart: ((event: SpeechSynthesisEvent) => void) | null = null;
  onend: ((event: SpeechSynthesisEvent) => void) | null = null;
  onerror: ((event: SpeechSynthesisErrorEvent) => void) | null = null;
  onpause: ((event: SpeechSynthesisEvent) => void) | null = null;
  onresume: ((event: SpeechSynthesisEvent) => void) | null = null;
  onmark: ((event: SpeechSynthesisEvent) => void) | null = null;
  onboundary: ((event: SpeechSynthesisEvent) => void) | null = null;

  constructor(text: string) {
    this.text = text;
  }
}

interface MockSynthHarness {
  synth: SpeechSynthesis;
  speak: ReturnType<typeof vi.fn>;
  cancel: ReturnType<typeof vi.fn>;
  addEventListener: ReturnType<typeof vi.fn>;
  removeEventListener: ReturnType<typeof vi.fn>;
  utterances: MockSpeechSynthesisUtterance[];
  setVoices: (voices: SpeechSynthesisVoice[]) => void;
  dispatchVoicesChanged: () => void;
  listenerCount: () => number;
}

function createVoice(lang: string, name: string): SpeechSynthesisVoice {
  return {
    default: false,
    lang,
    localService: true,
    name,
    voiceURI: name,
  };
}

function createMockSynth(
  initialVoices: SpeechSynthesisVoice[] = [],
): MockSynthHarness {
  let voices = initialVoices;
  const listeners = new Set<EventListener>();
  const utterances: MockSpeechSynthesisUtterance[] = [];

  const speak = vi.fn((utterance: SpeechSynthesisUtterance) => {
    utterances.push(utterance as unknown as MockSpeechSynthesisUtterance);
  });
  const cancel = vi.fn();
  const addEventListener = vi.fn(
    (type: string, listener: EventListenerOrEventListenerObject) => {
      if (type === 'voiceschanged' && typeof listener === 'function') {
        listeners.add(listener);
      }
    },
  );
  const removeEventListener = vi.fn(
    (type: string, listener: EventListenerOrEventListenerObject) => {
      if (type === 'voiceschanged' && typeof listener === 'function') {
        listeners.delete(listener);
      }
    },
  );

  const synth = {
    paused: false,
    pending: false,
    speaking: false,
    onvoiceschanged: null,
    getVoices: () => voices,
    speak,
    cancel,
    pause: vi.fn(),
    resume: vi.fn(),
    addEventListener,
    removeEventListener,
    dispatchEvent: vi.fn(() => true),
  } as unknown as SpeechSynthesis;

  return {
    synth,
    speak,
    cancel,
    addEventListener,
    removeEventListener,
    utterances,
    setVoices: (nextVoices) => {
      voices = nextVoices;
    },
    dispatchVoicesChanged: () => {
      const event = new Event('voiceschanged');
      for (const listener of [...listeners]) {
        listener(event);
      }
    },
    listenerCount: () => listeners.size,
  };
}

function installSpeechMock(harness: MockSynthHarness): void {
  Object.defineProperty(window, 'speechSynthesis', {
    configurable: true,
    writable: true,
    value: harness.synth,
  });
  vi.stubGlobal('SpeechSynthesisUtterance', MockSpeechSynthesisUtterance);
}

function removeSpeechMock(): void {
  Reflect.deleteProperty(window, 'speechSynthesis');
  vi.unstubAllGlobals();
}

describe('splitGermanSentences', () => {
  it('gibt bei leerem oder reinem Leerraum-Text ein leeres Array zurück', () => {
    expect(splitGermanSentences('')).toEqual([]);
    expect(splitGermanSentences('   \n\t  ')).toEqual([]);
  });

  it('schützt historische und deutsche Abkürzungen sowie Ordnungszahlen', () => {
    const text =
      'Im Jahr 49 v. Chr. überschritt Caesar den Rubikon. ' +
      'Im Jahr 800 n. Chr. wurde Karl am 25. Dezember 800 gekrönt! ' +
      'Der Fund wog ca. 408 g und steht in Kap. 25, z. B. neben u. a. Münzen.';

    expect(splitGermanSentences(text)).toEqual([
      'Im Jahr 49 v. Chr. überschritt Caesar den Rubikon.',
      'Im Jahr 800 n. Chr. wurde Karl am 25. Dezember 800 gekrönt!',
      'Der Fund wog ca. 408 g und steht in Kap. 25, z. B. neben u. a. Münzen.',
    ]);
  });

  it('schützt weitere Abkürzungen und Ordnungszahlen vor Monaten und Substantiven', () => {
    const text =
      'Im 1. Jahrhundert, d. h. ab Abb. 2 bzw. Nr. 4, vgl. Hrsg. aus St. Gallen im 12. Jh., änderte sich alles. ' +
      'Am 10. Januar folgte ein zweiter Erlass?';

    expect(splitGermanSentences(text)).toEqual([
      'Im 1. Jahrhundert, d. h. ab Abb. 2 bzw. Nr. 4, vgl. Hrsg. aus St. Gallen im 12. Jh., änderte sich alles.',
      'Am 10. Januar folgte ein zweiter Erlass?',
    ]);
  });

  it('trennt normale Sätze inkl. mehrstelliger Jahreszahlen am Satzende', () => {
    const text =
      'Die Krönung erfolgte 800. Danach entstand ein neues Kaisertum! War es stabil?';
    expect(splitGermanSentences(text)).toEqual([
      'Die Krönung erfolgte 800.',
      'Danach entstand ein neues Kaisertum!',
      'War es stabil?',
    ]);
  });

  it('behält Text ohne Satzzeichen am Ende als einzelnen Satz', () => {
    expect(splitGermanSentences('  Kurze Notiz ohne Punkt  ')).toEqual([
      'Kurze Notiz ohne Punkt',
    ]);
  });
});

describe('webSpeechEngine', () => {
  const originalSpeechDescriptor = Object.getOwnPropertyDescriptor(
    window,
    'speechSynthesis',
  );

  beforeEach(() => {
    vi.useRealTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    if (originalSpeechDescriptor) {
      Object.defineProperty(
        window,
        'speechSynthesis',
        originalSpeechDescriptor,
      );
    } else {
      Reflect.deleteProperty(window, 'speechSynthesis');
    }
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('klemmt das Wiedergabetempo auf [0.75, 1.75]', () => {
    expect(clampPlaybackRate(0.2)).toBe(0.75);
    expect(clampPlaybackRate(1.25)).toBe(1.25);
    expect(clampPlaybackRate(3)).toBe(1.75);
    expect(clampPlaybackRate(Number.NaN)).toBe(1);
    expect(PLAYBACK_RATES).toEqual([0.75, 1, 1.25, 1.5, 1.75]);
  });

  it('bevorzugt de-DE vor anderen deutschen Stimmen', () => {
    const enVoice = createVoice('en-US', 'English');
    const deAtVoice = createVoice('de-AT', 'Deutsch AT');
    const deDeVoice = createVoice('de-DE', 'Deutsch DE');

    expect(selectGermanVoice([enVoice, deAtVoice, deDeVoice])).toBe(deDeVoice);
    expect(selectGermanVoice([enVoice, deAtVoice])).toBe(deAtVoice);
    expect(selectGermanVoice([enVoice])).toBeNull();
  });

  it('liefert Stimmen sofort, wenn getVoices() bereits gefüllt ist', async () => {
    const deVoice = createVoice('de-DE', 'Deutsch DE');
    const harness = createMockSynth([deVoice]);

    const voice = await loadGermanVoices(harness.synth);
    expect(voice).toBe(deVoice);
    expect(harness.addEventListener).not.toHaveBeenCalled();
  });

  it('wartet auf verzögertes voiceschanged-Event und räumt Listener sauber auf', async () => {
    vi.useFakeTimers();
    const deVoice = createVoice('de-DE', 'Deutsch DE');
    const harness = createMockSynth([]);

    const promise = loadGermanVoices(harness.synth, 500);
    expect(harness.listenerCount()).toBe(1);

    harness.setVoices([deVoice]);
    harness.dispatchVoicesChanged();

    await expect(promise).resolves.toBe(deVoice);
    expect(harness.listenerCount()).toBe(0);
    expect(harness.removeEventListener).toHaveBeenCalledTimes(1);
  });

  it('fällt bei fehlendem voiceschanged nach Timeout sauber auf null zurück', async () => {
    vi.useFakeTimers();
    const harness = createMockSynth([]);

    const promise = loadGermanVoices(harness.synth, 500);
    expect(harness.listenerCount()).toBe(1);

    await vi.advanceTimersByTimeAsync(500);

    await expect(promise).resolves.toBeNull();
    expect(harness.listenerCount()).toBe(0);
    expect(harness.removeEventListener).toHaveBeenCalledTimes(1);
  });

  it('spielt mehrere Sätze sequenziell als Queue ab und bricht mit stop() sauber ab', async () => {
    const deVoice = createVoice('de-DE', 'Deutsch DE');
    const harness = createMockSynth([deVoice]);
    installSpeechMock(harness);

    const onStart = vi.fn();
    const onEnd = vi.fn();
    const controller = createWebSpeechController();

    await controller.start(
      'Erster Satz. Zweiter Satz! Dritter Satz?',
      1.5,
      { onStart, onEnd },
    );

    expect(onStart).toHaveBeenCalledTimes(1);
    expect(harness.speak).toHaveBeenCalledTimes(1);
    expect(harness.utterances[0]?.text).toBe('Erster Satz.');
    expect(harness.utterances[0]?.lang).toBe('de-DE');
    expect(harness.utterances[0]?.rate).toBe(1.5);
    expect(harness.utterances[0]?.voice).toBe(deVoice);

    // Nach Abschluss des ersten Satzes wird erst der zweite Satz gesprochen
    harness.utterances[0]?.onend?.(new Event('end') as SpeechSynthesisEvent);
    expect(harness.speak).toHaveBeenCalledTimes(2);
    expect(harness.utterances[1]?.text).toBe('Zweiter Satz!');

    // stop() ruft cancel() auf und verhindert das Nachrücken des dritten Satzes
    const cancelCallsBeforeStop = harness.cancel.mock.calls.length;
    controller.stop();
    expect(harness.cancel.mock.calls.length).toBe(cancelCallsBeforeStop + 1);

    harness.utterances[1]?.onend?.(new Event('end') as SpeechSynthesisEvent);
    expect(harness.speak).toHaveBeenCalledTimes(2);
    expect(onEnd).not.toHaveBeenCalled();
  });

  it('beendet Queue mit onEnd erst nach dem letzten Satz', async () => {
    const harness = createMockSynth([createVoice('de-DE', 'Deutsch DE')]);
    installSpeechMock(harness);

    const onEnd = vi.fn();
    const controller = createWebSpeechController();

    await controller.start('Satz eins. Satz zwei.', 1, { onEnd });
    expect(harness.speak).toHaveBeenCalledTimes(1);
    expect(onEnd).not.toHaveBeenCalled();

    harness.utterances[0]?.onend?.(new Event('end') as SpeechSynthesisEvent);
    expect(harness.speak).toHaveBeenCalledTimes(2);
    expect(onEnd).not.toHaveBeenCalled();

    harness.utterances[1]?.onend?.(new Event('end') as SpeechSynthesisEvent);
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('bricht laufendes Warten auf Stimmen durch stop() ab', async () => {
    vi.useFakeTimers();
    const harness = createMockSynth([]);
    installSpeechMock(harness);

    const onStart = vi.fn();
    const controller = createWebSpeechController({ voiceTimeoutMs: 500 });

    const startPromise = controller.start('Ein kurzer Satz.', 1, { onStart });
    controller.stop();

    await vi.advanceTimersByTimeAsync(500);
    await startPromise;

    expect(onStart).not.toHaveBeenCalled();
    expect(harness.speak).not.toHaveBeenCalled();
  });
});

describe('AudioNarrationBar', () => {
  const originalSpeechDescriptor = Object.getOwnPropertyDescriptor(
    window,
    'speechSynthesis',
  );

  afterEach(() => {
    if (originalSpeechDescriptor) {
      Object.defineProperty(
        window,
        'speechSynthesis',
        originalSpeechDescriptor,
      );
    } else {
      Reflect.deleteProperty(window, 'speechSynthesis');
    }
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('zeigt im MP3-Modus Play/Pause, Fortschrittsbalken und Tempo-Auswahl', async () => {
    const harness = createMockSynth([createVoice('de-DE', 'Deutsch DE')]);
    installSpeechMock(harness);

    const playSpy = vi
      .spyOn(HTMLMediaElement.prototype, 'play')
      .mockResolvedValue(undefined);
    const pauseSpy = vi
      .spyOn(HTMLMediaElement.prototype, 'pause')
      .mockImplementation(() => undefined);
    const onRateChange = vi.fn();

    const { container } = render(
      <AudioNarrationBar
        text="Im Jahr 49 v. Chr. begann der Bürgerkrieg."
        audioSrc="/audio/rubikon.mp3"
        playbackRate={1}
        onPlaybackRateChange={onRateChange}
      />,
    );

    const audio = container.querySelector('audio');
    expect(audio).not.toBeNull();
    expect(audio?.getAttribute('src')).toBe('/audio/rubikon.mp3');

    const slider = screen.getByRole('slider', { name: 'Wiedergabeposition' });
    expect(slider).toBeInTheDocument();

    const rateSelect = screen.getByRole('combobox', {
      name: 'Wiedergabetempo',
    });
    expect(rateSelect).toHaveValue('1');
    for (const rate of PLAYBACK_RATES) {
      expect(screen.getByRole('option', { name: `${rate}×` })).toBeTruthy();
    }

    fireEvent.change(rateSelect, { target: { value: '1.25' } });
    expect(onRateChange).toHaveBeenCalledWith(1.25);
    expect(audio?.playbackRate).toBe(1.25);

    Object.defineProperty(audio, 'duration', {
      configurable: true,
      value: 125,
    });
    fireEvent.loadedMetadata(audio!);
    expect(screen.getByText('02:05')).toBeInTheDocument();

    fireEvent.change(slider, { target: { value: '65' } });
    expect(audio?.currentTime).toBe(65);
    expect(screen.getByText('01:05')).toBeInTheDocument();

    const playButton = screen.getByRole('button', { name: 'Vorlesen' });
    expect(playButton.className).toContain('min-h-12');
    fireEvent.click(playButton);

    await waitFor(() => {
      expect(playSpy).toHaveBeenCalledTimes(1);
      expect(screen.getByRole('button', { name: 'Pause' })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Pause' }));
    expect(pauseSpy).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole('button', { name: 'Vorlesen' }),
    ).toBeInTheDocument();
  });

  it('wechselt bei MP3-Fehler automatisch in den Web-Speech-Modus ohne Slider und Pause-Button', async () => {
    const harness = createMockSynth([createVoice('de-DE', 'Deutsch DE')]);
    installSpeechMock(harness);
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(
      () => undefined,
    );

    const { container } = render(
      <AudioNarrationBar
        text="Karl der Große wurde gekrönt. Das Reich zerfiel später."
        audioSrc="/audio/nicht-vorhanden.mp3"
        playbackRate={1}
      />,
    );

    expect(
      screen.getByRole('slider', { name: 'Wiedergabeposition' }),
    ).toBeInTheDocument();

    const audio = container.querySelector('audio');
    expect(audio).not.toBeNull();
    fireEvent.error(audio!);

    expect(screen.queryByRole('slider')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Pause' }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('combobox', { name: 'Wiedergabetempo' }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Vorlesen' }));

    await waitFor(() => {
      expect(harness.speak).toHaveBeenCalledTimes(1);
      expect(screen.getByRole('button', { name: 'Stopp' })).toBeInTheDocument();
    });

    expect(screen.queryByRole('slider')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Pause' }),
    ).not.toBeInTheDocument();
  });

  it('startet Web-Speech-Fallback direkt, wenn audio.play() fehlschlägt (kein AbortError)', async () => {
    const harness = createMockSynth([createVoice('de-DE', 'Deutsch DE')]);
    installSpeechMock(harness);

    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(
      () => undefined,
    );
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockRejectedValue(
      new Error('NotSupportedError'),
    );

    render(
      <AudioNarrationBar
        text="Die Quelle berichtet vom Sieg."
        audioSrc="/audio/kaputt.mp3"
        playbackRate={1.5}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Vorlesen' }));

    await waitFor(() => {
      expect(harness.speak).toHaveBeenCalledTimes(1);
      expect(screen.getByRole('button', { name: 'Stopp' })).toBeInTheDocument();
    });

    expect(harness.utterances[0]?.rate).toBe(1.5);
    expect(screen.queryByRole('slider')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Pause' }),
    ).not.toBeInTheDocument();
  });

  it('wechselt bei AbortError aus audio.play() nicht fälschlich auf Web Speech', async () => {
    const harness = createMockSynth([createVoice('de-DE', 'Deutsch DE')]);
    installSpeechMock(harness);

    const abortError = new Error('aborted');
    abortError.name = 'AbortError';
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(
      () => undefined,
    );
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockRejectedValue(abortError);

    render(
      <AudioNarrationBar
        text="Testtext."
        audioSrc="/audio/test.mp3"
        playbackRate={1}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Vorlesen' }));

    await act(async () => {
      await Promise.resolve();
    });

    expect(harness.speak).not.toHaveBeenCalled();
    expect(screen.getByRole('slider')).toBeInTheDocument();
  });

  it('zeigt im Web-Speech-Modus ohne audioSrc nur Start/Stopp und Tempo', async () => {
    const harness = createMockSynth([createVoice('de-DE', 'Deutsch DE')]);
    installSpeechMock(harness);

    render(
      <AudioNarrationBar
        text="Erster Satz. Zweiter Satz."
        playbackRate={1.25}
      />,
    );

    expect(screen.queryByRole('slider')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Pause' }),
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/00:00/)).not.toBeInTheDocument();
    expect(
      screen.getByRole('combobox', { name: 'Wiedergabetempo' }),
    ).toHaveValue('1.25');

    const startButton = screen.getByRole('button', { name: 'Vorlesen' });
    expect(startButton.className).toContain('min-h-12');
    fireEvent.click(startButton);

    await waitFor(() => {
      expect(harness.speak).toHaveBeenCalledTimes(1);
      expect(screen.getByRole('button', { name: 'Stopp' })).toBeInTheDocument();
    });

    expect(
      screen.queryByRole('button', { name: 'Pause' }),
    ).not.toBeInTheDocument();

    const cancelCountBeforeStop = harness.cancel.mock.calls.length;
    fireEvent.click(screen.getByRole('button', { name: 'Stopp' }));
    expect(harness.cancel.mock.calls.length).toBe(cancelCountBeforeStop + 1);
    expect(
      screen.getByRole('button', { name: 'Vorlesen' }),
    ).toBeInTheDocument();
  });

  it('bricht Wiedergabe bei Textwechsel und Unmount sauber ab', async () => {
    const harness = createMockSynth([createVoice('de-DE', 'Deutsch DE')]);
    installSpeechMock(harness);

    const { rerender, unmount } = render(
      <AudioNarrationBar text="Alter Text." playbackRate={1} />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Vorlesen' }));
    await waitFor(() => {
      expect(harness.speak).toHaveBeenCalledTimes(1);
    });

    const cancelsBeforeRerender = harness.cancel.mock.calls.length;
    rerender(<AudioNarrationBar text="Neuer Text." playbackRate={1} />);
    expect(harness.cancel.mock.calls.length).toBeGreaterThan(
      cancelsBeforeRerender,
    );
    expect(
      screen.getByRole('button', { name: 'Vorlesen' }),
    ).toBeInTheDocument();

    const cancelsBeforeUnmount = harness.cancel.mock.calls.length;
    unmount();
    expect(harness.cancel.mock.calls.length).toBeGreaterThan(
      cancelsBeforeUnmount,
    );
  });

  it('zeigt einen deutschen Hinweis, wenn Web Speech nicht unterstützt wird', () => {
    removeSpeechMock();

    render(<AudioNarrationBar text="Text ohne Browser-TTS." playbackRate={1} />);

    expect(
      screen.getByText('Vorlesen wird von diesem Browser nicht unterstützt.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Vorlesen' })).toBeDisabled();
    expect(screen.queryByRole('slider')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Pause' }),
    ).not.toBeInTheDocument();
  });
});

describe('playUiSfx', () => {
  afterEach(() => {
    resetUiSfxCache();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('spielt nichts ab, wenn enabled=false ist', () => {
    const audioCtor = vi.fn();
    vi.stubGlobal('Audio', audioCtor);

    playUiSfx('correct', false);
    expect(audioCtor).not.toHaveBeenCalled();
  });

  it('erstellt Audio mit aufgelöstem Pfad und ruft play() auf', () => {
    const playMock = vi.fn(() => Promise.resolve());
    const created: Array<{ src: string; volume: number; currentTime: number }> =
      [];

    class MockAudio {
      src: string;
      volume = 1;
      preload = '';
      currentTime = 0;

      constructor(src: string) {
        this.src = src;
        created.push(this);
      }

      play() {
        return playMock();
      }
    }

    vi.stubGlobal('Audio', MockAudio);

    playUiSfx('correct', true);
    expect(created).toHaveLength(1);
    expect(created[0]?.src).toContain('audio/sfx-correct.mp3');
    expect(created[0]?.volume).toBe(0.35);
    expect(playMock).toHaveBeenCalledTimes(1);

    playUiSfx('correct', true);
    expect(created).toHaveLength(1);
    expect(playMock).toHaveBeenCalledTimes(2);
  });

  it('fängt abgelehnte play()-Promises lautlos ab', async () => {
    const playMock = vi.fn(() => Promise.reject(new Error('Autoplay blocked')));

    class MockAudio {
      src: string;
      volume = 1;
      preload = '';
      currentTime = 0;

      constructor(src: string) {
        this.src = src;
      }

      play() {
        return playMock();
      }
    }

    vi.stubGlobal('Audio', MockAudio);

    expect(() => playUiSfx('complete', true)).not.toThrow();
    await Promise.resolve();
    expect(playMock).toHaveBeenCalledTimes(1);
  });
});

describe('AudioCapsule', () => {
  const originalSpeechDescriptor = Object.getOwnPropertyDescriptor(
    window,
    'speechSynthesis',
  );

  afterEach(() => {
    if (originalSpeechDescriptor) {
      Object.defineProperty(
        window,
        'speechSynthesis',
        originalSpeechDescriptor,
      );
    } else {
      Reflect.deleteProperty(window, 'speechSynthesis');
    }
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('spielt lokale MP3 kompakt ab, zeigt Dauer und wechselt Tempo per Klick', async () => {
    const playSpy = vi
      .spyOn(HTMLMediaElement.prototype, 'play')
      .mockResolvedValue(undefined);
    const pauseSpy = vi
      .spyOn(HTMLMediaElement.prototype, 'pause')
      .mockImplementation(() => undefined);
    const onRateChange = vi.fn();

    const { container } = render(
      <AudioCapsule
        label="Intro"
        text="Kurzer Einleitungstext."
        audioSrc="/audio/epoch-antike.mp3"
        playbackRate={1}
        onPlaybackRateChange={onRateChange}
      />,
    );

    const audio = container.querySelector('audio');
    expect(audio).not.toBeNull();
    Object.defineProperty(audio, 'duration', {
      configurable: true,
      value: 13,
    });
    fireEvent.loadedMetadata(audio!);
    expect(screen.getByText('Intro · 0:13')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Intro anhören' }));
    await waitFor(() => {
      expect(playSpy).toHaveBeenCalledTimes(1);
      expect(
        screen.getByRole('button', { name: 'Intro pausieren' }),
      ).toBeInTheDocument();
    });

    fireEvent.click(
      screen.getByRole('button', { name: /Wiedergabetempo ändern/i }),
    );
    expect(onRateChange).toHaveBeenCalledWith(1.25);

    fireEvent.click(screen.getByRole('button', { name: 'Intro pausieren' }));
    expect(pauseSpy).toHaveBeenCalledTimes(1);
  });

  it('fällt bei MP3-Fehler auf Web Speech zurück (ohne Fortschrittsstrich und ohne Pause-Button)', async () => {
    const harness = createMockSynth([createVoice('de-DE', 'Deutsch DE')]);
    installSpeechMock(harness);
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(
      () => undefined,
    );

    const { container } = render(
      <AudioCapsule
        label="Kurzführung"
        text="Ein historisches Objekt aus Bronze."
        audioSrc="/audio/fehlt.mp3"
        playbackRate={1}
      />,
    );

    expect(screen.getByRole('slider')).toBeInTheDocument();
    const audio = container.querySelector('audio');
    fireEvent.error(audio!);

    expect(screen.queryByRole('slider')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /pausieren/i }),
    ).not.toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: 'Kurzführung vorlesen' }),
    );
    await waitFor(() => {
      expect(harness.speak).toHaveBeenCalledTimes(1);
      expect(
        screen.getByRole('button', { name: 'Kurzführung stoppen' }),
      ).toBeInTheDocument();
    });
  });

  it('wählt über selectVoiceForLang bevorzugt it-IT und meldet fehlende it-IT-Stimmen', async () => {
    const itVoice = { name: 'Alice', lang: 'it-IT' } as SpeechSynthesisVoice;
    const itChVoice = { name: 'Luca', lang: 'it-CH' } as SpeechSynthesisVoice;
    const deVoice = { name: 'Anna', lang: 'de-DE' } as SpeechSynthesisVoice;

    expect(selectVoiceForLang([deVoice, itChVoice, itVoice], 'it-IT')).toBe(itVoice);
    expect(selectVoiceForLang([deVoice, itChVoice], 'it-IT')).toBe(itChVoice);
    expect(selectVoiceForLang([deVoice], 'it-IT')).toBeNull();

    const harness = createMockSynth([deVoice]);
    installSpeechMock(harness);
    const onVoiceUnavailable = vi.fn();
    const controller = createWebSpeechController();
    await controller.start(
      'il duomo',
      0.95,
      { onVoiceUnavailable },
      { lang: 'it-IT' },
    );

    expect(onVoiceUnavailable).toHaveBeenCalledWith('it-IT');
    expect(harness.utterances[0]?.lang).toBe('it-IT');
  });
});
