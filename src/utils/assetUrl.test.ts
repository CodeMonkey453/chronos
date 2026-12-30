import { describe, expect, it } from 'vitest';
import { resolveAssetUrl } from './assetUrl.ts';

describe('resolveAssetUrl', () => {
  it('kombiniert Basis-URL und relativen Pfad ohne doppelte Slashes', () => {
    expect(resolveAssetUrl('images/motifs/antike.svg', '/chronos/')).toBe(
      '/chronos/images/motifs/antike.svg',
    );
    expect(resolveAssetUrl('/images/motifs/antike.svg', '/chronos/')).toBe(
      '/chronos/images/motifs/antike.svg',
    );
    expect(resolveAssetUrl('icons/icon-192.png', '/chronos')).toBe(
      '/chronos/icons/icon-192.png',
    );
    expect(resolveAssetUrl('/audio/caesar-1.mp3', '/')).toBe(
      '/audio/caesar-1.mp3',
    );
  });

  it('gibt bei leerem Pfad die Basis-URL zurück', () => {
    expect(resolveAssetUrl('   ', '/chronos/')).toBe('/chronos/');
  });
});
