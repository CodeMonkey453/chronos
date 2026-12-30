import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { HashRouter, Link, Navigate, Route, Routes, useParams } from 'react-router';
import { AppShell } from './components/AppShell.tsx';
import { TabPlaceholder } from './components/TabPlaceholder.tsx';
import type { ThemeId } from './types/index.ts';

const THEME_OPTIONS: readonly { id: ThemeId; label: string }[] = [
  { id: 'rom', label: 'Rom' },
  { id: 'aegypten', label: 'Ägypten' },
  { id: 'mittelalter', label: 'Mittelalter' },
  { id: 'neuzeit', label: 'Neuzeit' },
  { id: 'moderne', label: 'Moderne' },
];

function LessonPlaceholder() {
  const { lessonId } = useParams();
  const [themeId, setThemeId] = useState<ThemeId>('rom');

  return (
    <div
      className="lesson-theme-scope min-h-dvh w-full overflow-x-clip"
      data-theme={themeId}
      style={{
        backgroundColor: 'var(--lesson-bg)',
        color: 'var(--lesson-ink)',
      }}
    >
      <div
        className="mx-auto flex min-h-dvh w-full max-w-lg flex-col gap-6 px-5 pt-6"
        style={{ paddingBottom: 'calc(2rem + env(safe-area-inset-bottom))' }}
      >
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex min-h-12 items-center gap-2 rounded-xl px-2 text-sm font-medium transition-opacity hover:opacity-80"
            style={{ color: 'var(--lesson-ink)' }}
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Zurück</span>
          </Link>
          <span
            className="rounded-full px-3 py-1 text-xs font-medium"
            style={{
              backgroundColor: 'var(--lesson-badge-bg)',
              color: 'var(--lesson-badge-ink)',
            }}
          >
            Theme: {themeId}
          </span>
        </div>

        <article
          className="space-y-4 rounded-2xl border p-6"
          style={{
            backgroundColor: 'var(--lesson-surface)',
            borderColor: 'var(--lesson-border)',
          }}
        >
          <p
            className="text-[11px] font-medium uppercase tracking-[0.14em]"
            style={{ color: 'var(--lesson-ink-muted)' }}
          >
            Lektions-Vorschau · {lessonId ?? 'preview'}
          </p>
          <h1 className="font-serif text-3xl font-semibold leading-tight">
            Kapselung der Themes
          </h1>
          <p
            className="text-[15px] leading-relaxed"
            style={{ color: 'var(--lesson-ink-muted)' }}
          >
            Dieser Bereich nutzt eigene CSS-Variablen über{' '}
            <code className="text-xs">data-theme=&quot;{themeId}&quot;</code>. Die
            fünf Haupttabs behalten ihren neutralen, redaktionellen Charakter.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {THEME_OPTIONS.map((option) => {
              const active = option.id === themeId;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setThemeId(option.id)}
                  className="min-h-12 rounded-xl border px-3.5 text-sm font-medium transition-colors"
                  style={
                    active
                      ? {
                          backgroundColor: 'var(--lesson-accent)',
                          borderColor: 'var(--lesson-accent)',
                          color: 'var(--lesson-accent-ink)',
                        }
                      : {
                          backgroundColor: 'var(--lesson-surface-muted)',
                          borderColor: 'var(--lesson-border)',
                          color: 'var(--lesson-ink)',
                        }
                  }
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </article>
      </div>
    </div>
  );
}

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route
            index
            element={
              <TabPlaceholder
                kicker="Übersicht"
                title="Klarer Blick auf die Geschichte."
                description="Kurze Lektionen, überprüfbare Quellen und tägliche Wiederholung – ruhig gestaltet ohne Ablenkung."
                phaseNote="Ab Phase 1 erscheinen hier Tagesziel, Streak, „Heute wiederholen“ und die ersten beiden Lektionen zu Caesar und Karl dem Großen."
                showThemePreviewLink
              />
            }
          />
          <Route
            path="/timeline"
            element={
              <TabPlaceholder
                kicker="Epochen"
                title="Timeline"
                description="Sechs Epochen von der Frühgeschichte bis ins 20. Jahrhundert in chronologischer Ordnung."
                phaseNote="In Phase 2 werden hier alle sechs Epochen mit direktem Einstieg in vorhandene Lektionen und ehrlicher „Bald verfügbar“-Kennzeichnung aufgebaut."
              />
            }
          />
          <Route
            path="/voelker"
            element={
              <TabPlaceholder
                kicker="Kulturen"
                title="Völker"
                description="Lernpfade gegliedert nach historischen Gesellschaften, Regionen und Zeiträumen."
                phaseNote="In Phase 2 folgt die durchsuchbare Übersicht mit Freischaltungs-Status pro Volk."
              />
            }
          />
          <Route
            path="/museum"
            element={
              <TabPlaceholder
                kicker="Sammlung"
                title="Museum"
                description="Ausgewählte Artefakte mit Quellenangaben, Materialhinweisen und offenen Forschungsfragen."
                phaseNote="Ab Phase 2 findest du hier Artefakte, Empfehlungen nach deinen Interessen und die tägliche 60-Sekunden-Herausforderung."
              />
            }
          />
          <Route
            path="/profil"
            element={
              <TabPlaceholder
                kicker="Konto & Einstellungen"
                title="Profil"
                description="Lokale Profile ohne Passwort, Lerninteressen, JSON-Export und getrennte KI-Schlüssel."
                phaseNote="In Phase 1 folgen Profilverwaltung, Gastkonto und JSON-Backup; in Phase 2 die getrennten Einstellungen für OpenRouter und Gemini."
              />
            }
          />
        </Route>

        <Route path="/lektion/:lessonId" element={<LessonPlaceholder />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}
