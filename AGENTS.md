---
description: Verbindliche Architektur-, Design-, Zeitrechnungs-, Sicherheits- und Worker-Regeln für Chronos.
---

# Chronos — Projektregeln

## Sprache & Produktstil
- **Komplett auf Deutsch:** UI-Texte, Inhalte, Meldungen, Fehlertexte.
- **Design:** redaktionell, minimalistisch, viel Weißraum, klare Typografie. Kein Comic-Stil, keine verspielten Maskottchen.
- **Schriften lokal:** `@fontsource/playfair-display` (Überschriften) + `@fontsource-variable/inter` (UI/Fließtext). Keine externen Google-Fonts-Links.
- **Gekapselte Themes:** `src/styles/themes.css` wirkt ausschließlich innerhalb von `.lesson-theme-scope[data-theme="..."]` für die 5 `ThemeId`-Werte, niemals auf die 5 Haupttabs.

## Code & Typen
- TypeScript `strict`, **kein `any`**.
- **`EpochId` und `ThemeId` strikt getrennt:**
  - `EpochId`: `'fruehgeschichte' | 'antike' | 'mittelalter' | 'fruehe_neuzeit' | 'jh19' | 'jh20'`
  - `ThemeId`: `'rom' | 'aegypten' | 'mittelalter' | 'neuzeit' | 'moderne'`
- Test-Skript in `package.json` bleibt `"test": "vitest run"` (nie Watch-Modus).

## Zeitrechnung & Daten
- Jahre v. Chr. sind negative Ganzzahlen (`-49` = 49 v. Chr.).
- **Jahr `0` existiert nicht** und wirft einen Fehler.
- Für Jahresabstände, Konvertierung und Formatierung immer `src/utils/yearMath.ts` nutzen.
- Für lokale Tagesdaten und DST-sichere Differenzen (Streak, Wiederholung) immer `src/utils/localDate.ts` nutzen.

## Sicherheit, Storage & LAN-HTTP
- **Keine Secrets im Code oder Bundle.** API-Keys für OpenRouter und Gemini werden strikt getrennt über `src/storage/` gespeichert und sind **niemals** Teil eines Profil-Exports.
- **LAN-HTTP-Kompatibilität:** App muss über unverschlüsseltes `http://<LAN-IP>` laufen. Kein direktes `crypto.randomUUID()` oder andere HTTPS-only-APIs ohne sicheren Fallback — IDs immer über `src/utils/id.ts` (`createId()`).

## Ordner-Zuständigkeit (Swarm / Worker)
- `src/types/` — gemeinsame Schnittstellen (nur Koordinator).
- `src/storage/` — einzige `localStorage`-Schicht (`schemaVersion: 1`).
- `src/utils/` — zentrale Kern-Utilities (`id`, `yearMath`, `localDate`).
- `src/data/` — `@worker-inhalte` (Regeln: `.agents/rules/history-content.md`).
- `src/features/lesson/` — `@worker-lektion` (wiederverwendbare Fragekomponenten nach `QuestionRendererProps`).
- `src/features/learning/` — `@worker-lernsystem`.
- `src/features/profile/` — `@worker-profile`.
- `src/features/explore/` — `@worker-explore`.
- `src/features/museum/` — `@worker-museum`.
- `src/features/audio/` — `@worker-audio`.
- `src/features/ai-chat/` — `@worker-ai-chat`.
- **Striktes Verbot:** Feature-Worker ändern **niemals** `src/App.tsx`, `src/types/*` oder `src/storage/*`. Wird eine Typ-Änderung benötigt, meldet der Worker sie dem Koordinator, statt Umgehungen zu bauen. Integration übernimmt ausschließlich `@integrator`.

## Pflicht-Verifikation
Vor jedem Phasen-Commit und Abschluss müssen beide Befehle grün sein:
```bash
npm run build && npm test
```
