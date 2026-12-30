import type { UserProfile } from './profile.ts';

export const STORAGE_SCHEMA_VERSION = 1 as const;

export interface PersistedAppState {
  schemaVersion: typeof STORAGE_SCHEMA_VERSION;
  activeProfileId: string | null;
  profiles: UserProfile[];
}

export type StorageWriteResult =
  | { ok: true }
  | {
      ok: false;
      reason: 'quota_exceeded' | 'storage_unavailable' | 'unknown';
      error?: unknown;
    };
