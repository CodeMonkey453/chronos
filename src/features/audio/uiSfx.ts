import { resolveAssetUrl } from '../../utils/assetUrl.ts';

export type UiSfxKind = 'correct' | 'wrong' | 'complete';

const SFX_PATHS: Record<UiSfxKind, string> = {
  correct: 'audio/sfx-correct.mp3',
  wrong: 'audio/sfx-wrong.mp3',
  complete: 'audio/sfx-lesson-complete.mp3',
};

const audioElementCache = new Map<UiSfxKind, HTMLAudioElement>();

/**
 * Spielt dezente UI-Soundeffekte aus `public/audio/` defensiv ab.
 * Beachtet die Nutzereinstellung und fängt Autoplay-/Browserfehler lautlos ab.
 */
export function playUiSfx(kind: UiSfxKind, enabled: boolean): void {
  if (!enabled || typeof Audio === 'undefined') {
    return;
  }

  try {
    let audio = audioElementCache.get(kind);
    if (!audio) {
      audio = new Audio(resolveAssetUrl(SFX_PATHS[kind]));
      audio.volume = 0.35;
      audio.preload = 'auto';
      audioElementCache.set(kind, audio);
    } else {
      audio.currentTime = 0;
    }

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Autoplay-Blockaden oder fehlende Audio-Unterstützung ignorieren.
      });
    }
  } catch {
    // UI-Soundeffekte sind optional und dürfen niemals die Sitzung blockieren.
  }
}

export function resetUiSfxCache(): void {
  audioElementCache.clear();
}
