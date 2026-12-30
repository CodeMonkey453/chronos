import { afterEach, describe, expect, it, vi } from 'vitest';
import { createId } from './id.ts';

const UUID_V4_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

describe('createId', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('nutzt crypto.randomUUID falls verfügbar', () => {
    const randomUUID = vi.fn(() => '11111111-2222-4333-8444-555555555555');
    vi.stubGlobal('crypto', { randomUUID });

    expect(createId()).toBe('11111111-2222-4333-8444-555555555555');
    expect(createId('prof')).toBe('prof_11111111-2222-4333-8444-555555555555');
    expect(randomUUID).toHaveBeenCalledTimes(2);
  });

  it('fällt unter HTTP-LAN ohne randomUUID auf getRandomValues zurück', () => {
    const getRandomValues = vi.fn((bytes: Uint8Array) => {
      for (let i = 0; i < bytes.length; i += 1) {
        bytes[i] = (i * 17 + 5) & 0xff;
      }
      return bytes;
    });
    vi.stubGlobal('crypto', { getRandomValues });

    const id = createId('evt');
    expect(id.startsWith('evt_')).toBe(true);
    expect(id.slice(4)).toMatch(UUID_V4_PATTERN);
    expect(getRandomValues).toHaveBeenCalledTimes(1);
  });

  it('fällt sauber auf Zeitstempel-Fallback zurück wenn crypto fehlt', () => {
    vi.stubGlobal('crypto', undefined);

    const a = createId();
    const b = createId();
    expect(a.length).toBeGreaterThan(20);
    expect(b.length).toBeGreaterThan(20);
    expect(a).not.toBe(b);
  });

  it('fällt auch zurück wenn randomUUID einen Fehler wirft', () => {
    const randomUUID = vi.fn(() => {
      throw new Error('Not in secure context');
    });
    const getRandomValues = vi.fn((bytes: Uint8Array) => {
      bytes.fill(0xab);
      return bytes;
    });
    vi.stubGlobal('crypto', { randomUUID, getRandomValues });

    const id = createId();
    expect(id).toMatch(UUID_V4_PATTERN);
    expect(getRandomValues).toHaveBeenCalledTimes(1);
  });
});
